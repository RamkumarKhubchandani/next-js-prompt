/**
 * Validation, sanitization, and formatting helpers for student reviews on expert profiles.
 * Numeric ratings only come from authenticated student submissions (never defaults, env vars, or admins).
 */

export const REVIEW_MIN_LENGTH = 30;
export const REVIEW_MAX_LENGTH = 800;
export const REVIEW_MIN_COUNT_FOR_AVERAGE = 1;
export const REVIEW_RATE_LIMIT_PER_HOUR = 3;
export const REVIEWS_PAGE_SIZE = 10;

/**
 * Strips HTML tags and normalizes spacing for plain-text review storage.
 */
export function stripHtmlTags(input) {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Validates submitted review rating (integer 1..5) and sanitized review text (30..800 chars).
 */
export function validateReviewInput({ rating, text }) {
  const numRating = typeof rating === 'string' && rating.trim() !== '' ? Number(rating) : rating;
  if (typeof numRating !== 'number' || !Number.isInteger(numRating) || numRating < 1 || numRating > 5) {
    return {
      valid: false,
      error: 'Rating must be a whole number between 1 and 5.',
    };
  }

  const cleanText = stripHtmlTags(typeof text === 'string' ? text : '');
  if (cleanText.length < REVIEW_MIN_LENGTH) {
    return {
      valid: false,
      error: `Review text must be at least ${REVIEW_MIN_LENGTH} characters after removing HTML.`,
    };
  }

  if (cleanText.length > REVIEW_MAX_LENGTH) {
    return {
      valid: false,
      error: `Review text cannot exceed ${REVIEW_MAX_LENGTH} characters.`,
    };
  }

  return {
    valid: true,
    rating: numRating,
    text: cleanText,
  };
}

/**
 * Formats a user's full name as "First L." without exposing full name, email, or userId.
 */
export function formatReviewerDisplayName(fullName) {
  const cleaned = typeof fullName === 'string' ? fullName.trim().replace(/\s+/g, ' ') : '';
  if (!cleaned) return 'Student';
  const parts = cleaned.split(' ').filter(Boolean);
  if (parts.length === 1) {
    return parts[0];
  }
  const first = parts[0];
  const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
  return lastInitial ? `${first} ${lastInitial}.` : first;
}

/**
 * Returns true if the authenticated user owns the target expert profile (matching userId or email).
 */
export function isOwnExpertProfile({ sessionUser, expertApp }) {
  if (!sessionUser || !expertApp) return false;

  const sessionUserId = sessionUser.id ? String(sessionUser.id) : '';
  const expertUserId = expertApp.userId?._id
    ? String(expertApp.userId._id)
    : expertApp.userId
      ? String(expertApp.userId)
      : '';

  if (sessionUserId && expertUserId && sessionUserId === expertUserId) {
    return true;
  }

  const sessionEmail = typeof sessionUser.email === 'string' ? sessionUser.email.trim().toLowerCase() : '';
  const expertEmail =
    typeof expertApp.userId?.email === 'string'
      ? expertApp.userId.email.trim().toLowerCase()
      : typeof expertApp.email === 'string'
        ? expertApp.email.trim().toLowerCase()
        : '';

  return Boolean(sessionEmail && expertEmail && sessionEmail === expertEmail);
}

/**
 * Validates optional external Google Reviews URL for owner-controlled profile button.
 */
export function validateGoogleReviewsUrl(url) {
  if (url === undefined || url === null) {
    return { valid: true, url: '' };
  }
  const trimmed = String(url).trim();
  if (!trimmed) {
    return { valid: true, url: '' };
  }
  if (trimmed.length > 500) {
    return { valid: false, error: 'Google Reviews URL is too long (max 500 characters).' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false, error: 'Google Reviews URL must start with https:// or http://.' };
    }
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false, error: 'Enter a valid Google Reviews URL (https://...).' };
  }
}

/**
 * Formats an approved ExpertReview record for public display (never exposes email or userId).
 */
export function toPublicReview(doc) {
  if (!doc) return null;
  const displayNameSource =
    doc.reviewerName ||
    doc.userId?.name ||
    '';

  return {
    id: String(doc._id || doc.id || ''),
    rating: Number(doc.rating),
    text: String(doc.text || ''),
    reviewerName: formatReviewerDisplayName(displayNameSource),
    verifiedStudent: Boolean(doc.verifiedStudent),
    createdAt: doc.approvedAt
      ? new Date(doc.approvedAt).toISOString()
      : doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : null,
  };
}

/**
 * Summarizes approved reviews; hides averageRating unless approvedCount >= REVIEW_MIN_COUNT_FOR_AVERAGE.
 */
export function buildPublicReviewsSummary(approvedReviews = []) {
  const validReviews = Array.isArray(approvedReviews)
    ? approvedReviews.filter((r) => r && (!r.status || r.status === 'approved'))
    : [];
  const approvedCount = validReviews.length;

  let averageRating = null;
  if (approvedCount >= REVIEW_MIN_COUNT_FOR_AVERAGE) {
    const total = validReviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
    averageRating = Math.round((total / approvedCount) * 10) / 10;
  }

  return {
    approvedCount,
    averageRating,
    reviews: validReviews.map(toPublicReview).filter(Boolean),
  };
}
