import { SKILLS, LOCATIONS } from './seo-data.js';
import DEFAULT_EXPERT from './default-expert.js';

export const ALLOWED_OVERLAP_ZONES = ['IST', 'GST', 'EU', 'US-EAST', 'US-WEST', 'APAC', 'AUS'];

/**
 * Returns location IDs for a profile, backward compatible with single locationId.
 */
export function getProfileLocationIds(pub) {
  if (!pub) return ['online'];
  if (Array.isArray(pub.locationIds) && pub.locationIds.length > 0) {
    return pub.locationIds.filter(Boolean);
  }
  if (pub.locationId) {
    return [pub.locationId];
  }
  if (pub.location?.id) {
    return [pub.location.id];
  }
  return ['online'];
}

export const HIRE_SLUG_TO_SKILL_ID = {
  'full-stack': 'fullstack',
  'nodejs': 'node',
  'vuejs': 'vue',
  'full-stack-developer': 'fullstack',
  'nodejs-developer': 'node',
  'vuejs-developer': 'vue',
};

export function hireSlugToSkillId(slug) {
  if (!slug || typeof slug !== 'string') return '';
  const clean = slug.trim();
  if (HIRE_SLUG_TO_SKILL_ID[clean]) {
    return HIRE_SLUG_TO_SKILL_ID[clean];
  }
  const stripped = clean.endsWith('-developer') ? clean.slice(0, -10) : clean;
  if (HIRE_SLUG_TO_SKILL_ID[stripped]) {
    return HIRE_SLUG_TO_SKILL_ID[stripped];
  }
  return stripped;
}

/**
 * Public profile field whitelist.
 * Explicitly protects private fields: email, phone, adminNotes, reviewedBy, consents, draft, photoPublicId.
 * Only returns data when doc has published content and status is not hidden or rejected.
 */
export function toPublicProfile(doc) {
  if (!doc) return null;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : doc;

  if (!plain.published || plain.status === 'hidden' || plain.status === 'rejected') {
    return null;
  }

  const pub = plain.published;
  const roles = Array.isArray(plain.roles) && plain.roles.length > 0 ? plain.roles : ['mentor'];

  // Resolve skill details
  const skillIds = Array.isArray(pub.skillIds) ? pub.skillIds : [];
  const resolvedSkills = skillIds
    .map((id) => {
      const match = SKILLS.find((s) => s.id === id);
      return match ? { id: match.id, name: match.name } : null;
    })
    .filter(Boolean);

  // Resolve location details
  const profileLocationIds = getProfileLocationIds(pub);
  const resolvedLocations = profileLocationIds.map((locId) => {
    if (locId === 'other') {
      return {
        id: 'other',
        name: pub.locationOther?.city || 'Local',
        country: pub.locationOther?.country || 'International',
      };
    }
    if (locId === 'online') {
      return { id: 'online', name: 'Online', country: 'Global' };
    }
    const locMatch = LOCATIONS.find((l) => l.id === locId);
    if (locMatch) {
      return { id: locMatch.id, name: locMatch.name, country: locMatch.country };
    }
    return { id: locId, name: locId, country: '' };
  });

  const resolvedLocation = resolvedLocations[0] || { id: 'online', name: 'Online', country: 'Global' };
  const overlapZones = Array.isArray(pub.overlapZones) ? pub.overlapZones : [];

  return {
    slug: plain.slug || '',
    displayName: plain.displayName || '',
    photoUrl: plain.photoUrl || '',
    roles,
    interviewedAt: plain.interviewedAt ? new Date(plain.interviewedAt).toISOString() : null,
    interviewedByOutlineDev: Boolean(plain.interviewedAt),
    approvedAt: plain.approvedAt ? new Date(plain.approvedAt).toISOString() : null,
    skillIds,
    skills: resolvedSkills,
    location: resolvedLocation,
    locations: resolvedLocations,
    locationIds: profileLocationIds,
    overlapZones,
    timezone: pub.timezone || '',
    yearsExperience: typeof pub.yearsExperience === 'number' ? pub.yearsExperience : 0,
    languages: Array.isArray(pub.languages) ? pub.languages : [],
    links: {
      github: pub.links?.github || '',
      linkedin: pub.links?.linkedin || '',
      googleReviewsUrl: pub.links?.googleReviewsUrl || '',
    },
    projects: Array.isArray(pub.projects)
      ? pub.projects.map((p) => ({
          title: p.title || '',
          description: p.description || '',
          url: p.url || '',
        }))
      : [],
    offlineSupport: Boolean(pub.offlineSupport || pub.mentor?.offlineSupport),
    mentor:
      roles.includes('mentor') && pub.mentor
        ? {
            headline: pub.mentor.headline || '',
            summary: pub.mentor.summary || '',
            rate: typeof pub.mentor.rate === 'number' ? pub.mentor.rate : 0,
            topics: Array.isArray(pub.mentor.topics) ? pub.mentor.topics : [],
            formats: Array.isArray(pub.mentor.formats) ? pub.mentor.formats : [],
            offlineSupport: Boolean(pub.mentor.offlineSupport || pub.offlineSupport),
            courseDetails: pub.mentor.courseDetails?.title
              ? {
                  title: pub.mentor.courseDetails.title || '',
                  audience: pub.mentor.courseDetails.audience || '',
                  curriculum: pub.mentor.courseDetails.curriculum || '',
                  syllabusUrl: pub.mentor.courseDetails.syllabusUrl || '',
                }
              : null,
          }
        : null,
    hire:
      roles.includes('hire') && pub.hire
        ? {
            headline: pub.hire.headline || '',
            summary: pub.hire.summary || '',
            rate: typeof pub.hire.rate === 'number' ? pub.hire.rate : 0,
            availability: pub.hire.availability || '',
            engagementTypes: Array.isArray(pub.hire.engagementTypes) ? pub.hire.engagementTypes : [],
          }
        : null,
  };
}

/**
 * Normalizes display name into firstname-lastname format.
 */
export function formatSlug(displayName) {
  if (!displayName || typeof displayName !== 'string') {
    return 'developer';
  }
  let baseSlug = displayName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  return baseSlug || 'developer';
}

/**
 * Generates an immutable, unique slug in firstname-lastname format.
 * Adds -2, -3 etc. on clash.
 */
export async function generateUniqueSlug(displayName, currentDocId = null, model = null) {
  const baseSlug = formatSlug(displayName);
  let candidate = baseSlug;
  let counter = 1;
  let activeModel = model;
  if (!activeModel && typeof window === 'undefined') {
    const mod = await import('../models/MentorApplication.js');
    activeModel = mod.default || mod;
  }

  while (true) {
    const query = { slug: candidate };
    if (currentDocId) {
      query._id = { $ne: currentDocId };
    }
    const existing = activeModel && typeof activeModel.findOne === 'function'
      ? await activeModel.findOne(query).select('_id').lean()
      : null;

    if (!existing) {
      return candidate;
    }
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
}

/**
 * Text validation helpers
 */
export function hasHtmlTags(str) {
  return /<[^>]*>/g.test(str || '');
}

export function hasUrls(str) {
  if (!str) return false;
  // Allow .NET and ASP.NET mentions in headlines without false-positive URL detection
  const stripped = str
    .replace(/\b(?:asp|vb)\.net\b/gi, '')
    .replace(/(^|[^a-zA-Z0-9])\.net\b/gi, '$1');
  return /https?:\/\/|www\.|\.(?:com|org|net|io|dev|co|app|ai|me)\b/i.test(stripped);
}

export function countWords(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Validates Headline: max 70 chars, plain text only, no HTML, no URLs.
 */
export function validateHeadline(headline) {
  if (!headline || typeof headline !== 'string') {
    return 'Headline is required.';
  }
  const clean = headline.trim();
  if (clean.length === 0) {
    return 'Headline cannot be empty.';
  }
  if (clean.length > 70) {
    return `Headline must be 70 characters or fewer (currently ${clean.length} characters).`;
  }
  if (hasHtmlTags(clean)) {
    return 'Headline must be plain text with no HTML tags.';
  }
  if (hasUrls(clean)) {
    return 'Headline cannot contain website URLs or domain links.';
  }
  return null;
}

/**
 * Validates Summary: 80 - 300 words, plain text only, no HTML.
 */
export function validateSummary(summary, roleName = 'Role') {
  if (!summary || typeof summary !== 'string') {
    return `${roleName} summary is required.`;
  }
  const clean = summary.trim();
  if (hasHtmlTags(clean)) {
    return `${roleName} summary must be plain text with no HTML tags.`;
  }
  const words = countWords(clean);
  if (words < 80) {
    return `${roleName} summary must be at least 80 words (currently ${words} words).`;
  }
  if (words > 300) {
    return `${roleName} summary cannot exceed 300 words (currently ${words} words).`;
  }
  return null;
}

/**
 * Validates Skill IDs: must exist in SKILLS list, max 8.
 */
export function validateSkillIds(skillIds) {
  if (!Array.isArray(skillIds) || skillIds.length === 0) {
    return 'Please select at least 1 skill.';
  }
  if (skillIds.length > 8) {
    return 'You may select a maximum of 8 primary skills.';
  }
  const validIds = new Set(SKILLS.map((s) => s.id));
  for (const id of skillIds) {
    if (!validIds.has(id)) {
      return `Invalid skill selected: "${id}".`;
    }
  }
  return null;
}

/**
 * Validates Location: must exist in LOCATIONS or be 'other' with country + city.
 */
export function validateLocation(locationInput, locationOther, extraLocationIds) {
  let ids = [];
  if (Array.isArray(locationInput)) {
    ids = locationInput;
  } else if (Array.isArray(extraLocationIds)) {
    ids = extraLocationIds;
  } else if (locationInput) {
    ids = [locationInput];
  }

  if (ids.length === 0) {
    return 'Please select a location.';
  }

  if (ids.length > 5) {
    return 'A maximum of 5 locations can be selected.';
  }

  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) {
      return `Duplicate location selected: "${id}".`;
    }
    seen.add(id);
  }

  let otherCount = 0;
  for (const id of ids) {
    if (id === 'other') {
      otherCount++;
      if (otherCount > 1) {
        return '"Other" location can only be added once.';
      }
      if (!locationOther?.country?.trim() || !locationOther?.city?.trim()) {
        return 'For "Other" location, please specify both country and city.';
      }
    } else if (id === 'online') {
      // Valid online location
    } else {
      const validLoc = LOCATIONS.some((l) => l.id === id);
      if (!validLoc) {
        return `Invalid location selected: "${id}".`;
      }
    }
  }

  return null;
}

/**
 * Validates Projects: max 3 (title, one-line description, optional url).
 */
export function validateProjects(projects) {
  if (!projects) return null;
  if (!Array.isArray(projects)) return 'Projects must be an array.';
  if (projects.length > 3) {
    return 'A maximum of 3 projects may be showcased.';
  }
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    if (!p.title || !p.title.trim()) {
      return `Project #${i + 1} requires a title.`;
    }
    if (!p.description || !p.description.trim()) {
      return `Project #${i + 1} requires a one-line description.`;
    }
    if (p.url && hasHtmlTags(p.url)) {
      return `Project #${i + 1} has an invalid URL.`;
    }
  }
  return null;
}

/**
 * Validates Mandatory Consents: all 6 must have valid timestamps.
 */
export const REQUIRED_CONSENTS = [
  'publicProfile',
  'publicPhoto',
  'realName',
  'terms',
  'mayInterview',
  'receiveLeads',
];

export function validateConsents(consents) {
  if (!consents || typeof consents !== 'object') {
    return 'All mandatory consent declarations are required before submitting.';
  }
  for (const key of REQUIRED_CONSENTS) {
    if (!consents[key]) {
      return `Missing required consent: "${key}". You must accept all terms and consents to submit.`;
    }
  }
  return null;
}

/**
 * Validates whether an application is eligible for admin approval.
 * Requirements:
 * - application.status must be 'pending'
 * - draft (or application) must have displayName
 * - draft (or application) must have photoUrl
 * - at least one role must have a headline and summary
 */
export function validateApprovableApplication(application) {
  if (!application) {
    return 'Application is required.';
  }

  if (application.status !== 'pending') {
    return 'Only pending applications can be approved.';
  }

  const draft = application.draft;
  if (!draft) {
    return 'Application draft is required.';
  }

  const displayName = (draft.displayName || application.displayName || '').trim();
  if (!displayName) {
    return 'Application draft requires a displayName.';
  }

  const photoUrl = (draft.photoUrl || application.photoUrl || '').trim();
  if (!photoUrl) {
    return 'Application draft requires a photoUrl.';
  }

  const roles = Array.isArray(draft.roles) && draft.roles.length > 0
    ? draft.roles
    : Array.isArray(application.roles) && application.roles.length > 0
      ? application.roles
      : ['mentor', 'hire'];

  const hasMentor =
    roles.includes('mentor') &&
    Boolean(draft.mentor?.headline?.trim()) &&
    Boolean(draft.mentor?.summary?.trim());

  const hasHire =
    roles.includes('hire') &&
    Boolean(draft.hire?.headline?.trim()) &&
    Boolean(draft.hire?.summary?.trim());

  if (!hasMentor && !hasHire) {
    return 'Application draft must have at least one role with a headline and summary.';
  }

  return null;
}

/**
 * Validates roles during mentor/apply.
 * When isDraftSave is true, skip roles-required check (still validate any value that is present).
 */
export function validateApplyRoles(roles, isDraftSave = false) {
  const validRoleSet = new Set(['mentor', 'hire']);
  if (!isDraftSave) {
    if (
      !Array.isArray(roles) ||
      roles.length === 0 ||
      roles.length > 2 ||
      !roles.every((r) => validRoleSet.has(r))
    ) {
      return "Roles must be a non-empty subset of ['mentor', 'hire'].";
    }
    return null;
  }

  // isDraftSave is true: skip required check, validate if present
  if (roles !== undefined && roles !== null) {
    if (!Array.isArray(roles) || roles.length > 2 || !roles.every((r) => validRoleSet.has(r))) {
      return "Roles must be a subset of ['mentor', 'hire'].";
    }
  }

  return null;
}

/**
 * Validates photoUrl during mentor/apply.
 * When isDraftSave is true, skip photoUrl required check (still validate any value that is present).
 */
export function validateApplyPhotoUrl(photoUrl, isDraftSave = false, cloudName = null) {
  const cName = cloudName || process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const expectedPrefix = cName ? `https://res.cloudinary.com/${cName}/` : 'https://res.cloudinary.com/';

  if (!isDraftSave) {
    if (!photoUrl || typeof photoUrl !== 'string' || !photoUrl.startsWith(expectedPrefix)) {
      return `Photo URL must start with ${expectedPrefix}`;
    }
    return null;
  }

  // isDraftSave is true: skip required check, validate if present
  if (photoUrl) {
    if (typeof photoUrl !== 'string' || !photoUrl.startsWith(expectedPrefix)) {
      return `Photo URL must start with ${expectedPrefix}`;
    }
  }

  return null;
}

/**
 * Expert application & leads helpers.
 */
/**
 * Validates WhatsApp number.
 * Format: E.164-like: optional +, 8-15 digits.
 * When isDraftSave is true, skip required check (still validate if present).
 */
export function validateWhatsApp(value, isDraftSave = false) {
  const trimmed = value ? String(value).trim() : '';
  if (!trimmed) {
    if (isDraftSave) return null;
    return 'Enter a valid WhatsApp number with country code.';
  }
  const normalized = trimmed.replace(/[\s\-()]/g, '');
  if (!/^\+?[0-9]{8,15}$/.test(normalized)) {
    return 'Enter a valid WhatsApp number with country code (8-15 digits).';
  }
  return null;
}

/**
 * Parses and validates years of professional experience.
 * Strips non-digits, max 2 digits. Valid range 0-40.
 */
export function parseYearsExperience(value, isDraftSave = false) {
  if (value === '' || value === null || value === undefined) {
    if (isDraftSave) return { valid: true, value: 0, error: null };
    return { valid: false, value: 0, error: 'Enter your years of experience (0-40).' };
  }
  const cleanStr = String(value).replace(/\D/g, '').slice(0, 2);
  if (!cleanStr) {
    if (isDraftSave) return { valid: true, value: 0, error: null };
    return { valid: false, value: 0, error: 'Enter your years of experience (0-40).' };
  }
  const num = parseInt(cleanStr, 10);
  if (isNaN(num) || num < 0 || num > 40) {
    return { valid: false, value: num, error: 'Years of experience must be between 0 and 40.' };
  }
  return { valid: true, value: num, error: null };
}

/**
 * Maps server-side error path/field to client form field keys.
 */
export function mapServerErrorToField(field) {
  if (!field) return null;
  const normalized = String(field).trim();
  if (normalized.includes('mentor.headline')) return 'mentor.headline';
  if (normalized.includes('mentor.summary')) return 'mentor.summary';
  if (normalized.includes('hire.headline')) return 'hire.headline';
  if (normalized.includes('hire.summary')) return 'hire.summary';
  if (normalized.includes('skill')) return 'skillIds';
  if (normalized.includes('location')) return 'locationId';
  if (normalized.includes('yearsExperience')) return 'yearsExperience';
  if (normalized.includes('photo')) return 'photoUrl';
  if (normalized.includes('displayName') || normalized.includes('name')) return 'displayName';
  if (normalized.includes('whatsapp')) return 'whatsapp';
  if (normalized.includes('role')) return 'roles';
  if (normalized.includes('project')) return 'projects';
  if (normalized.includes('consent')) return 'consents';
  return normalized;
}

export const ALLOWED_REQUEST_STATUSES = [
  'pending',
  'contacted',
  'matched',
  'completed',
  'cancelled',
  'sent',
  'closed',
];

export function isValidObjectId(id) {
  if (!id) return false;
  return /^[0-9a-fA-F]{24}$/.test(String(id));
}

export function evaluateAdminAccess(session, adminEmailsEnv = process.env.ADMIN_EMAILS) {
  if (!session || !session.user) {
    return { status: 401, error: 'Unauthorized', authorized: false };
  }
  if (session.user.role === 'admin') {
    return { status: 200, error: null, authorized: true };
  }
  const userEmail = (session.user.email || '').trim().toLowerCase();
  if (userEmail && adminEmailsEnv) {
    const adminEmails = adminEmailsEnv
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    if (adminEmails.includes(userEmail)) {
      return { status: 200, error: null, authorized: true };
    }
  }
  return { status: 403, error: 'Forbidden', authorized: false };
}

export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Revalidates cache tags for a set of skill IDs.
 */
export async function revalidateExpertSkillTags(skillIds = []) {
  if (!Array.isArray(skillIds) || skillIds.length === 0) return;
  try {
    const nextCache = await import('next/cache');
    if (nextCache && typeof nextCache.revalidateTag === 'function') {
      const uniqueSkills = [...new Set(skillIds.filter(Boolean))];
      for (const skillId of uniqueSkills) {
        nextCache.revalidateTag(`experts:skill:${skillId}`);
      }
    }
  } catch (tagErr) {
    console.warn('revalidateExpertSkillTags warning:', tagErr?.message || tagErr);
  }
}

/**
 * Revalidates the ISR cache for an individual expert profile page (/experts/[slug]).
 * Does nothing if the slug is empty.
 */
export async function revalidateExpertProfilePath(slug) {
  const cleanSlug = typeof slug === 'string' ? slug.trim() : '';
  if (!cleanSlug) return;
  try {
    const nextCache = await import('next/cache');
    if (nextCache && typeof nextCache.revalidatePath === 'function') {
      nextCache.revalidatePath(`/experts/${cleanSlug}`);
    }
  } catch (pathErr) {
    console.warn('revalidateExpertProfilePath warning:', pathErr?.message || pathErr);
  }
}

/**
 * Revalidates directory, listing, and sitemap routes that display approved experts.
 */
export async function revalidateExpertDirectoryPaths() {
  try {
    const nextCache = await import('next/cache');
    if (nextCache && typeof nextCache.revalidatePath === 'function') {
      nextCache.revalidatePath('/find-mentor');
      nextCache.revalidatePath('/hire');
      nextCache.revalidatePath('/mentors');
      nextCache.revalidatePath('/sitemap.xml');
    }
  } catch (pathErr) {
    console.warn('revalidateExpertDirectoryPaths warning:', pathErr?.message || pathErr);
  }
}

const PUBLIC_STATUS_TRANSITIONS = new Set(['approved', 'hidden', 'rejected']);

/**
 * Returns true only when saving/submitting an application can alter public pages:
 * when prior status was 'approved', or status changed to/from 'approved', 'hidden', or 'rejected'.
 */
export function shouldRevalidateOnProfileSave(previousStatus, nextStatus) {
  if (previousStatus === 'approved') return true;
  if (previousStatus !== nextStatus) {
    return (
      PUBLIC_STATUS_TRANSITIONS.has(previousStatus) ||
      PUBLIC_STATUS_TRANSITIONS.has(nextStatus)
    );
  }
  return false;
}

/**
 * Deterministically ranks candidates:
 * (1) Result = default expert FIRST, then up to 3 community profiles (max 4 cards).
 *     The default must never be dropped by the cap.
 * (2) Buckets for community profiles matching skill:
 *     bucket1 = any candidate location id equals the target id or has the same city name;
 *     bucket2 = same country as any of their locations;
 *     bucket3 = same skill anywhere (online-only goes here).
 *     Inside each bucket: interviewedByOutlineDev first, then displayName, then slug.
 * (3) If fewer than 3 community profiles match the skill, fill with other approved
 *     profiles with the same role (any skill, interviewed first), dedupe by slug.
 *     If still fewer than 3, show fewer. NEVER create fake profiles.
 * (4) No target location -> skip buckets 1 and 2.
 */
export function rankExperts({
  candidates = [],
  fallbackCandidates = [],
  targetSkillId,
  targetLocationId,
  intent = 'mentor',
  defaultExpert = DEFAULT_EXPERT,
}) {
  // Resolve target location
  let targetCity = null;
  let targetCountry = null;
  if (targetLocationId) {
    const locMatch = LOCATIONS.find((l) => l.id === targetLocationId);
    if (locMatch) {
      targetCity = locMatch.name.toLowerCase();
      targetCountry = locMatch.country.toLowerCase();
    } else if (targetLocationId === 'online' || targetLocationId === 'remote') {
      targetCity = 'online';
      targetCountry = 'global';
    } else {
      targetCity = String(targetLocationId).toLowerCase();
    }
  }

  const isPhysicalTarget =
    targetCity &&
    targetCity !== 'online' &&
    targetCity !== 'remote' &&
    targetCountry &&
    targetCountry !== 'global' &&
    targetCountry !== 'local';

  // Filter candidates who support target role and have required role details
  const allPool = [...candidates, ...(fallbackCandidates || [])];
  const eligibleForRole = allPool.filter((c) => {
    if (!c) return false;
    if (c.status === 'hidden' || c.status === 'rejected') return false;
    if (defaultExpert?.slug && c.slug === defaultExpert.slug) return false;
    const roles = Array.isArray(c.roles) ? c.roles : [];
    if (!roles.includes(intent)) return false;
    if (intent === 'mentor' && (!c.mentor || (!c.mentor.headline && !c.mentor.summary))) return false;
    if (intent === 'hire' && (!c.hire || (!c.hire.headline && !c.hire.summary))) return false;
    return true;
  });

  // Split into candidates matching target skill vs other skills
  const skillMatches = eligibleForRole.filter((c) => {
    const skillIds = Array.isArray(c.skillIds) ? c.skillIds : [];
    return skillIds.includes(targetSkillId);
  });

  const otherSkillCandidates = eligibleForRole.filter((c) => {
    const skillIds = Array.isArray(c.skillIds) ? c.skillIds : [];
    return !skillIds.includes(targetSkillId);
  });

  const bucket1 = []; // target locationId or same city
  const bucket2 = []; // same country
  const bucket3 = []; // same skill anywhere (or all if no target location)

  for (const c of skillMatches) {
    if (!targetLocationId || !isPhysicalTarget) {
      bucket3.push(c);
      continue;
    }

    const candLocIds = getProfileLocationIds(c);
    const candCities = [];
    const candCountries = [];

    if (Array.isArray(c.locations)) {
      for (const loc of c.locations) {
        if (loc.name) candCities.push(loc.name.toLowerCase());
        if (loc.country) candCountries.push(loc.country.toLowerCase());
      }
    }
    if (c.location) {
      if (c.location.name) candCities.push(c.location.name.toLowerCase());
      if (c.location.country) candCountries.push(c.location.country.toLowerCase());
    }
    for (const lid of candLocIds) {
      const lObj = LOCATIONS.find((l) => l.id === lid);
      if (lObj) {
        if (lObj.name) candCities.push(lObj.name.toLowerCase());
        if (lObj.country) candCountries.push(lObj.country.toLowerCase());
      }
    }

    if (candLocIds.includes(targetLocationId) || (targetCity && candCities.includes(targetCity))) {
      bucket1.push(c);
    } else if (targetCountry && candCountries.includes(targetCountry)) {
      bucket2.push(c);
    } else {
      bucket3.push(c);
    }
  }

  // Deterministic tie-breaking sort inside each bucket
  const deterministicSort = (a, b) => {
    const aInterviewed = Boolean(a.interviewedByOutlineDev || a.interviewedAt);
    const bInterviewed = Boolean(b.interviewedByOutlineDev || b.interviewedAt);
    if (aInterviewed !== bInterviewed) {
      return aInterviewed ? -1 : 1;
    }
    const nameDiff = (a.displayName || '').localeCompare(b.displayName || '');
    if (nameDiff !== 0) return nameDiff;
    return (a.slug || '').localeCompare(b.slug || '');
  };

  bucket1.sort(deterministicSort);
  bucket2.sort(deterministicSort);
  bucket3.sort(deterministicSort);

  // Up to 3 community profiles
  const selectedCommunity = [];
  const seenSlugs = new Set();
  if (defaultExpert?.slug) {
    seenSlugs.add(defaultExpert.slug);
  }

  for (const c of [...bucket1, ...bucket2, ...bucket3]) {
    if (c.slug && !seenSlugs.has(c.slug)) {
      seenSlugs.add(c.slug);
      selectedCommunity.push(c);
      if (selectedCommunity.length === 3) break;
    }
  }

  // If fewer than 3 community profiles match the skill, fill remaining slots with
  // other approved profiles with the same role (any skill, interviewed first)
  if (selectedCommunity.length < 3) {
    otherSkillCandidates.sort(deterministicSort);
    for (const c of otherSkillCandidates) {
      if (selectedCommunity.length >= 3) break;
      if (c.slug && !seenSlugs.has(c.slug)) {
        seenSlugs.add(c.slug);
        selectedCommunity.push(c);
      }
    }
  }

  // Result: default expert FIRST, then up to 3 community profiles. Max 4 cards.
  const result = [];
  if (defaultExpert && defaultExpert.slug) {
    result.push(defaultExpert);
  }
  for (const c of selectedCommunity) {
    result.push(c);
  }

  return result;
}

export const OWNER_EXPERT_SLUG = 'ramkumar';

/**
 * Cached expert matching query.
 * Controlled by EXPERTS_MATCHING_ENABLED environment variable (default false).
 * With the flag off, returns [] so rendered HTML is byte-for-byte unchanged.
 */
export async function getExpertsFor({ skillId, locationId, intent = 'mentor' }) {
  const isEnabled = process.env.EXPERTS_MATCHING_ENABLED === 'true' || process.env.EXPERTS_MATCHING_ENABLED === '1';
  if (!isEnabled) {
    return [];
  }

  const queryAndRank = async () => {
    try {
      const dbConnectModule = await import('./mongodb.js');
      const dbConnect = dbConnectModule.default || dbConnectModule;
      await dbConnect();

      const modelModule = await import('../models/MentorApplication.js');
      const MentorApplication = modelModule.default || modelModule;

      const docs = await MentorApplication.find({
        status: { $nin: ['hidden', 'rejected'] },
        published: { $ne: null },
        roles: intent,
        'published.skillIds': skillId,
      }).lean();

      let fallbackDocs = [];
      if (docs.length < 3) {
        const matchingIds = docs.map((d) => d._id);
        fallbackDocs = await MentorApplication.find({
          status: { $nin: ['hidden', 'rejected'] },
          published: { $ne: null },
          roles: intent,
          _id: { $nin: matchingIds },
        })
          .limit(6)
          .lean();
      }

      const publicCandidates = docs.map(toPublicProfile).filter(Boolean);
      const publicFallback = fallbackDocs.map(toPublicProfile).filter(Boolean);

      // Keep the site owner's live DB profile visible first across skill/location pages
      let ownerExpert =
        publicCandidates.find((c) => c.slug === OWNER_EXPERT_SLUG) ||
        publicFallback.find((c) => c.slug === OWNER_EXPERT_SLUG) ||
        null;

      if (!ownerExpert && typeof MentorApplication.findOne === 'function') {
        const ownerDoc = await MentorApplication.findOne({
          slug: OWNER_EXPERT_SLUG,
          status: { $nin: ['hidden', 'rejected'] },
          published: { $ne: null },
          roles: intent,
        }).lean();
        ownerExpert = toPublicProfile(ownerDoc);
      }

      const ownerEligible =
        ownerExpert &&
        Array.isArray(ownerExpert.roles) &&
        ownerExpert.roles.includes(intent) &&
        (intent === 'mentor'
          ? Boolean(ownerExpert.mentor?.headline || ownerExpert.mentor?.summary)
          : Boolean(ownerExpert.hire?.headline || ownerExpert.hire?.summary))
          ? ownerExpert
          : null;

      const ranked = rankExperts({
        candidates: publicCandidates,
        fallbackCandidates: publicFallback,
        targetSkillId: skillId,
        targetLocationId: locationId,
        intent,
        defaultExpert: ownerEligible,
      });

      if (!Array.isArray(ranked) || ranked.length === 0) {
        return ranked;
      }

      const slugs = [...new Set(ranked.map((e) => e?.slug).filter(Boolean))];
      let statsBySlug = new Map();
      if (slugs.length > 0) {
        try {
          const [{ REVIEW_MIN_COUNT_FOR_AVERAGE }, reviewModelMod] = await Promise.all([
            import('./expert-reviews.js'),
            import('../models/ExpertReview.js'),
          ]);
          const ExpertReview = reviewModelMod?.default || reviewModelMod;
          if (ExpertReview && typeof ExpertReview.aggregate === 'function') {
            const stats = await ExpertReview.aggregate([
              { $match: { expertSlug: { $in: slugs }, status: 'approved' } },
              { $group: { _id: '$expertSlug', count: { $sum: 1 }, avg: { $avg: '$rating' } } },
            ]);
            if (Array.isArray(stats)) {
              for (const row of stats) {
                if (!row?._id) continue;
                const count = Number(row.count) || 0;
                const avg =
                  count >= REVIEW_MIN_COUNT_FOR_AVERAGE && typeof row.avg === 'number'
                    ? Math.round(row.avg * 10) / 10
                    : null;
                statsBySlug.set(row._id, { reviewCount: count, averageRating: avg });
              }
            }
          }
        } catch (revErr) {
          console.warn('getExpertsFor review aggregation warning:', revErr?.message || revErr);
        }
      }

      return ranked.map((e) => {
        const stats = statsBySlug.get(e?.slug);
        return stats
          ? { ...e, reviewCount: stats.reviewCount, averageRating: stats.averageRating }
          : { ...e, reviewCount: 0, averageRating: null };
      });
    } catch (err) {
      console.error('getExpertsFor database query error:', err);
      return rankExperts({
        candidates: [],
        targetSkillId: skillId,
        targetLocationId: locationId,
        intent,
        defaultExpert: null,
      });
    }
  };

  // In development (NODE_ENV !== 'production') skip unstable_cache
  if (process.env.NODE_ENV !== 'production') {
    return await queryAndRank();
  }

  // Attempt Next.js unstable_cache if available in this runtime
  try {
    const nextCache = await import('next/cache');
    if (nextCache && typeof nextCache.unstable_cache === 'function') {
      const cachedFn = nextCache.unstable_cache(
        queryAndRank,
        [`experts-match-${skillId}-${locationId || 'any'}-${intent}`],
        {
          tags: [`experts:skill:${skillId}`, 'experts:owner', 'experts:reviews'],
          revalidate: 86400,
        }
      );
      return await cachedFn();
    }
  } catch {
    // Fall back to direct execution if not inside Next.js cache environment
  }

  return await queryAndRank();
}
