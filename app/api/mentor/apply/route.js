import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/lib/auth';
import dbConnect from '@/app/lib/mongodb';
import MentorApplication from '@/app/models/MentorApplication';
import { v2 as cloudinary } from 'cloudinary';
import {
  validateHeadline,
  validateSummary,
  validateSkillIds,
  validateLocation,
  validateProjects,
  validateConsents,
  validateApplyRoles,
  validateApplyPhotoUrl,
  validateWhatsApp,
  ALLOWED_OVERLAP_ZONES,
  parseYearsExperience,
  escapeHtml,
  hasUrls,
  REQUIRED_CONSENTS,
  revalidateExpertSkillTags,
  revalidateExpertProfilePath,
  revalidateExpertDirectoryPaths,
  shouldRevalidateOnProfileSave,
} from '@/app/lib/experts';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';

async function revalidateProfileMutation({ skillIds, slug, previousSlug = '' }) {
  await revalidateExpertSkillTags(skillIds);
  if (slug === 'ramkumar' || previousSlug === 'ramkumar') {
    try {
      const { revalidateTag } = await import('next/cache');
      revalidateTag('experts:owner');
    } catch {}
  }
  await revalidateExpertProfilePath(slug);
  if (previousSlug && previousSlug !== slug) {
    await revalidateExpertProfilePath(previousSlug);
  }
  await revalidateExpertDirectoryPaths();
}

async function sendApplicantNotification({ to, subject, html, text }) {
  const fromEmail = process.env.EMAIL_FROM || process.env.EMAIL_USER || 'no-reply@outlinedev.com';

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      let resendFrom = 'onboarding@resend.dev';
      if (process.env.EMAIL_FROM && !process.env.EMAIL_FROM.includes('@gmail.com') && !process.env.EMAIL_FROM.includes('@example.com')) {
        resendFrom = process.env.EMAIL_FROM;
      }
      await resend.emails.send({
        from: `OutlineDev <${resendFrom}>`,
        to,
        subject,
        html,
        text,
      });
      return;
    } catch (err) {
      console.warn('Resend notification error:', err.message);
    }
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASSWORD;
  if (emailUser && emailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: emailUser, pass: emailPass },
      });
      await transporter.sendMail({
        from: `"OutlineDev" <${fromEmail}>`,
        to,
        subject,
        html,
        text,
      });
      return;
    } catch (err) {
      console.warn('Nodemailer notification error:', err.message);
    }
  }

  console.log(`[EMAIL NOTIFICATION] To: ${to} | Subject: ${subject}`);
}

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const application = await MentorApplication.findOne({ userId: session.user.id });

    return NextResponse.json({ application });
  } catch (error) {
    console.error('Fetch Application Error:', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const body = await req.json().catch(() => ({}));

    const existingApp = await MentorApplication.findOne({ userId: session.user.id });
    const previousSlug = existingApp?.slug || '';
    const previousStatus = existingApp?.status || '';

    // Handle "Hide my profile" action
    if (body.action === 'hide') {
      if (!existingApp) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      existingApp.status = 'hidden';
      await existingApp.save();
      const hideSkills = [...(existingApp.published?.skillIds || []), ...(existingApp.draft?.skillIds || [])];
      await revalidateProfileMutation({ skillIds: hideSkills, slug: existingApp.slug });
      return NextResponse.json({ success: true, status: 'hidden' });
    }

    // Handle "Unhide" action (restore live approved profile; refused if hiddenByAdmin)
    if (body.action === 'unhide') {
      if (!existingApp) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      if (existingApp.hiddenByAdmin) {
        return NextResponse.json(
          { error: 'Your profile was hidden by an administrator. Please contact OutlineDev support.' },
          { status: 403 }
        );
      }
      if (existingApp.published) {
        existingApp.status = 'approved';
        await existingApp.save();
        const unhideSkills = [...(existingApp.published?.skillIds || []), ...(existingApp.draft?.skillIds || [])];
        await revalidateProfileMutation({ skillIds: unhideSkills, slug: existingApp.slug });
        return NextResponse.json({ success: true, status: 'approved' });
      }
      return NextResponse.json({ error: 'Cannot unhide without an approved published profile' }, { status: 400 });
    }

    // Handle "Request deletion" action
    if (body.action === 'delete') {
      if (!existingApp) return NextResponse.json({ error: 'Not found' }, { status: 404 });
      const deletedSlug = existingApp.slug || '';
      const deletedSkills = [...(existingApp.published?.skillIds || []), ...(existingApp.draft?.skillIds || [])];

      // Remove photo from Cloudinary if public ID is known
      if (existingApp.photoPublicId && process.env.CLOUDINARY_CLOUD_NAME) {
        try {
          cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
          });
          await cloudinary.uploader.destroy(existingApp.photoPublicId);
        } catch (cErr) {
          console.error('Cloudinary deletion error:', cErr);
        }
      }

      await MentorApplication.deleteOne({ _id: existingApp._id });
      await revalidateProfileMutation({ skillIds: deletedSkills, slug: deletedSlug });
      return NextResponse.json({ success: true, message: 'Profile deleted successfully.' });
    }

    // Whitelist and sanitize submitted data
    const {
      displayName,
      whatsapp,
      photoUrl,
      photoPublicId,
      roles,
      draft,
      consents,
      isDraftSave,
    } = body;

    // 1. Roles validation
    const rolesErr = validateApplyRoles(roles, Boolean(isDraftSave));
    if (rolesErr) {
      return NextResponse.json({ error: rolesErr, field: 'roles' }, { status: 400 });
    }

    // 2. Display Name validation: 2-60 chars, no < >, no URLs
    const cleanName = displayName ? String(displayName).trim() : '';
    if (!isDraftSave || cleanName) {
      if (cleanName.length < 2 || cleanName.length > 60) {
        return NextResponse.json(
          { error: 'Display name must be between 2 and 60 characters.', field: 'displayName' },
          { status: 400 }
        );
      }
      if (/[<>]/.test(cleanName)) {
        return NextResponse.json(
          { error: 'Display name cannot contain angle brackets (< or >).', field: 'displayName' },
          { status: 400 }
        );
      }
      if (hasUrls(cleanName)) {
        return NextResponse.json(
          { error: 'Display name cannot contain website URLs.', field: 'displayName' },
          { status: 400 }
        );
      }
    }

    // 3. WhatsApp validation: optional +, 8-15 digits. Not required for draft saves.
    const cleanWhatsapp = whatsapp ? String(whatsapp).trim() : '';
    const whatsappErr = validateWhatsApp(cleanWhatsapp, Boolean(isDraftSave));
    if (whatsappErr) {
      return NextResponse.json({ error: whatsappErr, field: 'whatsapp' }, { status: 400 });
    }

    // 4. photoUrl validation
    const photoErr = validateApplyPhotoUrl(photoUrl, Boolean(isDraftSave));
    if (photoErr) {
      return NextResponse.json({ error: photoErr, field: 'photoUrl' }, { status: 400 });
    }

    // 5. github, linkedin and project urls validation
    function validateHttpsHost(urlStr, requiredHost, fieldName) {
      if (!urlStr) return null;
      try {
        const u = new URL(urlStr);
        if (u.protocol !== 'https:') {
          return `${fieldName} must use HTTPS.`;
        }
        if (requiredHost) {
          const host = u.hostname.toLowerCase();
          if (host !== requiredHost && !host.endsWith('.' + requiredHost)) {
            return `${fieldName} must be on ${requiredHost}.`;
          }
        }
        return null;
      } catch {
        return `${fieldName} must be a valid URL.`;
      }
    }

    const githubErr = validateHttpsHost(draft?.links?.github, 'github.com', 'GitHub URL');
    if (githubErr) return NextResponse.json({ error: githubErr, field: 'draft.links.github' }, { status: 400 });

    const linkedinErr = validateHttpsHost(draft?.links?.linkedin, 'linkedin.com', 'LinkedIn URL');
    if (linkedinErr) return NextResponse.json({ error: linkedinErr, field: 'draft.links.linkedin' }, { status: 400 });

    if (Array.isArray(draft?.projects)) {
      for (let i = 0; i < draft.projects.length; i++) {
        const p = draft.projects[i];
        if (p?.url) {
          const projUrlErr = validateHttpsHost(p.url, null, `Project #${i + 1} URL`);
          if (projUrlErr) return NextResponse.json({ error: projUrlErr, field: 'projects' }, { status: 400 });
        }
      }
    }

    // Strict validation for full submission (when not just saving work-in-progress draft)
    if (!isDraftSave) {
      // Role specific headline and summary validation
      if (roles.includes('mentor')) {
        const headlineErr = validateHeadline(draft?.mentor?.headline);
        if (headlineErr) return NextResponse.json({ error: `Mentor Headline: ${headlineErr}`, field: 'mentor.headline' }, { status: 400 });

        const summaryErr = validateSummary(draft?.mentor?.summary, 'Mentor');
        if (summaryErr) return NextResponse.json({ error: summaryErr, field: 'mentor.summary' }, { status: 400 });
      }

      if (roles.includes('hire')) {
        const headlineErr = validateHeadline(draft?.hire?.headline);
        if (headlineErr) return NextResponse.json({ error: `Hire Headline: ${headlineErr}`, field: 'hire.headline' }, { status: 400 });

        const summaryErr = validateSummary(draft?.hire?.summary, 'Hire Developer');
        if (summaryErr) return NextResponse.json({ error: summaryErr, field: 'hire.summary' }, { status: 400 });
      }

      // Skills validation (max 8, must exist in SKILLS)
      const skillsErr = validateSkillIds(draft?.skillIds);
      if (skillsErr) return NextResponse.json({ error: skillsErr, field: 'skillIds' }, { status: 400 });

      // Location validation (1-5 locations, overlap zones)
      const locIds = Array.isArray(draft?.locationIds) && draft.locationIds.length > 0
        ? draft.locationIds
        : (draft?.locationId ? [draft.locationId] : ['online']);
      const locErr = validateLocation(locIds[0], draft?.locationOther, locIds);
      if (locErr) return NextResponse.json({ error: locErr, field: 'locationIds' }, { status: 400 });

      // Years of experience validation (0-40)
      const yrsParsed = parseYearsExperience(draft?.yearsExperience, false);
      if (!yrsParsed.valid) {
        return NextResponse.json({ error: yrsParsed.error, field: 'yearsExperience' }, { status: 400 });
      }

      // Projects validation (max 3)
      const projErr = validateProjects(draft?.projects);
      if (projErr) return NextResponse.json({ error: projErr, field: 'projects' }, { status: 400 });
    }

    // Merge consents instead of overwriting; never wipe existing consent timestamps
    const existingConsents = existingApp?.consents
      ? typeof existingApp.consents.toObject === 'function'
        ? existingApp.consents.toObject()
        : existingApp.consents
      : {};
    const updatedConsents = { ...existingConsents };
    const now = new Date();
    if (consents && typeof consents === 'object') {
      for (const key of REQUIRED_CONSENTS) {
        if (consents[key]) {
          updatedConsents[key] = updatedConsents[key] || now;
        }
      }
    }

    if (!isDraftSave) {
      const consentErr = validateConsents(updatedConsents);
      if (consentErr) return NextResponse.json({ error: consentErr, field: 'consents' }, { status: 400 });
    }

    // Cap array lengths and string lengths
    const cleanTopics = Array.isArray(draft?.mentor?.topics)
      ? draft.mentor.topics.slice(0, 10).map((t) => String(t || '').trim().slice(0, 60)).filter(Boolean)
      : [];
    const cleanFormats = Array.isArray(draft?.mentor?.formats)
      ? draft.mentor.formats.slice(0, 5).map((f) => String(f || '').trim().slice(0, 60)).filter(Boolean)
      : [];
    const cleanLanguages = Array.isArray(draft?.languages) && draft.languages.length > 0
      ? draft.languages.slice(0, 10).map((l) => String(l || '').trim().slice(0, 40)).filter(Boolean)
      : ['English'];
    const cleanEngagementTypes = Array.isArray(draft?.hire?.engagementTypes)
      ? draft.hire.engagementTypes.slice(0, 5).map((e) => String(e || '').trim().slice(0, 60)).filter(Boolean)
      : [];
    const cleanAvailability = String(draft?.hire?.availability || 'Part-time (10-20 hrs/week)').trim().slice(0, 100);
    const cleanTimezone = String(draft?.timezone || 'UTC').trim().slice(0, 60);
    const cleanLocationIds = (Array.isArray(draft?.locationIds) && draft.locationIds.length > 0
      ? draft.locationIds
      : [draft?.locationId || 'online']
    ).slice(0, 5).map(l => String(l || '').trim()).filter(Boolean);

    const cleanOverlapZones = Array.isArray(draft?.overlapZones)
      ? draft.overlapZones.filter(z => ALLOWED_OVERLAP_ZONES.includes(z))
      : [];

    const cleanLocationOther = {
      country: String(draft?.locationOther?.country || '').trim().slice(0, 60),
      city: String(draft?.locationOther?.city || '').trim().slice(0, 60),
    };

    const cleanCourseDetails = draft?.mentor?.courseDetails?.title?.trim()
      ? {
          title: String(draft.mentor.courseDetails.title).trim().slice(0, 100),
          audience: String(draft.mentor.courseDetails.audience || '').trim().slice(0, 500),
          curriculum: String(draft.mentor.courseDetails.curriculum || '').trim().slice(0, 3000),
          syllabusUrl: String(draft.mentor.courseDetails.syllabusUrl || '').trim().slice(0, 300),
        }
      : null;

    const cleanOfflineSupport = Boolean(draft?.offlineSupport || draft?.mentor?.offlineSupport);

    // Sanitize draft payload
    const cleanDraft = {
      displayName: cleanName || existingApp?.draft?.displayName || existingApp?.displayName || '',
      photoUrl: photoUrl ? String(photoUrl).trim() : (existingApp?.draft?.photoUrl || existingApp?.photoUrl || ''),
      roles: Array.isArray(roles) && roles.length > 0 ? roles : (existingApp?.draft?.roles || existingApp?.roles || []),
      mentor: {
        headline: draft?.mentor?.headline ? String(draft.mentor.headline).trim() : '',
        summary: draft?.mentor?.summary ? String(draft.mentor.summary).trim() : '',
        rate: Number(draft?.mentor?.rate) || 0,
        topics: cleanTopics,
        formats: cleanFormats,
        courseDetails: cleanCourseDetails,
        offlineSupport: cleanOfflineSupport,
      },
      hire: {
        headline: draft?.hire?.headline ? String(draft.hire.headline).trim() : '',
        summary: draft?.hire?.summary ? String(draft.hire.summary).trim() : '',
        rate: Number(draft?.hire?.rate) || 0,
        availability: cleanAvailability,
        engagementTypes: cleanEngagementTypes,
      },
      skillIds: Array.isArray(draft?.skillIds) ? draft.skillIds : [],
      locationId: cleanLocationIds[0] || 'online',
      locationIds: cleanLocationIds,
      overlapZones: cleanOverlapZones,
      locationOther: cleanLocationOther,
      timezone: cleanTimezone,
      yearsExperience: draft?.yearsExperience !== undefined && draft?.yearsExperience !== '' ? (Number(draft?.yearsExperience) || 0) : 0,
      languages: cleanLanguages,
      offlineSupport: cleanOfflineSupport,
      links: {
        github: draft?.links?.github ? String(draft.links.github).trim() : '',
        linkedin: draft?.links?.linkedin ? String(draft.links.linkedin).trim() : '',
        googleReviewsUrl: existingApp?.draft?.links?.googleReviewsUrl || '',
      },
      projects: Array.isArray(draft?.projects)
        ? draft.projects.slice(0, 3).map((p) => ({
            title: String(p.title || '').trim(),
            description: String(p.description || '').trim(),
            url: String(p.url || '').trim(),
          }))
        : [],
    };

    // Determine target status:
    // If saving draft, status is 'draft'.
    // If submitting for review: status is 'pending' (published stays live until re-approved).
    const newStatus = isDraftSave ? 'draft' : 'pending';

    const updateDoc = {
      $set: {
        ...(cleanName && { displayName: cleanName }),
        ...(photoUrl && { photoUrl }),
        ...(photoPublicId && { photoPublicId }),
        ...(cleanWhatsapp !== undefined && { whatsapp: cleanWhatsapp }),
        ...(Array.isArray(roles) && roles.length > 0 && { roles }),
        draft: cleanDraft,
        consents: updatedConsents,
        status: newStatus,

        // Sync legacy fields for backwards compatibility
        skills: cleanDraft.skillIds,
        yearsExperience: cleanDraft.yearsExperience,
        hourlyRate: cleanDraft.mentor.rate || cleanDraft.hire.rate || 0,
        bio: cleanDraft.mentor.summary || cleanDraft.hire.summary || '',
        linkedin: cleanDraft.links.linkedin,
        github: cleanDraft.links.github,
        availability: cleanDraft.hire.availability,
        mentorHeadline: cleanDraft.mentor.headline,
        mentorBio: cleanDraft.mentor.summary,
        hireHeadline: cleanDraft.hire.headline,
        hireBio: cleanDraft.hire.summary,
      },
      $setOnInsert: {
        userId: session.user.id,
      },
    };

    const application = await MentorApplication.findOneAndUpdate(
      { userId: session.user.id },
      updateDoc,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    if (shouldRevalidateOnProfileSave(previousStatus, application.status)) {
      const appSkills = [...(application.published?.skillIds || []), ...(cleanDraft.skillIds || [])];
      await revalidateProfileMutation({
        skillIds: appSkills,
        slug: application.slug || previousSlug,
        previousSlug,
      });
    }

    // On a new submission (status: pending, not drafts), email the owner
    if (!isDraftSave) {
      try {
        const adminTo = process.env.ADMIN_EMAIL || process.env.HIRE_INQUIRY_TO || 'hi@outlinedev.com';
        const safeName = escapeHtml(cleanName || 'Developer');
        await sendApplicantNotification({
          to: adminTo,
          subject: `New expert application from ${cleanName || 'Developer'}`,
          text: `A new expert application has been submitted by ${cleanName || 'Developer'}.\n\nReview application: https://www.outlinedev.com/admin/mentors`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; color: #1e293b;">
              <h2 style="color: #059669;">New Expert Application 🎯</h2>
              <p>A new expert application has been submitted by <strong>${safeName}</strong> on OutlineDev.</p>
              <p><a href="https://www.outlinedev.com/admin/mentors" style="display: inline-block; padding: 10px 18px; background-color: #059669; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">Review in Admin Mentors</a></p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <p style="font-size: 12px; color: #64748b;">OutlineDev Notification System</p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.warn('Failed to send admin notification email:', emailErr.message);
      }
    }

    return NextResponse.json({ success: true, application });
  } catch (error) {
    console.error('Mentor Application Error:', error);
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const existingApp = await MentorApplication.findOne({ userId: session.user.id });
    if (!existingApp) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const deletedSlug = existingApp.slug || '';
    const deletedSkills = [...(existingApp.published?.skillIds || []), ...(existingApp.draft?.skillIds || [])];

    if (existingApp.photoPublicId && process.env.CLOUDINARY_CLOUD_NAME) {
      try {
        cloudinary.config({
          cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
          api_key: process.env.CLOUDINARY_API_KEY,
          api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        await cloudinary.uploader.destroy(existingApp.photoPublicId);
      } catch (cErr) {
        console.error('Cloudinary photo delete error:', cErr);
      }
    }

    await MentorApplication.deleteOne({ _id: existingApp._id });
    await revalidateProfileMutation({ skillIds: deletedSkills, slug: deletedSlug });
    return NextResponse.json({ success: true, message: 'Profile deleted successfully.' });
  } catch (error) {
    console.error('Delete Application Error:', error);
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}
