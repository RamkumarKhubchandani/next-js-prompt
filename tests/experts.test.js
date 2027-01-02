import { test, describe, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

import {
  toPublicProfile,
  formatSlug,
  generateUniqueSlug,
  validateHeadline,
  validateSummary,
  validateSkillIds,
  validateLocation,
  validateProjects,
  validateConsents,
  validateApprovableApplication,
  validateApplyRoles,
  validateApplyPhotoUrl,
  validateWhatsApp,
  parseYearsExperience,
  mapServerErrorToField,
  escapeHtml,
  REQUIRED_CONSENTS,
  rankExperts,
  hireSlugToSkillId,
  hasUrls,
  ALLOWED_REQUEST_STATUSES,
  isValidObjectId,
  evaluateAdminAccess,
  revalidateExpertSkillTags,
  revalidateExpertProfilePath,
  revalidateExpertDirectoryPaths,
  shouldRevalidateOnProfileSave,
} from '../app/lib/experts.js';
import { safeCallbackUrl } from '../app/lib/safe-redirect.js';
import { DEFAULT_EXPERT } from '../app/lib/default-expert.js';
import { safeJsonLd } from '../app/lib/schema-helpers.js';
import { buildBlogSitemapXml, KNOWN_INTERVIEW_HUBS } from '../app/lib/blog-sitemap.js';
import { SKILL_GUIDES, getSkillGuide } from '../app/lib/skill-guides.js';

describe('1. Slug Generation', () => {
  test('generates basic slug in firstname-lastname format', () => {
    const slug = formatSlug('John Doe');
    assert.strictEqual(slug, 'john-doe');
  });

  test('normalizes spaces, uppercase, and special characters', () => {
    const slug = formatSlug('  Jane @ Doe-Smith! #123  ');
    assert.strictEqual(slug, 'jane-doe-smith-123');
  });

  test('falls back to "developer" if name is empty or symbols only', () => {
    assert.strictEqual(formatSlug('!@#$%^'), 'developer');
    assert.strictEqual(formatSlug(''), 'developer');
    assert.strictEqual(formatSlug(null), 'developer');
  });

  test('handles unique collision resolution (-2, -3)', async () => {
    const existingSlugs = new Set(['john-doe', 'john-doe-2']);
    const mockModel = {
      findOne: (query) => ({
        select: () => ({
          lean: async () => (existingSlugs.has(query.slug) ? { _id: '123' } : null),
        }),
      }),
    };

    const resolved = await generateUniqueSlug('John Doe', null, mockModel);
    assert.strictEqual(resolved, 'john-doe-3');
  });
});

describe('2. Validation Rules', () => {
  describe('validateHeadline', () => {
    test('passes for valid plain text <= 70 chars', () => {
      const err = validateHeadline('Staff Frontend Architect & Lead Mentor (12+ Yrs Exp)');
      assert.strictEqual(err, null);
    });

    test('passes for technical headlines with .NET and ASP.NET', () => {
      assert.strictEqual(validateHeadline('Senior .NET Core Developer & Tech Lead'), null);
      assert.strictEqual(validateHeadline('Staff ASP.NET Core Engineer'), null);
      assert.strictEqual(validateHeadline('.NET Backend Architect (10+ Yrs Exp)'), null);
    });

    test('fails if empty or whitespace', () => {
      assert.match(validateHeadline('   '), /Headline cannot be empty/);
      assert.match(validateHeadline(''), /Headline is required/);
      assert.match(validateHeadline(null), /Headline is required/);
    });

    test('fails if exceeding 70 chars', () => {
      const longHeadline = 'A'.repeat(71);
      assert.match(validateHeadline(longHeadline), /70 characters or fewer/);
    });

    test('fails if containing HTML tags', () => {
      assert.match(validateHeadline('Senior Developer <script>alert(1)</script>'), /no HTML tags/);
      assert.match(validateHeadline('<b>Lead</b> Engineer'), /no HTML tags/);
    });

    test('fails if containing URLs or domains', () => {
      assert.match(validateHeadline('Hire me at https://example.com'), /cannot contain website URLs/);
      assert.match(validateHeadline('Visit outlinedev.com for more'), /cannot contain website URLs/);
      assert.match(validateHeadline('Portfolio: mywork.net for samples'), /cannot contain website URLs/);
    });
  });

  describe('validateSummary', () => {
    const sampleWords = (count) => Array(count).fill('word').join(' ');

    test('passes for valid 80 to 300 words summary', () => {
      const err = validateSummary(sampleWords(100), 'Mentor');
      assert.strictEqual(err, null);
    });

    test('fails if under 80 words', () => {
      const err = validateSummary(sampleWords(79), 'Mentor');
      assert.match(err, /at least 80 words/);
    });

    test('fails if over 300 words', () => {
      const err = validateSummary(sampleWords(301), 'Mentor');
      assert.match(err, /cannot exceed 300 words/);
    });

    test('fails if containing HTML tags', () => {
      const text = sampleWords(100) + ' <img src="x" onerror="alert(1)" />';
      const err = validateSummary(text, 'Hire');
      assert.match(err, /plain text with no HTML tags/);
    });
  });

  describe('validateSkillIds', () => {
    test('passes for 1 to 8 valid skill IDs from SKILLS', () => {
      assert.strictEqual(validateSkillIds(['react', 'nextjs', 'typescript']), null);
      assert.strictEqual(validateSkillIds(['javascript']), null);
    });

    test('fails if empty', () => {
      assert.match(validateSkillIds([]), /at least 1 skill/);
      assert.match(validateSkillIds(null), /at least 1 skill/);
    });

    test('fails if over 8 skills', () => {
      const nine = ['react', 'nextjs', 'javascript', 'typescript', 'nodejs', 'mongodb', 'html-css', 'vue', 'angular'];
      assert.match(validateSkillIds(nine), /maximum of 8/);
    });

    test('fails for invalid or unrecognized skill id', () => {
      assert.match(validateSkillIds(['react', 'non-existent-stack']), /Invalid skill/);
    });
  });

  describe('validateLocation', () => {
    test('passes for valid location in LOCATIONS', () => {
      assert.strictEqual(validateLocation('jamnagar'), null);
      assert.strictEqual(validateLocation('bangalore'), null);
      assert.strictEqual(validateLocation('online'), null);
    });

    test('passes for "other" with valid country and city', () => {
      assert.strictEqual(
        validateLocation('other', { country: 'Canada', city: 'Toronto' }),
        null
      );
    });

    test('fails for "other" with missing country or city', () => {
      assert.match(validateLocation('other', { country: '', city: 'Toronto' }), /specify both country and city/);
      assert.match(validateLocation('other', { country: 'Canada', city: '' }), /specify both country and city/);
    });

    test('fails for invalid location ID', () => {
      assert.match(validateLocation('atlantis'), /Invalid location/);
      assert.match(validateLocation(null), /select a location/);
    });
  });

  describe('validateProjects', () => {
    test('passes for valid 1 to 3 projects', () => {
      const projects = [
        { title: 'Project 1', description: 'Real-time dashboard', url: 'https://example.com' },
        { title: 'Project 2', description: 'Next.js commerce app' },
      ];
      assert.strictEqual(validateProjects(projects), null);
    });

    test('fails if exceeding 3 projects', () => {
      const four = [
        { title: 'P1', description: 'Desc 1' },
        { title: 'P2', description: 'Desc 2' },
        { title: 'P3', description: 'Desc 3' },
        { title: 'P4', description: 'Desc 4' },
      ];
      assert.match(validateProjects(four), /maximum of 3 projects/);
    });

    test('fails if title or description is missing', () => {
      assert.match(validateProjects([{ title: '', description: 'Desc' }]), /requires a title/);
      assert.match(validateProjects([{ title: 'P1', description: '' }]), /requires a one-line description/);
    });
  });

  describe('validateConsents', () => {
    test('passes when all 6 required consents are present with timestamps', () => {
      const now = new Date().toISOString();
      const consents = {
        publicProfile: now,
        publicPhoto: now,
        realName: now,
        terms: now,
        mayInterview: now,
        receiveLeads: now,
      };
      assert.strictEqual(validateConsents(consents), null);
    });

    test('fails if any consent is missing', () => {
      for (const requiredKey of REQUIRED_CONSENTS) {
        const consents = {
          publicProfile: '2026-01-01',
          publicPhoto: '2026-01-01',
          realName: '2026-01-01',
          terms: '2026-01-01',
          mayInterview: '2026-01-01',
          receiveLeads: '2026-01-01',
        };
        delete consents[requiredKey];
        assert.match(validateConsents(consents), new RegExp(`Missing required consent: "${requiredKey}"`));
      }
    });
  });
});

describe('3. toPublicProfile Protection & Visibility (Zero Private Field Leaks)', () => {
  const dummyDoc = {
    _id: '507f1f77bcf86cd799439011',
    userId: '507f1f77bcf86cd799439012',
    slug: 'alice-smith',
    displayName: 'Alice Smith',
    photoUrl: 'https://images.example.com/alice.jpg',
    photoPublicId: 'cloudinary_secret_id_123',
    status: 'approved',
    roles: ['mentor', 'hire'],
    email: 'alice.private@example.com',
    phone: '+1-555-123-4567',
    adminNotes: 'Top candidate passed interview with flying colors.',
    reviewedBy: '507f1f77bcf86cd799439099',
    reviewedAt: new Date(),
    interviewedAt: new Date('2026-02-01T10:00:00.000Z'),
    approvedAt: new Date('2026-02-02T12:00:00.000Z'),
    consents: {
      publicProfile: new Date(),
      publicPhoto: new Date(),
      realName: new Date(),
      terms: new Date(),
      mayInterview: new Date(),
      receiveLeads: new Date(),
    },
    draft: {
      displayName: 'Alice In Progress',
      skillIds: ['python'],
    },
    published: {
      skillIds: ['react', 'nextjs'],
      locationId: 'jamnagar',
      timezone: 'Asia/Kolkata',
      yearsExperience: 7,
      languages: ['English'],
      links: {
        github: 'https://github.com/alicesmith',
        linkedin: 'https://linkedin.com/in/alicesmith',
      },
      projects: [{ title: 'Design System', description: 'Accessible UI components', url: 'https://ui.example.com' }],
      mentor: {
        headline: 'Staff React Engineer',
        summary: 'A'.repeat(500),
        rate: 45,
        topics: ['State Management'],
        formats: ['1-on-1 Mentorship'],
      },
      hire: {
        headline: 'Senior Full Stack Consultant',
        summary: 'B'.repeat(500),
        rate: 55,
        availability: 'Immediate',
        engagementTypes: ['Part-Time'],
      },
    },
  };

  test('returns null if status is "hidden" or "rejected"', () => {
    assert.strictEqual(toPublicProfile({ ...dummyDoc, status: 'rejected' }), null);
    assert.strictEqual(toPublicProfile({ ...dummyDoc, status: 'hidden' }), null);
  });

  test('keeps live profile online when published exists even if status is "pending" or "draft"', () => {
    const pendingLive = toPublicProfile({ ...dummyDoc, status: 'pending' });
    assert.ok(pendingLive);
    assert.strictEqual(pendingLive.displayName, 'Alice Smith');

    const draftLive = toPublicProfile({ ...dummyDoc, status: 'draft' });
    assert.ok(draftLive);
    assert.strictEqual(draftLive.displayName, 'Alice Smith');
  });

  test('returns null if published data is missing', () => {
    assert.strictEqual(toPublicProfile({ ...dummyDoc, published: null }), null);
    assert.strictEqual(toPublicProfile({ ...dummyDoc, published: null, status: 'pending' }), null);
  });

  test('never leaks private fields on approved profile', () => {
    const pub = toPublicProfile(dummyDoc);
    assert.ok(pub);

    // Private fields must be strictly undefined
    assert.strictEqual(pub.email, undefined);
    assert.strictEqual(pub.phone, undefined);
    assert.strictEqual(pub.adminNotes, undefined);
    assert.strictEqual(pub.reviewedBy, undefined);
    assert.strictEqual(pub.reviewedAt, undefined);
    assert.strictEqual(pub.consents, undefined);
    assert.strictEqual(pub.draft, undefined);
    assert.strictEqual(pub.photoPublicId, undefined);
    assert.strictEqual(pub.userId, undefined);
    assert.strictEqual(pub._id, undefined);
    assert.strictEqual(pub.__v, undefined);
    assert.strictEqual(pub.links.linkedin, undefined);

    // Only allowed public fields exist
    assert.strictEqual(pub.slug, 'alice-smith');
    assert.strictEqual(pub.displayName, 'Alice Smith');
    assert.strictEqual(pub.photoUrl, 'https://images.example.com/alice.jpg');
    assert.strictEqual(pub.interviewedByOutlineDev, true);
    assert.strictEqual(pub.yearsExperience, 7);
    assert.deepStrictEqual(pub.roles, ['mentor', 'hire']);
    assert.strictEqual(pub.location.name, 'Jamnagar');
    assert.strictEqual(pub.mentor.headline, 'Staff React Engineer');
    assert.strictEqual(pub.hire.headline, 'Senior Full Stack Consultant');
  });
});

describe('4. Matching Fallbacks (Deterministic Order & Fallback Chain)', () => {
  const expertCity = {
    slug: 'city-expert',
    displayName: 'City Expert',
    roles: ['mentor', 'hire'],
    skillIds: ['react'],
    location: { id: 'jamnagar', name: 'Jamnagar', country: 'India' },
    locationIds: ['jamnagar'],
    interviewedByOutlineDev: true,
    mentor: { headline: 'Mentor In City', summary: 'Summary in city' },
    hire: { headline: 'Hire In City', summary: 'Summary in city' },
  };

  const expertCountry = {
    slug: 'country-expert',
    displayName: 'Country Expert',
    roles: ['mentor', 'hire'],
    skillIds: ['react'],
    location: { id: 'bangalore', name: 'Bangalore', country: 'India' },
    locationIds: ['bangalore'],
    interviewedByOutlineDev: false,
    mentor: { headline: 'Mentor In Country', summary: 'Summary in country' },
    hire: { headline: 'Hire In Country', summary: 'Summary in country' },
  };

  const expertAnywhere = {
    slug: 'global-expert',
    displayName: 'Global Expert',
    roles: ['mentor', 'hire'],
    skillIds: ['react'],
    location: { id: 'london', name: 'London', country: 'United Kingdom' },
    locationIds: ['london'],
    interviewedByOutlineDev: false,
    mentor: { headline: 'Mentor Anywhere', summary: 'Summary anywhere' },
    hire: { headline: 'Hire Anywhere', summary: 'Summary anywhere' },
  };

  test('(1) same skill + same city takes first priority among community candidates', () => {
    const candidates = [expertAnywhere, expertCountry, expertCity];
    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 4);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
    assert.strictEqual(results[2].slug, 'country-expert');
    assert.strictEqual(results[3].slug, 'global-expert');
  });

  test('(2) same skill + same country takes second priority when no city match', () => {
    // Search in Delhi (India), expert in Bangalore (India) matches country
    const candidates = [expertAnywhere, expertCountry];
    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'delhi',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 3);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'country-expert');
    assert.strictEqual(results[2].slug, 'global-expert');
  });

  test('(3) multi-location candidate matches if target matches any of their locationIds', () => {
    const multiLocExpert = {
      slug: 'multi-loc-expert',
      displayName: 'Multi Loc Expert',
      roles: ['mentor'],
      skillIds: ['react'],
      locationIds: ['delhi', 'jamnagar'],
      mentor: { headline: 'Multi Loc Mentor', summary: 'Summary' },
    };
    const candidates = [expertAnywhere, multiLocExpert];
    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'multi-loc-expert');
  });

  test('(4) online-only candidate falls into any-location bucket (bucket 3)', () => {
    const onlineExpert = {
      slug: 'online-expert',
      displayName: 'Online Expert',
      roles: ['mentor'],
      skillIds: ['react'],
      locationIds: ['online'],
      mentor: { headline: 'Online Mentor', summary: 'Summary' },
    };
    const candidates = [onlineExpert];
    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 2);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'online-expert');
  });

  test('(5) skips buckets 1 and 2 when no target location is given', () => {
    const candidates = [expertAnywhere, expertCountry, expertCity];
    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: null,
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 4);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
  });

  test('(6) ranking with 0 candidates returns default expert FIRST (1 card total)', () => {
    const results = rankExperts({
      candidates: [],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[0].displayName, 'Ramkumar Khubchandani');
  });

  test('(7) ranking with 1 candidate returns default first + 1 community (2 cards total)', () => {
    const results = rankExperts({
      candidates: [expertCity],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 2);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
  });

  test('(8) ranking with 3 candidates returns default first + 3 community (4 cards total)', () => {
    const results = rankExperts({
      candidates: [expertCity, expertCountry, expertAnywhere],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 4);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
    assert.strictEqual(results[2].slug, 'country-expert');
    assert.strictEqual(results[3].slug, 'global-expert');
  });

  test('(9) ranking with 6 candidates caps at maximum of 4 cards (default first + top 3 community)', () => {
    const candidates = [
      expertCity,
      expertCountry,
      expertAnywhere,
      {
        slug: 'extra-1',
        displayName: 'Extra 1',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['online'],
        mentor: { headline: 'Extra 1', summary: 'Summary' },
      },
      {
        slug: 'extra-2',
        displayName: 'Extra 2',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['online'],
        mentor: { headline: 'Extra 2', summary: 'Summary' },
      },
      {
        slug: 'extra-3',
        displayName: 'Extra 3',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['online'],
        mentor: { headline: 'Extra 3', summary: 'Summary' },
      },
    ];

    const results = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 4);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
  });

  test('(10) filters by role intent: mentor intent excludes hire-only experts', () => {
    const hireOnly = {
      slug: 'hire-only-dev',
      displayName: 'Hire Only Dev',
      roles: ['hire'],
      skillIds: ['react'],
      hire: { headline: 'Hire Only', summary: 'Hire summary' },
    };

    const results = rankExperts({
      candidates: [hireOnly],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.some((r) => r.slug === 'hire-only-dev'), false);
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
  });

  test('(11) fills remaining slots with other approved profiles of same role when <3 match skill', () => {
    const pythonDev1 = {
      slug: 'py-dev-1',
      displayName: 'Py Dev 1',
      roles: ['mentor'],
      skillIds: ['python'],
      interviewedByOutlineDev: true,
      mentor: { headline: 'Python Dev 1', summary: 'Summary' },
    };
    const pythonDev2 = {
      slug: 'py-dev-2',
      displayName: 'Py Dev 2',
      roles: ['mentor'],
      skillIds: ['python'],
      interviewedByOutlineDev: false,
      mentor: { headline: 'Python Dev 2', summary: 'Summary' },
    };
    const pythonDev3 = {
      slug: 'py-dev-3',
      displayName: 'Py Dev 3',
      roles: ['mentor'],
      skillIds: ['python'],
      interviewedByOutlineDev: false,
      mentor: { headline: 'Python Dev 3', summary: 'Summary' },
    };

    const results = rankExperts({
      candidates: [expertCity],
      fallbackCandidates: [pythonDev1, pythonDev2, pythonDev3],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 4);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
    assert.strictEqual(results[2].slug, 'py-dev-1');
    assert.strictEqual(results[3].slug, 'py-dev-2');
  });

  test('(12) dedupes candidates by slug and never duplicates default expert', () => {
    const duplicateCandidate = { ...expertCity };
    const defaultAsCandidate = {
      slug: DEFAULT_EXPERT.slug,
      displayName: DEFAULT_EXPERT.displayName,
      roles: ['mentor'],
      skillIds: ['react'],
      mentor: { headline: 'Default', summary: 'Summary' },
    };

    const results = rankExperts({
      candidates: [expertCity, duplicateCandidate, defaultAsCandidate],
      targetSkillId: 'react',
      targetLocationId: 'jamnagar',
      intent: 'mentor',
    });

    assert.strictEqual(results.length, 2);
    assert.strictEqual(results[0].slug, DEFAULT_EXPERT.slug);
    assert.strictEqual(results[1].slug, 'city-expert');
  });
});

describe('5. Hire Slug to Skill Mapping', () => {
  test('maps known hire page slugs to canonical skill IDs using shared lookup', () => {
    assert.strictEqual(hireSlugToSkillId('full-stack'), 'fullstack');
    assert.strictEqual(hireSlugToSkillId('nodejs'), 'node');
    assert.strictEqual(hireSlugToSkillId('vuejs'), 'vue');
    assert.strictEqual(hireSlugToSkillId('full-stack-developer'), 'fullstack');
    assert.strictEqual(hireSlugToSkillId('nodejs-developer'), 'node');
    assert.strictEqual(hireSlugToSkillId('vuejs-developer'), 'vue');
  });

  test('passes through unmapped skills as-is', () => {
    assert.strictEqual(hireSlugToSkillId('react'), 'react');
    assert.strictEqual(hireSlugToSkillId('typescript'), 'typescript');
    assert.strictEqual(hireSlugToSkillId('react-developer'), 'react');
  });
});

describe('6. Safe JSON-LD Serialization', () => {
  test('escapes < characters to \\u003c to prevent script injection', () => {
    const dangerous = {
      name: 'John <script>alert("xss")</script>',
      bio: '</script><script>alert(1)</script>',
    };
    const serialized = safeJsonLd(dangerous);
    assert.strictEqual(serialized.includes('<'), false);
    assert.strictEqual(serialized.includes('\\u003c'), true);
  });
});

describe('7. Admin Approval Eligibility (validateApprovableApplication)', () => {
  const validApp = () => ({
    status: 'pending',
    displayName: 'Jane Doe',
    photoUrl: 'https://res.cloudinary.com/testcloud/image/upload/v1234/avatar.jpg',
    draft: {
      displayName: 'Jane Doe',
      photoUrl: 'https://res.cloudinary.com/testcloud/image/upload/v1234/avatar.jpg',
      roles: ['mentor'],
      mentor: {
        headline: 'Senior Full Stack Mentor',
        summary: 'Experienced mentor with a decade of expertise building web apps.',
      },
    },
  });

  test('passes for valid pending application with displayName, photoUrl, and role headline+summary', () => {
    assert.strictEqual(validateApprovableApplication(validApp()), null);
  });

  test('fails if application is missing or null', () => {
    assert.strictEqual(validateApprovableApplication(null), 'Application is required.');
  });

  test('fails if status is not "pending" (e.g. draft, approved, rejected)', () => {
    const app = validApp();
    app.status = 'draft';
    assert.strictEqual(validateApprovableApplication(app), 'Only pending applications can be approved.');

    app.status = 'approved';
    assert.strictEqual(validateApprovableApplication(app), 'Only pending applications can be approved.');

    app.status = 'rejected';
    assert.strictEqual(validateApprovableApplication(app), 'Only pending applications can be approved.');
  });

  test('fails if draft is missing', () => {
    const app = validApp();
    delete app.draft;
    assert.strictEqual(validateApprovableApplication(app), 'Application draft is required.');
  });

  test('fails if displayName is missing in draft and application', () => {
    const app = validApp();
    delete app.displayName;
    delete app.draft.displayName;
    assert.strictEqual(validateApprovableApplication(app), 'Application draft requires a displayName.');
  });

  test('fails if photoUrl is missing in draft and application', () => {
    const app = validApp();
    delete app.photoUrl;
    delete app.draft.photoUrl;
    assert.strictEqual(validateApprovableApplication(app), 'Application draft requires a photoUrl.');
  });

  test('fails if draft has neither mentor nor hire role with headline and summary', () => {
    const app = validApp();
    app.draft.mentor.headline = '';
    assert.strictEqual(
      validateApprovableApplication(app),
      'Application draft must have at least one role with a headline and summary.'
    );
  });

  test('passes if hire role has headline and summary instead of mentor', () => {
    const app = {
      status: 'pending',
      draft: {
        displayName: 'Alex Smith',
        photoUrl: 'https://res.cloudinary.com/testcloud/avatar.jpg',
        roles: ['hire'],
        hire: {
          headline: 'Senior Contract Backend Engineer',
          summary: 'Experienced Node.js and distributed systems architect ready to build.',
        },
      },
    };
    assert.strictEqual(validateApprovableApplication(app), null);
  });
});

describe('8. Mentor Application Draft vs Submit Validation (validateApplyRoles & validateApplyPhotoUrl)', () => {
  describe('validateApplyRoles', () => {
    test('when isDraftSave is true: skips required check but validates present values', () => {
      // Skips required check:
      assert.strictEqual(validateApplyRoles(undefined, true), null);
      assert.strictEqual(validateApplyRoles(null, true), null);
      assert.strictEqual(validateApplyRoles([], true), null);

      // Validates when present:
      assert.strictEqual(validateApplyRoles(['mentor'], true), null);
      assert.strictEqual(validateApplyRoles(['hire'], true), null);
      assert.strictEqual(validateApplyRoles(['mentor', 'hire'], true), null);

      // Rejects invalid roles when present:
      assert.strictEqual(validateApplyRoles(['admin'], true), "Roles must be a subset of ['mentor', 'hire'].");
      assert.strictEqual(
        validateApplyRoles(['mentor', 'hire', 'extra'], true),
        "Roles must be a subset of ['mentor', 'hire']."
      );
      assert.strictEqual(validateApplyRoles('not-an-array', true), "Roles must be a subset of ['mentor', 'hire'].");
    });

    test('when isDraftSave is false: enforces non-empty subset of mentor and hire', () => {
      assert.strictEqual(validateApplyRoles(undefined, false), "Roles must be a non-empty subset of ['mentor', 'hire'].");
      assert.strictEqual(validateApplyRoles(null, false), "Roles must be a non-empty subset of ['mentor', 'hire'].");
      assert.strictEqual(validateApplyRoles([], false), "Roles must be a non-empty subset of ['mentor', 'hire'].");
      assert.strictEqual(validateApplyRoles(['admin'], false), "Roles must be a non-empty subset of ['mentor', 'hire'].");

      assert.strictEqual(validateApplyRoles(['mentor'], false), null);
      assert.strictEqual(validateApplyRoles(['hire'], false), null);
      assert.strictEqual(validateApplyRoles(['mentor', 'hire'], false), null);
    });
  });

  describe('validateApplyPhotoUrl', () => {
    const cloudName = 'testcloud';
    const validCloudinaryUrl = 'https://res.cloudinary.com/testcloud/image/upload/v12345/pic.jpg';
    const invalidUrl = 'https://example.com/avatar.jpg';

    test('when isDraftSave is true: skips required check but validates present values', () => {
      // Skips required check:
      assert.strictEqual(validateApplyPhotoUrl('', true, cloudName), null);
      assert.strictEqual(validateApplyPhotoUrl(undefined, true, cloudName), null);
      assert.strictEqual(validateApplyPhotoUrl(null, true, cloudName), null);

      // Validates when present:
      assert.strictEqual(validateApplyPhotoUrl(validCloudinaryUrl, true, cloudName), null);
      assert.strictEqual(
        validateApplyPhotoUrl(invalidUrl, true, cloudName),
        'Photo URL must start with https://res.cloudinary.com/testcloud/'
      );
    });

    test('when isDraftSave is false: enforces required Cloudinary photoUrl', () => {
      assert.strictEqual(
        validateApplyPhotoUrl('', false, cloudName),
        'Photo URL must start with https://res.cloudinary.com/testcloud/'
      );
      assert.strictEqual(
        validateApplyPhotoUrl(undefined, false, cloudName),
        'Photo URL must start with https://res.cloudinary.com/testcloud/'
      );
      assert.strictEqual(
        validateApplyPhotoUrl(invalidUrl, false, cloudName),
        'Photo URL must start with https://res.cloudinary.com/testcloud/'
      );
      assert.strictEqual(validateApplyPhotoUrl(validCloudinaryUrl, false, cloudName), null);
    });
  });
});

describe('9. HTML Escaping for Email Notifications (escapeHtml)', () => {
  test('escapes HTML special characters (&, <, >, ", \')', () => {
    assert.strictEqual(
      escapeHtml('Jane <Doe> & "Associates"\'s Note'),
      'Jane &lt;Doe&gt; &amp; &quot;Associates&quot;&#039;s Note'
    );
  });

  test('returns empty string for falsy values', () => {
    assert.strictEqual(escapeHtml(''), '');
    assert.strictEqual(escapeHtml(null), '');
    assert.strictEqual(escapeHtml(undefined), '');
  });
});

describe('10. Blog Content Sitemap (buildBlogSitemapXml)', () => {
  const mockTutorials = [
    {
      slug: 'react-compiler-guide',
      title: 'React Compiler Guide',
      publishedAt: '2026-01-15T10:00:00.000Z',
      updatedAt: '2026-03-01T12:00:00.000Z',
    },
    {
      slug: 'mastering-signals',
      title: 'Mastering Signals',
      publishedAt: '2025-11-20T08:30:00.000Z',
    },
    {
      slug: 'undated-tutorial',
      title: 'Undated Tutorial',
    },
  ];

  test('generates valid XML sitemap with urlset declaration and /blogs index', () => {
    const xml = buildBlogSitemapXml({ tutorials: mockTutorials });
    assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
    assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
    assert.ok(xml.includes('<loc>https://www.outlinedev.com/blogs</loc>'));
    assert.ok(xml.endsWith('</urlset>'));
  });

  test('includes blog posts with lastmod set to updatedAt || publishedAt (never current date)', () => {
    const xml = buildBlogSitemapXml({ tutorials: mockTutorials });

    // react-compiler-guide has both updatedAt and publishedAt -> updatedAt takes precedence
    assert.ok(xml.includes('<loc>https://www.outlinedev.com/blogs/react-compiler-guide</loc>'));
    assert.ok(xml.includes('<lastmod>2026-03-01T12:00:00.000Z</lastmod>'));

    // mastering-signals has only publishedAt -> uses publishedAt
    assert.ok(xml.includes('<loc>https://www.outlinedev.com/blogs/mastering-signals</loc>'));
    assert.ok(xml.includes('<lastmod>2025-11-20T08:30:00.000Z</lastmod>'));

    // Verify it never uses today's date for posts that don't have it
    const todayYmd = new Date().toISOString().slice(0, 10);
    // Neither mock post date is today
    assert.ok(!xml.includes(`<lastmod>${todayYmd}`));
  });

  test('omits lastmod when neither updatedAt nor publishedAt is present', () => {
    const xml = buildBlogSitemapXml({ tutorials: mockTutorials });
    // Match the block for undated-tutorial
    const undatedBlock = xml.split('<loc>https://www.outlinedev.com/blogs/undated-tutorial</loc>')[1].split('</url>')[0];
    assert.ok(!undatedBlock.includes('<lastmod>'), 'undated tutorial must not have a lastmod element');
  });

  test('includes all required /interview hubs', () => {
    const xml = buildBlogSitemapXml({ tutorials: [] });
    const expectedHubs = [
      'https://www.outlinedev.com/interview',
      'https://www.outlinedev.com/interview/react',
      'https://www.outlinedev.com/interview/angular',
      'https://www.outlinedev.com/interview/javascript',
      'https://www.outlinedev.com/interview/typescript',
      'https://www.outlinedev.com/interview/html-css',
      'https://www.outlinedev.com/interview/zustand',
    ];

    for (const hubUrl of expectedHubs) {
      assert.ok(xml.includes(`<loc>${hubUrl}</loc>`), `Sitemap must contain interview hub ${hubUrl}`);
    }
  });

  test('escapes special characters in URLs', () => {
    const xml = buildBlogSitemapXml({
      tutorials: [{ slug: 'c++-guide&tricks' }],
      interviewHubs: [],
    });
    assert.ok(xml.includes('<loc>https://www.outlinedev.com/blogs/c++-guide&amp;tricks</loc>'));
  });
});

describe('11. Skill Guides Map Lookup (SKILL_GUIDES & getSkillGuide)', () => {
  test('exports SKILL_GUIDES mapping containing skill:suffix entries', () => {
    assert.ok(typeof SKILL_GUIDES === 'object' && SKILL_GUIDES !== null);
    assert.ok(Object.keys(SKILL_GUIDES).length > 0);
  });

  test('returns matching post slug for mapped skill and suffix', () => {
    const reactGuide = getSkillGuide('react', 'interview-prep');
    assert.strictEqual(reactGuide, 'frontend-interview-prep-2026-ai-copilot-era');

    const svelteHelpGuide = getSkillGuide('svelte', 'interview-help');
    assert.strictEqual(svelteHelpGuide, 'svelte-5-interview-questions');

    const angularGuide = getSkillGuide('angular', 'mentors');
    assert.strictEqual(angularGuide, 'zoneless-angular');

    const nextjsGuide = getSkillGuide({ id: 'nextjs' }, 'mentors');
    assert.strictEqual(nextjsGuide, 'nextjs-15-app-router');
  });

  test('returns null for unmapped skill or suffix', () => {
    assert.strictEqual(getSkillGuide('unknown-skill', 'interview-prep'), null);
    assert.strictEqual(getSkillGuide('react', 'non-existent-suffix'), null);
    assert.strictEqual(getSkillGuide(null, 'interview-prep'), null);
    assert.strictEqual(getSkillGuide('react', null), null);
    assert.strictEqual(getSkillGuide('', ''), null);
  });

  test('all mapped slugs in SKILL_GUIDES are valid slugs without spaces or protocols', () => {
    for (const [key, slug] of Object.entries(SKILL_GUIDES)) {
      assert.ok(typeof slug === 'string' && slug.length > 0, `Slug for ${key} should be a non-empty string`);
      assert.ok(!slug.includes(' '), `Slug for ${key} should not contain spaces: ${slug}`);
      assert.ok(!slug.startsWith('http'), `Slug for ${key} should be a relative slug, not a URL: ${slug}`);
    }
  });
});

describe('12. WhatsApp Validation (validateWhatsApp)', () => {
  test('passes for valid international formats with leading plus', () => {
    assert.strictEqual(validateWhatsApp('+919876543210'), null);
    assert.strictEqual(validateWhatsApp('+14155552671'), null);
    assert.strictEqual(validateWhatsApp('+447911123456'), null);
  });

  test('passes for valid numbers with spaces, hyphens and parentheses', () => {
    assert.strictEqual(validateWhatsApp('+91 98765 43210'), null);
    assert.strictEqual(validateWhatsApp('+1 (415) 555-2671'), null);
    assert.strictEqual(validateWhatsApp('9876543210'), null);
  });

  test('when isDraftSave is true: skips required check on empty/falsy', () => {
    assert.strictEqual(validateWhatsApp('', true), null);
    assert.strictEqual(validateWhatsApp(null, true), null);
    assert.strictEqual(validateWhatsApp(undefined, true), null);
  });

  test('when isDraftSave is false: fails on empty/falsy', () => {
    assert.match(validateWhatsApp('', false), /valid WhatsApp number/i);
    assert.match(validateWhatsApp(null, false), /valid WhatsApp number/i);
  });

  test('fails for invalid digit counts (<8 or >15 digits)', () => {
    assert.match(validateWhatsApp('12345'), /8-15 digits/i);
    assert.match(validateWhatsApp('1234567'), /8-15 digits/i);
    assert.match(validateWhatsApp('+1234567890123456'), /8-15 digits/i);
  });

  test('fails for numbers containing letters or invalid characters', () => {
    assert.match(validateWhatsApp('+9198765abcde'), /8-15 digits/i);
    assert.match(validateWhatsApp('whatsapp-me'), /8-15 digits/i);
  });
});

describe('13. Years of Experience Parsing (parseYearsExperience)', () => {
  test('parses valid numeric strings and numbers within range 0-40', () => {
    assert.deepStrictEqual(parseYearsExperience('0'), { valid: true, value: 0, error: null });
    assert.deepStrictEqual(parseYearsExperience('5'), { valid: true, value: 5, error: null });
    assert.deepStrictEqual(parseYearsExperience('40'), { valid: true, value: 40, error: null });
    assert.deepStrictEqual(parseYearsExperience(12), { valid: true, value: 12, error: null });
  });

  test('strips non-digits and limits to 2 digits', () => {
    assert.deepStrictEqual(parseYearsExperience('12 years'), { valid: true, value: 12, error: null });
    assert.deepStrictEqual(parseYearsExperience(' 7 yrs '), { valid: true, value: 7, error: null });
    assert.deepStrictEqual(parseYearsExperience('123'), { valid: true, value: 12, error: null });
  });

  test('when isDraftSave is true: allows empty value and defaults to 0', () => {
    assert.deepStrictEqual(parseYearsExperience('', true), { valid: true, value: 0, error: null });
    assert.deepStrictEqual(parseYearsExperience(null, true), { valid: true, value: 0, error: null });
    assert.deepStrictEqual(parseYearsExperience(undefined, true), { valid: true, value: 0, error: null });
  });

  test('when isDraftSave is false: rejects empty or non-numeric input', () => {
    const resEmpty = parseYearsExperience('', false);
    assert.strictEqual(resEmpty.valid, false);
    assert.match(resEmpty.error, /years of experience/i);

    const resChars = parseYearsExperience('none', false);
    assert.strictEqual(resChars.valid, false);
    assert.match(resChars.error, /years of experience/i);
  });

  test('rejects values exceeding 40 years', () => {
    const res = parseYearsExperience('45', false);
    assert.strictEqual(res.valid, false);
    assert.match(res.error, /between 0 and 40/i);
  });
});

describe('14. Field Mapping of Server Errors (mapServerErrorToField)', () => {
  test('maps role headline and summary paths', () => {
    assert.strictEqual(mapServerErrorToField('mentor.headline'), 'mentor.headline');
    assert.strictEqual(mapServerErrorToField('draft.mentor.headline'), 'mentor.headline');
    assert.strictEqual(mapServerErrorToField('mentor.summary'), 'mentor.summary');
    assert.strictEqual(mapServerErrorToField('hire.headline'), 'hire.headline');
    assert.strictEqual(mapServerErrorToField('draft.hire.headline'), 'hire.headline');
    assert.strictEqual(mapServerErrorToField('hire.summary'), 'hire.summary');
  });

  test('maps core identity, whatsapp, and skill fields', () => {
    assert.strictEqual(mapServerErrorToField('displayName'), 'displayName');
    assert.strictEqual(mapServerErrorToField('name'), 'displayName');
    assert.strictEqual(mapServerErrorToField('whatsapp'), 'whatsapp');
    assert.strictEqual(mapServerErrorToField('photoUrl'), 'photoUrl');
    assert.strictEqual(mapServerErrorToField('skillIds'), 'skillIds');
    assert.strictEqual(mapServerErrorToField('skills'), 'skillIds');
    assert.strictEqual(mapServerErrorToField('locationId'), 'locationId');
    assert.strictEqual(mapServerErrorToField('yearsExperience'), 'yearsExperience');
    assert.strictEqual(mapServerErrorToField('roles'), 'roles');
    assert.strictEqual(mapServerErrorToField('projects'), 'projects');
    assert.strictEqual(mapServerErrorToField('consents'), 'consents');
  });

  test('returns fallback for unknown field strings', () => {
    assert.strictEqual(mapServerErrorToField(null), null);
    assert.strictEqual(mapServerErrorToField('customField'), 'customField');
  });
});

describe('15. Expert Leads Access Isolation (/api/expert/leads)', () => {
  test('simulates server query ensuring expert receives strictly their assigned leads', () => {
    const expertAppAId = '660000000000000000000001';
    const expertAppBId = '660000000000000000000002';

    const leadsDatabase = [
      { _id: 'lead1', name: 'Client A1', email: 'a1@example.com', assignedExpertIds: [expertAppAId] },
      { _id: 'lead2', name: 'Client A2', email: 'a2@example.com', assignedExpertIds: [expertAppAId] },
      { _id: 'lead3', name: 'Client B1', email: 'b1@example.com', assignedExpertIds: [expertAppBId] },
      { _id: 'lead4', name: 'Unassigned', email: 'un@example.com', assignedExpertIds: [] },
    ];

    // Query filter matching /api/expert/leads implementation: { assignedExpertIds: expertAppId }
    function queryExpertLeads(callerAppId) {
      return leadsDatabase.filter((lead) =>
        lead.assignedExpertIds.some((id) => id.toString() === callerAppId.toString())
      );
    }

    const callerALeads = queryExpertLeads(expertAppAId);
    const callerBLeads = queryExpertLeads(expertAppBId);

    // Caller A receives only lead1 and lead2
    assert.strictEqual(callerALeads.length, 2);
    assert.deepStrictEqual(callerALeads.map((l) => l._id), ['lead1', 'lead2']);

    // Caller B receives only lead3
    assert.strictEqual(callerBLeads.length, 1);
    assert.deepStrictEqual(callerBLeads.map((l) => l._id), ['lead3']);

    // Neither caller ever receives the other caller's leads
    assert.ok(!callerALeads.some((l) => l._id === 'lead3'));
    assert.ok(!callerBLeads.some((l) => l._id === 'lead1' || l._id === 'lead2'));
  });
});

describe('16. Mentorship Requests Authorization & Guard (/api/mentorship/requests)', () => {
  // Test handler simulation matching /api/mentorship/requests GET & PATCH implementation
  async function simulateMentorshipRequestsGet(session, adminEmailsEnv) {
    if (!session) {
      return { status: 401, error: 'Unauthorized' };
    }
    const authResult = evaluateAdminAccess(session, adminEmailsEnv);
    if (!authResult.authorized) {
      return { status: 403, error: 'Forbidden' };
    }
    return { status: 200, success: true, requests: [] };
  }

  async function simulateMentorshipRequestsPatch(session, body, adminEmailsEnv) {
    if (!session) {
      return { status: 401, error: 'Unauthorized' };
    }
    const authResult = evaluateAdminAccess(session, adminEmailsEnv);
    if (!authResult.authorized) {
      return { status: 403, error: 'Forbidden' };
    }
    const { id, status } = body || {};
    if (!status || !ALLOWED_REQUEST_STATUSES.includes(status)) {
      return { status: 400, error: 'Invalid status' };
    }
    if (!isValidObjectId(id)) {
      return { status: 400, error: 'Invalid id' };
    }
    return { status: 200, success: true };
  }

  test('non-admin session gets 403 from GET', async () => {
    const nonAdminSession = {
      user: { id: 'user123', email: 'regular@example.com', role: 'user' },
    };
    const res = await simulateMentorshipRequestsGet(nonAdminSession, 'admin@example.com');
    assert.strictEqual(res.status, 403);
    assert.strictEqual(res.error, 'Forbidden');
  });

  test('non-admin session gets 403 from PATCH', async () => {
    const nonAdminSession = {
      user: { id: 'user123', email: 'regular@example.com', role: 'user' },
    };
    const res = await simulateMentorshipRequestsPatch(
      nonAdminSession,
      { id: '507f1f77bcf86cd799439011', status: 'contacted' },
      'admin@example.com'
    );
    assert.strictEqual(res.status, 403);
    assert.strictEqual(res.error, 'Forbidden');
  });

  test('unauthenticated request (no session) gets 401 from GET and PATCH', async () => {
    const getRes = await simulateMentorshipRequestsGet(null);
    assert.strictEqual(getRes.status, 401);

    const patchRes = await simulateMentorshipRequestsPatch(null, { id: '507f1f77bcf86cd799439011', status: 'contacted' });
    assert.strictEqual(patchRes.status, 401);
  });

  test('admin session is allowed on GET', async () => {
    const adminSessionRole = {
      user: { id: 'admin1', email: 'boss@corp.com', role: 'admin' },
    };
    const resRole = await simulateMentorshipRequestsGet(adminSessionRole, '');
    assert.strictEqual(resRole.status, 200);

    const adminSessionEmail = {
      user: { id: 'admin2', email: 'owner@outlinedev.com', role: 'user' },
    };
    const resEmail = await simulateMentorshipRequestsGet(adminSessionEmail, 'owner@outlinedev.com,other@admin.com');
    assert.strictEqual(resEmail.status, 200);
  });

  test('admin session on PATCH validates status and id', async () => {
    const adminSession = {
      user: { id: 'admin1', email: 'boss@corp.com', role: 'admin' },
    };

    // Invalid status
    const resInvalidStatus = await simulateMentorshipRequestsPatch(
      adminSession,
      { id: '507f1f77bcf86cd799439011', status: 'invalid_status' },
      ''
    );
    assert.strictEqual(resInvalidStatus.status, 400);
    assert.strictEqual(resInvalidStatus.error, 'Invalid status');

    // Invalid ObjectId
    const resInvalidId = await simulateMentorshipRequestsPatch(
      adminSession,
      { id: 'not-an-object-id', status: 'contacted' },
      ''
    );
    assert.strictEqual(resInvalidId.status, 400);
    assert.strictEqual(resInvalidId.error, 'Invalid id');

    // Valid ObjectId and all allowed statuses
    for (const validStatus of ALLOWED_REQUEST_STATUSES) {
      const res = await simulateMentorshipRequestsPatch(
        adminSession,
        { id: '507f1f77bcf86cd799439011', status: validStatus },
        ''
      );
      assert.strictEqual(res.status, 200);
    }
  });
});

describe('17. Draft Hydration (Locations & Overlap Zones)', () => {
  function hydrateDraftLocations(draftData = {}, app = {}) {
    const loadedLocationIds = draftData.locationIds?.length
      ? draftData.locationIds
      : [draftData.locationId || app.locationId || 'online'];
    const loadedOverlapZones = Array.isArray(draftData.overlapZones)
      ? draftData.overlapZones
      : Array.isArray(app.overlapZones)
      ? app.overlapZones
      : [];
    return {
      locationIds: loadedLocationIds,
      locationId: loadedLocationIds[0] || 'online',
      overlapZones: loadedOverlapZones,
    };
  }

  test('hydrates 3 locations and 2 overlap zones correctly', () => {
    const draft = {
      locationIds: ['pune', 'bangalore', 'mumbai'],
      locationId: 'pune',
      overlapZones: ['IST', 'EU'],
    };
    const hydrated = hydrateDraftLocations(draft);
    assert.deepStrictEqual(hydrated.locationIds, ['pune', 'bangalore', 'mumbai']);
    assert.strictEqual(hydrated.locationId, 'pune');
    assert.deepStrictEqual(hydrated.overlapZones, ['IST', 'EU']);
  });

  test('falls back to locationId or online if locationIds is missing or empty', () => {
    const draft1 = { locationId: 'delhi' };
    const hydrated1 = hydrateDraftLocations(draft1);
    assert.deepStrictEqual(hydrated1.locationIds, ['delhi']);
    assert.strictEqual(hydrated1.locationId, 'delhi');
    assert.deepStrictEqual(hydrated1.overlapZones, []);

    const draft2 = {};
    const hydrated2 = hydrateDraftLocations(draft2);
    assert.deepStrictEqual(hydrated2.locationIds, ['online']);
    assert.strictEqual(hydrated2.locationId, 'online');
    assert.deepStrictEqual(hydrated2.overlapZones, []);
  });
});


describe('18. Lead Dispatch to Expert (/api/admin/leads/send-to-expert)', () => {
  async function simulateSendLeadEmailToExpert({ expertName, leadId, nodeEnv, providersSucceeded }) {
    if (providersSucceeded) {
      return true;
    }
    if (nodeEnv === 'production') {
      throw new Error('Email delivery failed');
    }
    return { loggedFallback: true, expertName, leadId };
  }

  async function simulateSendToExpertRoute({ lead, experts, nodeEnv, providersSucceeded }) {
    const sentExpertIds = [];
    for (const expert of experts) {
      try {
        await simulateSendLeadEmailToExpert({
          expertName: expert.displayName,
          leadId: lead._id,
          nodeEnv,
          providersSucceeded,
        });
        sentExpertIds.push(expert._id);
      } catch (err) {
        // Dispatch error caught per expert
      }
    }

    if (sentExpertIds.length === 0) {
      return {
        status: 500,
        body: { error: 'Failed to dispatch email to any selected expert. Lead status not updated.' },
        lead,
      };
    }

    lead.assignedExpertIds = sentExpertIds;
    lead.sentAt = new Date();
    lead.status = 'sent';
    return {
      status: 200,
      body: { success: true, sentCount: sentExpertIds.length },
      lead,
    };
  }

  test('production + no providers rejects and does not mark the lead as sent', async () => {
    const lead = {
      _id: 'lead_test_001',
      status: 'pending',
      sentAt: null,
      assignedExpertIds: [],
    };
    const experts = [{ _id: 'expert_abc', displayName: 'Aarav Sharma' }];

    const res = await simulateSendToExpertRoute({
      lead,
      experts,
      nodeEnv: 'production',
      providersSucceeded: false,
    });

    assert.strictEqual(res.status, 500);
    assert.strictEqual(
      res.body.error,
      'Failed to dispatch email to any selected expert. Lead status not updated.'
    );
    assert.strictEqual(lead.status, 'pending');
    assert.strictEqual(lead.sentAt, null);
    assert.deepStrictEqual(lead.assignedExpertIds, []);
  });

  test('non-production (development/test) uses console fallback and marks lead as sent', async () => {
    const lead = {
      _id: 'lead_test_002',
      status: 'pending',
      sentAt: null,
      assignedExpertIds: [],
    };
    const experts = [{ _id: 'expert_xyz', displayName: 'Priya Patel' }];

    const res = await simulateSendToExpertRoute({
      lead,
      experts,
      nodeEnv: 'development',
      providersSucceeded: false,
    });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(lead.status, 'sent');
    assert.ok(lead.sentAt instanceof Date);
    assert.deepStrictEqual(lead.assignedExpertIds, ['expert_xyz']);
  });
});

describe('19. Safe Callback URL Validation (safeCallbackUrl)', () => {
  test('allows safe relative local paths: /dashboard, /expert-dashboard, and /dashboard?x=1', () => {
    assert.strictEqual(safeCallbackUrl('/dashboard'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/expert-dashboard'), '/expert-dashboard');
    assert.strictEqual(safeCallbackUrl('/dashboard?x=1'), '/dashboard?x=1');
  });

  test('rejects external URLs, protocol-relative URLs, backslashes, control chars, whitespace, and empty strings', () => {
    assert.strictEqual(safeCallbackUrl('https://evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('//evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/\\evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/a\\b'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/\t/evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/\n/evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl('/ /evil.com'), '/dashboard');
    assert.strictEqual(safeCallbackUrl(''), '/dashboard');
  });

  test('handles percent-encoded path without protocol-relative prefix', () => {
    const res = safeCallbackUrl('/%2F/evil');
    assert.ok(res === '/%2F/evil' || res === '/dashboard');
    assert.ok(!res.startsWith('//'));
  });

  test('respects custom fallback when rejected', () => {
    assert.strictEqual(safeCallbackUrl('https://evil.com', '/fallback'), '/fallback');
    assert.strictEqual(safeCallbackUrl(null, '/fallback'), '/fallback');
    assert.strictEqual(safeCallbackUrl(undefined, '/fallback'), '/fallback');
  });
});

describe('20. Admin Status Check (/api/admin/mentors/is-admin)', () => {
  async function simulateIsAdminGet(session, adminEmailsEnv) {
    if (!session) {
      return { status: 401, error: 'Unauthorized' };
    }
    const authResult = evaluateAdminAccess(session, adminEmailsEnv);
    if (!authResult.authorized) {
      return { status: 403, error: 'Forbidden' };
    }
    return { status: 200, admin: true };
  }

  test('unauthenticated (no session) returns 401', async () => {
    const res = await simulateIsAdminGet(null, 'admin@example.com');
    assert.strictEqual(res.status, 401);
  });

  test('authenticated non-admin returns 403', async () => {
    const nonAdminSession = {
      user: { id: 'user123', email: 'regular@example.com', role: 'user' },
    };
    const res = await simulateIsAdminGet(nonAdminSession, 'admin@example.com');
    assert.strictEqual(res.status, 403);
  });

  test('admin session returns 200 with admin: true', async () => {
    const adminSession = {
      user: { id: 'admin123', email: 'admin@example.com', role: 'admin' },
    };
    const res = await simulateIsAdminGet(adminSession, 'admin@example.com');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.admin, true);
  });
});


describe('21. Expert Profile & Directory Path Revalidation (mocked next/cache)', () => {
  let pathCalls = [];
  let tagCalls = [];

  before(() => {
    const loaderCode = `
      export async function resolve(specifier, context, nextResolve) {
        if (specifier === 'next/cache') {
          return { shortCircuit: true, url: 'mock-next-cache://experts-test' };
        }
        return nextResolve(specifier, context);
      }
      export async function load(url, context, nextLoad) {
        if (url === 'mock-next-cache://experts-test') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              export function revalidatePath(path, type) {
                globalThis.__mockNextCache?.revalidatePath?.(path, type);
              }
              export function revalidateTag(tag) {
                globalThis.__mockNextCache?.revalidateTag?.(tag);
              }
            \`
          };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
  });

  beforeEach(() => {
    pathCalls = [];
    tagCalls = [];
    globalThis.__mockNextCache = {
      revalidatePath: (path, type) => pathCalls.push({ path, type }),
      revalidateTag: (tag) => tagCalls.push(tag),
    };
  });

  after(() => {
    delete globalThis.__mockNextCache;
  });

  test('revalidateExpertProfilePath revalidates /experts/<slug> and skips empty slugs', async () => {
    await revalidateExpertProfilePath('ramkumar');
    assert.deepStrictEqual(pathCalls, [{ path: '/experts/ramkumar', type: undefined }]);

    pathCalls = [];
    await revalidateExpertProfilePath('');
    await revalidateExpertProfilePath('   ');
    await revalidateExpertProfilePath(null);
    await revalidateExpertProfilePath(undefined);
    assert.deepStrictEqual(pathCalls, []);
  });

  test('revalidateExpertDirectoryPaths revalidates /find-mentor, /hire, /mentors, and /sitemap.xml only', async () => {
    await revalidateExpertDirectoryPaths();
    const paths = pathCalls.map((c) => c.path);
    assert.deepStrictEqual(paths, ['/find-mentor', '/hire', '/mentors', '/sitemap.xml']);
    assert.ok(!paths.includes('/mentors/[slug]'));
    assert.ok(!paths.includes('/hire/[slug]'));
  });

  test('draft save by pending or draft user triggers NO revalidatePath and NO revalidateTag', async () => {
    async function simulateApplySave({ previousStatus, nextStatus, slug, skillIds }) {
      if (shouldRevalidateOnProfileSave(previousStatus, nextStatus)) {
        await revalidateExpertSkillTags(skillIds);
        await revalidateExpertProfilePath(slug);
        await revalidateExpertDirectoryPaths();
      }
    }

    // Plain draft save by a pending user -> no revalidation
    await simulateApplySave({
      previousStatus: 'pending',
      nextStatus: 'draft',
      slug: 'pending-user',
      skillIds: ['react', 'node'],
    });
    assert.deepStrictEqual(pathCalls, []);
    assert.deepStrictEqual(tagCalls, []);

    // Plain draft save by a draft user -> no revalidation
    await simulateApplySave({
      previousStatus: 'draft',
      nextStatus: 'draft',
      slug: '',
      skillIds: ['react'],
    });
    assert.deepStrictEqual(pathCalls, []);
    assert.deepStrictEqual(tagCalls, []);

    // Resubmit by a pending user -> no revalidation
    await simulateApplySave({
      previousStatus: 'pending',
      nextStatus: 'pending',
      slug: '',
      skillIds: ['react'],
    });
    assert.deepStrictEqual(pathCalls, []);
    assert.deepStrictEqual(tagCalls, []);

    // Save/edit by an already-approved user -> revalidates
    await simulateApplySave({
      previousStatus: 'approved',
      nextStatus: 'pending',
      slug: 'ramkumar',
      skillIds: ['react'],
    });
    assert.ok(pathCalls.some((c) => c.path === '/experts/ramkumar'));
    assert.deepStrictEqual(tagCalls, ['experts:skill:react']);
  });

  test('approve, hide, and delete actions invoke revalidatePath with /experts/<slug> and directory paths', async () => {
    async function simulateUpdateStatusAction({ application, action, findByIdAndDelete }) {
      const previousSlug = application.slug || '';

      if (action === 'approve') {
        application.status = 'approved';
        application.published = application.draft;
        await revalidateExpertSkillTags(application.published?.skillIds || []);
        await revalidateExpertProfilePath(application.slug);
        if (previousSlug && previousSlug !== application.slug) {
          await revalidateExpertProfilePath(previousSlug);
        }
        await revalidateExpertDirectoryPaths();
        return;
      }

      if (action === 'hide') {
        application.status = 'hidden';
        const skillIds = [...(application.published?.skillIds || []), ...(application.draft?.skillIds || [])];
        await revalidateExpertSkillTags(skillIds);
        await revalidateExpertProfilePath(application.slug);
        await revalidateExpertDirectoryPaths();
        return;
      }

      if (action === 'delete') {
        const slugToRevalidate = previousSlug || application.slug || '';
        const skillIds = [...(application.published?.skillIds || []), ...(application.draft?.skillIds || [])];
        await findByIdAndDelete(application._id);
        await revalidateExpertSkillTags(skillIds);
        await revalidateExpertProfilePath(slugToRevalidate);
        await revalidateExpertDirectoryPaths();
      }
    }

    // 1. approve
    const approveDoc = {
      _id: 'app1',
      slug: 'arjun-sharma',
      draft: { skillIds: ['react', 'node'] },
      published: null,
    };
    await simulateUpdateStatusAction({ application: approveDoc, action: 'approve' });
    assert.ok(pathCalls.some((c) => c.path === '/experts/arjun-sharma'));
    assert.ok(pathCalls.some((c) => c.path === '/find-mentor'));
    assert.ok(pathCalls.some((c) => c.path === '/hire'));
    assert.deepStrictEqual(tagCalls, ['experts:skill:react', 'experts:skill:node']);

    // 2. hide
    pathCalls = [];
    tagCalls = [];
    await simulateUpdateStatusAction({ application: approveDoc, action: 'hide' });
    assert.ok(pathCalls.some((c) => c.path === '/experts/arjun-sharma'));
    assert.ok(pathCalls.some((c) => c.path === '/find-mentor'));
    assert.ok(pathCalls.some((c) => c.path === '/hire'));

    // 3. delete (reads slug BEFORE findByIdAndDelete clears/removes the record)
    pathCalls = [];
    tagCalls = [];
    let deletedRecord = false;
    await simulateUpdateStatusAction({
      application: approveDoc,
      action: 'delete',
      findByIdAndDelete: async () => {
        deletedRecord = true;
      },
    });
    assert.strictEqual(deletedRecord, true);
    assert.ok(pathCalls.some((c) => c.path === '/experts/arjun-sharma'));
    assert.ok(pathCalls.some((c) => c.path === '/find-mentor'));
    assert.ok(pathCalls.some((c) => c.path === '/hire'));
  });
});


describe('22. Blog Sitemap Route (/blog-sitemap.xml)', () => {
  let routeMod;

  before(async () => {
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      export async function resolve(specifier, context, nextResolve) {
        if (context.parentURL && context.parentURL.includes('/app/')) {
          if (specifier === '../mongodb' || specifier.endsWith('/app/lib/mongodb')) {
            return { shortCircuit: true, url: 'mock-blog-db://connectDB' };
          }
          if (specifier === '../../models/Tutorial' || specifier.endsWith('/app/models/Tutorial')) {
            return { shortCircuit: true, url: 'mock-blog-model://Tutorial' };
          }
          if (specifier.startsWith('.') && !specifier.endsWith('.js') && !specifier.endsWith('.json')) {
            const parentFile = fileURLToPath(context.parentURL);
            const candidate = path.resolve(path.dirname(parentFile), specifier + '.js');
            if (fs.existsSync(candidate)) {
              return { shortCircuit: true, url: pathToFileURL(candidate).href };
            }
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-blog-db://connectDB') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default async function connectDB() { return null; }',
          };
        }
        if (url === 'mock-blog-model://Tutorial') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default { find() { return { sort: async () => [] }; } };',
          };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    routeMod = await import('../app/blog-sitemap.xml/route.js');
  });

  test('includes required blog post slugs in /blog-sitemap.xml output', async () => {
    const res = await routeMod.GET();
    assert.strictEqual(res.status, 200);
    const xml = await res.text();

    for (const slug of [
      'webpack-interview-questions',
      'vite-interview-questions',
      'svelte-5-best-practices',
      'nodejs-typescript-mongodb-rest-api-tutorial',
      'javascript-interview-questions',
      'javascript-interview-questions-fundamentals',
      'javascript-interview-questions-intermediate',
      'javascript-interview-questions-advanced',
      'playwright-interview-questions',
      'playwright-interview-questions-fundamentals',
      'playwright-interview-questions-intermediate',
      'playwright-interview-questions-advanced',
      'react-interview-questions-fundamentals',
    ]) {
      assert.ok(
        xml.includes(`<loc>https://www.outlinedev.com/blogs/${slug}</loc>`),
        `Expected /blog-sitemap.xml to contain /blogs/${slug}`
      );
    }
  });

  test('javascript-interview-questions Hub and Parts 1-3 satisfy structure, schema, 20 Most-Asked total, and indexable links', async () => {
    const { javascriptInterviewQuestions: hub } = await import(
      '../app/lib/tutorials/javascript-interview-questions.js'
    );
    const { javascriptInterviewQuestionsFundamentals: part1 } = await import(
      '../app/lib/tutorials/javascript-interview-questions-fundamentals.js'
    );
    const { javascriptInterviewQuestionsIntermediate: part2 } = await import(
      '../app/lib/tutorials/javascript-interview-questions-intermediate.js'
    );
    const { javascriptInterviewQuestionsAdvanced: part3 } = await import(
      '../app/lib/tutorials/javascript-interview-questions-advanced.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    const partSpecs = [
      { post: part1, start: 1, end: 30, mostAsked: 10 },
      { post: part2, start: 31, end: 65, mostAsked: 6 },
      { post: part3, start: 66, end: 100, mostAsked: 4 },
    ];

    let totalMostAsked = 0;

    for (const post of [hub, part1, part2, part3]) {
      assert.ok(post.title.length <= 60, `Title too long for ${post.slug}: ${post.title.length}`);
      assert.ok(post.description.length <= 155, `Description too long for ${post.slug}: ${post.description.length}`);
      assert.ok(post.content.includes('Last updated: '), `Missing Last updated label in ${post.slug}`);

      const schemaTypes = post.schema['@graph'].map((node) => node['@type']).sort();
      assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
      const schemaJson = JSON.stringify(post.schema);
      assert.ok(!schemaJson.includes('FAQPage'));
      assert.ok(!schemaJson.includes('AggregateRating'));
      assert.ok(!schemaJson.includes('telephone'));
      assert.strictEqual((post.content.match(/<h1\b/gi) || []).length, 1);

      const mentorLinks = [...post.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
      assert.ok(mentorLinks.length >= 2 && mentorLinks.length <= 3, `Expected 2-3 mentor links in ${post.slug}`);
      for (const mentorSlug of mentorLinks) {
        const parsed = parseSeoSlug(mentorSlug);
        assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
        assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
        assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
      }
    }

    for (const { post, start, end, mostAsked } of partSpecs) {
      const count = (post.content.match(/>Most asked</gi) || []).length;
      assert.strictEqual(count, mostAsked, `Unexpected Most asked count in ${post.slug}`);
      totalMostAsked += count;

      for (let i = start; i <= end; i += 1) {
        const id = `q-js-${String(i).padStart(3, '0')}`;
        assert.ok(post.content.includes(`id="${id}"`), `Missing anchor ${id}`);
      }
      assert.ok(post.content.includes('href="/blogs/javascript-interview-questions"'), `Missing Hub link in ${post.slug}`);
    }

    assert.strictEqual(totalMostAsked, 20, 'Expected exactly 20 Most asked questions across Parts 1-3');

    // Verify full chain & hub resolution
    assert.ok(part1.content.includes('href="/blogs/javascript-interview-questions-intermediate"'));
    assert.ok(part2.content.includes('href="/blogs/javascript-interview-questions-fundamentals"'));
    assert.ok(part2.content.includes('href="/blogs/javascript-interview-questions-advanced"'));
    assert.ok(part3.content.includes('href="/blogs/javascript-interview-questions-intermediate"'));

    const partBySlug = new Map([
      [part1.slug, part1],
      [part2.slug, part2],
      [part3.slug, part3],
    ]);
    for (const specSlug of partBySlug.keys()) {
      assert.ok(hub.content.includes(`href="/blogs/${specSlug}`), `Hub missing link to ${specSlug}`);
    }

    const top20Links = [...hub.content.matchAll(/href="\/blogs\/(javascript-interview-questions-[^"#]+)#(q-js-\d{3})"/g)];
    assert.strictEqual(top20Links.length, 20, 'Hub Top-20 section should link to 20 exact anchors');
    for (const [, targetSlug, anchorId] of top20Links) {
      const targetPost = partBySlug.get(targetSlug);
      assert.ok(targetPost, `Unknown target part in hub link: ${targetSlug}`);
      assert.ok(targetPost.content.includes(`id="${anchorId}"`), `Hub anchor #${anchorId} missing in ${targetSlug}`);
    }
  });

  test('playwright-interview-questions-fundamentals satisfies structure, schema, 9 Most-Asked badges, and indexable links', async () => {
    const { playwrightInterviewQuestionsPart1: pw1 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-part-1.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    assert.strictEqual(pw1.slug, 'playwright-interview-questions-fundamentals');
    assert.ok(pw1.title.length <= 60, `Title too long: ${pw1.title.length}`);
    assert.ok(pw1.description.length <= 155, `Description too long: ${pw1.description.length}`);
    assert.ok(pw1.content.includes('Last updated: '), 'Missing Last updated label');

    const schemaTypes = pw1.schema['@graph'].map((node) => node['@type']).sort();
    assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
    const schemaJson = JSON.stringify(pw1.schema);
    assert.ok(!schemaJson.includes('FAQPage'));
    assert.ok(!schemaJson.includes('AggregateRating'));
    assert.ok(!schemaJson.includes('telephone'));
    assert.strictEqual((pw1.content.match(/<h1\b/gi) || []).length, 1);

    const mostAskedCount = (pw1.content.match(/>Most asked</gi) || []).length;
    assert.strictEqual(mostAskedCount, 9, `Expected 9 Most asked badges in PW Part 1, got ${mostAskedCount}`);

    for (let i = 1; i <= 30; i += 1) {
      const id = `q-pw-${String(i).padStart(3, '0')}`;
      assert.ok(pw1.content.includes(`id="${id}"`), `Missing anchor ${id}`);
    }

    const mentorLinks = [...pw1.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
    assert.ok(mentorLinks.length >= 2 && mentorLinks.length <= 3, `Expected 2-3 mentor links, got ${mentorLinks.length}`);
    for (const mentorSlug of mentorLinks) {
      const parsed = parseSeoSlug(mentorSlug);
      assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
      assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
      assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
    }

    assert.ok(pw1.content.includes('href="/training/playwright-typescript-training"'));
    assert.ok(pw1.content.includes('href="/training/playwright-java-training"'));
    assert.ok(pw1.content.includes('href="/blogs/javascript-interview-questions"'));
    assert.ok(!/emtec/i.test(pw1.content), 'Content must not mention Emtec');
    assert.ok(!/\$[0-9]|₹[0-9]|\bfee\b|\bfees\b|\bprice\b/i.test(pw1.content.replace(/\$\{/g, '')), 'Content must not mention fees or prices');
  });

  test('playwright-interview-questions-intermediate satisfies structure, schema, 7 Most-Asked badges, and indexable links', async () => {
    const { playwrightInterviewQuestionsPart2: pw2 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-part-2.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    assert.strictEqual(pw2.slug, 'playwright-interview-questions-intermediate');
    assert.ok(pw2.title.length <= 60, `Title too long: ${pw2.title.length}`);
    assert.ok(pw2.description.length <= 155, `Description too long: ${pw2.description.length}`);
    assert.ok(pw2.content.includes('Last updated: '), 'Missing Last updated label');

    const schemaTypes = pw2.schema['@graph'].map((node) => node['@type']).sort();
    assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
    const schemaJson = JSON.stringify(pw2.schema);
    assert.ok(!schemaJson.includes('FAQPage'));
    assert.ok(!schemaJson.includes('AggregateRating'));
    assert.ok(!schemaJson.includes('telephone'));
    assert.strictEqual((pw2.content.match(/<h1\b/gi) || []).length, 1);

    const mostAskedCount = (pw2.content.match(/>Most asked</gi) || []).length;
    assert.strictEqual(mostAskedCount, 7, `Expected 7 Most asked badges in PW Part 2, got ${mostAskedCount}`);

    for (let i = 31; i <= 60; i += 1) {
      const id = `q-pw-${String(i).padStart(3, '0')}`;
      assert.ok(pw2.content.includes(`id="${id}"`), `Missing anchor ${id}`);
    }

    assert.ok(pw2.content.includes('href="/blogs/playwright-interview-questions-fundamentals"'));
    assert.ok(pw2.content.includes('href="/blogs/playwright-interview-questions-advanced"'), 'Part 2 must link Next to Part 3');

    const mentorLinks = [...pw2.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
    assert.ok(mentorLinks.length >= 2 && mentorLinks.length <= 3, `Expected 2-3 mentor links, got ${mentorLinks.length}`);
    for (const mentorSlug of mentorLinks) {
      const parsed = parseSeoSlug(mentorSlug);
      assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
      assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
      assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
    }

    assert.ok(pw2.content.includes('href="/training/playwright-typescript-training"'));
    assert.ok(pw2.content.includes('href="/training/playwright-java-training"'));
    assert.ok(pw2.content.includes('href="/blogs/javascript-interview-questions"'));
    assert.ok(!/emtec/i.test(pw2.content), 'Content must not mention Emtec');
    assert.ok(!/\$[0-9]|₹[0-9]|\bfee\b|\bfees\b|\bprice\b/i.test(pw2.content.replace(/\$\{/g, '')), 'Content must not mention fees or prices');
  });

  test('playwright-interview-questions-advanced satisfies structure, schema, 4 Most-Asked badges, and indexable links', async () => {
    const { playwrightInterviewQuestionsAdvanced: pw3 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-advanced.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    assert.strictEqual(pw3.slug, 'playwright-interview-questions-advanced');
    assert.ok(pw3.title.length <= 60, `Title too long: ${pw3.title.length}`);
    assert.ok(pw3.description.length <= 155, `Description too long: ${pw3.description.length}`);
    assert.ok(pw3.content.includes('Last updated: '), 'Missing Last updated label');

    const schemaTypes = pw3.schema['@graph'].map((node) => node['@type']).sort();
    assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
    const schemaJson = JSON.stringify(pw3.schema);
    assert.ok(!schemaJson.includes('FAQPage'));
    assert.ok(!schemaJson.includes('AggregateRating'));
    assert.ok(!schemaJson.includes('telephone'));
    assert.strictEqual((pw3.content.match(/<h1\b/gi) || []).length, 1);

    const mostAskedCount = (pw3.content.match(/>Most asked</gi) || []).length;
    assert.strictEqual(mostAskedCount, 4, `Expected 4 Most asked badges in PW Part 3, got ${mostAskedCount}`);

    for (let i = 61; i <= 90; i += 1) {
      const id = `q-pw-${String(i).padStart(3, '0')}`;
      assert.ok(pw3.content.includes(`id="${id}"`), `Missing anchor ${id}`);
    }

    assert.ok(pw3.content.includes('href="/blogs/playwright-interview-questions-intermediate"'));
    assert.ok(pw3.content.includes('href="/blogs/playwright-interview-questions-fundamentals"'));

    const mentorLinks = [...pw3.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
    assert.ok(mentorLinks.length >= 2 && mentorLinks.length <= 3, `Expected 2-3 mentor links, got ${mentorLinks.length}`);
    for (const mentorSlug of mentorLinks) {
      const parsed = parseSeoSlug(mentorSlug);
      assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
      assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
      assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
    }

    assert.ok(pw3.content.includes('href="/training/playwright-typescript-training"'));
    assert.ok(pw3.content.includes('href="/training/playwright-java-training"'));
    assert.ok(pw3.content.includes('href="/blogs/javascript-interview-questions"'));
    assert.ok(!/emtec/i.test(pw3.content), 'Content must not mention Emtec');
    assert.ok(!/\$[0-9]|₹[0-9]|\bfee\b|\bfees\b|\bprice\b/i.test(pw3.content.replace(/\$\{/g, '')), 'Content must not mention fees or prices');
  });

  test('playwright-interview-questions Hub and Parts 1-3 satisfy structure, schema, 20 Most-Asked, 90 anchors, and series links', async () => {
    const { playwrightInterviewQuestions: pwHub } = await import(
      '../app/lib/tutorials/playwright-interview-questions.js'
    );
    const { playwrightInterviewQuestionsPart1: pw1 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-part-1.js'
    );
    const { playwrightInterviewQuestionsPart2: pw2 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-part-2.js'
    );
    const { playwrightInterviewQuestionsAdvanced: pw3 } = await import(
      '../app/lib/tutorials/playwright-interview-questions-advanced.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    assert.strictEqual(pwHub.slug, 'playwright-interview-questions');
    assert.ok(pwHub.title.length <= 60, `Title too long: ${pwHub.title.length}`);
    assert.ok(pwHub.description.length <= 155, `Description too long: ${pwHub.description.length}`);
    assert.ok(pwHub.content.includes('Last updated: '), 'Missing Last updated label on PW Hub');

    const schemaTypes = pwHub.schema['@graph'].map((node) => node['@type']).sort();
    assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
    const schemaJson = JSON.stringify(pwHub.schema);
    assert.ok(!schemaJson.includes('FAQPage'));
    assert.ok(!schemaJson.includes('AggregateRating'));
    assert.ok(!schemaJson.includes('telephone'));
    assert.strictEqual((pwHub.content.match(/<h1\b/gi) || []).length, 1);

    const mentorLinks = [...pwHub.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
    assert.ok(mentorLinks.length >= 2 && mentorLinks.length <= 3, `Expected 2-3 mentor links in PW Hub, got ${mentorLinks.length}`);
    for (const mentorSlug of mentorLinks) {
      const parsed = parseSeoSlug(mentorSlug);
      assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
      assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
      assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
    }

    assert.ok(pwHub.content.includes('href="/training/playwright-typescript-training"'));
    assert.ok(pwHub.content.includes('href="/training/playwright-java-training"'));
    assert.ok(pwHub.content.includes('href="/blogs/javascript-interview-questions"'));
    assert.ok(!/emtec/i.test(pwHub.content), 'PW Hub must not mention Emtec');
    assert.ok(!/\$[0-9]|₹[0-9]|\bfee\b|\bfees\b|\bprice\b/i.test(pwHub.content.replace(/\$\{/g, '')), 'PW Hub must not mention fees or prices');

    // Chain and Hub back-links
    assert.ok(pw1.content.includes('href="/blogs/playwright-interview-questions"'));
    assert.ok(pw1.content.includes('href="/blogs/playwright-interview-questions-intermediate"'));
    assert.ok(pw2.content.includes('href="/blogs/playwright-interview-questions"'));
    assert.ok(pw2.content.includes('href="/blogs/playwright-interview-questions-advanced"'));
    assert.ok(pw3.content.includes('href="/blogs/playwright-interview-questions"'));

    const partBySlug = new Map([
      [pw1.slug, pw1],
      [pw2.slug, pw2],
      [pw3.slug, pw3],
    ]);
    for (const specSlug of partBySlug.keys()) {
      assert.ok(pwHub.content.includes(`href="/blogs/${specSlug}`), `PW Hub missing link to ${specSlug}`);
    }

    // Verify Top-20 Most Asked section resolves 20 exact Most-Asked anchors across Parts 1-3
    const top20SectionMatch = pwHub.content.match(/id="top-20-most-asked"[\s\S]*?id="all-90-questions-index"/);
    assert.ok(top20SectionMatch, 'PW Hub missing top-20-most-asked section');
    const top20Links = [...top20SectionMatch[0].matchAll(/href="\/blogs\/(playwright-interview-questions-[^"#]+)#(q-pw-\d{3})"/g)];
    assert.strictEqual(top20Links.length, 20, `PW Hub Top-20 should link 20 exact anchors, got ${top20Links.length}`);
    for (const [, targetSlug, anchorId] of top20Links) {
      const targetPost = partBySlug.get(targetSlug);
      assert.ok(targetPost, `Unknown target part in PW Hub Top-20: ${targetSlug}`);
      assert.ok(targetPost.content.includes(`id="${anchorId}"`), `Anchor #${anchorId} missing in ${targetSlug}`);
    }

    // Verify Complete 90-Question Directory contains all q-pw-001..q-pw-090 links pointing to valid part anchors
    const dirSectionMatch = pwHub.content.match(/id="all-90-questions-index"[\s\S]*?id="related-deep-dives"/);
    assert.ok(dirSectionMatch, 'PW Hub missing all-90-questions-index section');
    const dirLinks = [...dirSectionMatch[0].matchAll(/href="\/blogs\/(playwright-interview-questions-[^"#]+)#(q-pw-\d{3})"/g)];
    assert.strictEqual(dirLinks.length, 90, `PW Hub directory should link all 90 questions, got ${dirLinks.length}`);
    const seenIds = new Set();
    for (const [, targetSlug, anchorId] of dirLinks) {
      const targetPost = partBySlug.get(targetSlug);
      assert.ok(targetPost, `Unknown target part in PW Hub directory: ${targetSlug}`);
      assert.ok(targetPost.content.includes(`id="${anchorId}"`), `Directory anchor #${anchorId} missing in ${targetSlug}`);
      seenIds.add(anchorId);
    }
    assert.strictEqual(seenIds.size, 90, 'Expected 90 unique question anchors in PW Hub directory');
  });

  test('react-interview-questions-fundamentals satisfies structure, schema, 9 Most-Asked badges, and indexable links', async () => {
    const { reactInterviewQuestionsFundamentals: re1 } = await import(
      '../app/lib/tutorials/react-interview-questions-fundamentals.js'
    );
    const { parseSeoSlug } = await import('../app/lib/seo-data.js');
    const { getSkillContent, getLocationContent } = await import('../app/lib/seo-content.js');

    assert.strictEqual(re1.slug, 'react-interview-questions-fundamentals');
    assert.ok(re1.title.length <= 60, `Title too long: ${re1.title.length}`);
    assert.ok(re1.description.length <= 155, `Description too long: ${re1.description.length}`);
    assert.ok(re1.content.includes('Last updated: '), 'Missing Last updated label on React Part 1');

    const schemaTypes = re1.schema['@graph'].map((node) => node['@type']).sort();
    assert.deepStrictEqual(schemaTypes, ['Article', 'BreadcrumbList']);
    assert.ok(!JSON.stringify(re1.schema).includes('FAQPage'), 'Part 1 must not emit FAQPage schema');
    assert.ok(!JSON.stringify(re1.schema).includes('AggregateRating'), 'Must not include AggregateRating');
    assert.ok(!JSON.stringify(re1.schema).includes('telephone'), 'Must not include telephone');

    const h1Count = (re1.content.match(/<h1[\s>]/g) || []).length;
    assert.strictEqual(h1Count, 1, `Expected 1 <h1>, got ${h1Count}`);

    for (let i = 1; i <= 30; i += 1) {
      const id = `q-re-${String(i).padStart(3, '0')}`;
      assert.ok(re1.content.includes(`id="${id}"`), `Missing anchor ${id}`);
    }

    const mostAskedCount = (re1.content.match(/>Most asked</g) || []).length;
    assert.strictEqual(mostAskedCount, 9, `Expected 9 Most asked badges in React Part 1, got ${mostAskedCount}`);

    assert.ok(!re1.content.includes('href="/blogs/react-interview-questions"'), 'Must not link to unpublished React hub yet');
    assert.ok(re1.content.includes('href="/blogs/javascript-interview-questions"'));
    assert.ok(re1.content.includes('href="/interview/react"'));
    assert.ok(re1.content.includes('href="/training/react-training"'));
    assert.ok(re1.content.includes('href="/training/full-stack-mern-training"'));
    assert.ok(re1.content.includes('href="/blogs/mastering-useeffect"'));
    assert.ok(re1.content.includes('href="/blogs/beyond-useeffect"'));
    assert.ok(re1.content.includes('href="/blogs/react-performance"'));
    assert.ok(re1.content.includes('href="/blogs/mastering-use-hook"'));

    const mentorLinks = [...re1.content.matchAll(/href="\/mentors\/([^"]+)"/g)].map((m) => m[1]);
    assert.ok(mentorLinks.length >= 2, `Expected at least 2 indexable React mentor links, got ${mentorLinks.length}`);
    for (const mentorSlug of mentorLinks) {
      const parsed = parseSeoSlug(mentorSlug);
      assert.ok(parsed, `Expected valid mentor slug: ${mentorSlug}`);
      assert.strictEqual(getSkillContent(parsed.skill.id).isFallback, false);
      assert.strictEqual(getLocationContent(parsed.location.id, parsed.location.name).isFallback, false);
    }

    assert.ok(!/emtec/i.test(re1.content), 'Content must not mention Emtec');
    assert.ok(!/\$[0-9]|₹[0-9]|\bfee\b|\bfees\b|\bprice\b/i.test(re1.content.replace(/\$\{/g, '')), 'Content must not mention fees or prices');
  });
});


describe('23. /training Pages, Metadata, JSON-LD, Reviews & Sitemap Coverage', () => {
  let trainingData;
  let trainingDetailMod;
  let reviewsSectionMod;
  let sitemapMod;

  const EXPECTED_SLUGS = [
    'playwright-typescript-training',
    'playwright-java-training',
    'full-stack-mern-training',
    'react-training',
    'python-fastapi-training',
  ];

  before(async () => {
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { createRequire } from 'node:module';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const rootDir = process.cwd();
      const require = createRequire(pathToFileURL(path.join(rootDir, 'package.json')).href);
      const Babel = require('@babel/standalone');

      export async function resolve(specifier, context, nextResolve) {
        if (specifier === 'next/navigation') {
          return { shortCircuit: true, url: 'mock-training://next-navigation' };
        }
        if (specifier === '@/app/components/training/TrainingLanding') {
          return { shortCircuit: true, url: 'mock-training://stub-component' };
        }
        if (specifier === '@/app/components/experts/MatchedExpertsSection') {
          return { shortCircuit: true, url: 'mock-training://stub-component' };
        }
        if (specifier.startsWith('@/')) {
          const target = path.resolve(rootDir, specifier.slice(2));
          for (const candidate of [target, target + '.js', target + '.jsx']) {
            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
              return { shortCircuit: true, url: pathToFileURL(candidate).href };
            }
          }
        }
        if (context.parentURL && context.parentURL.includes('/app/')) {
          if (specifier === './lib/mongodb') {
            return { shortCircuit: true, url: 'mock-training://mongodb' };
          }
          if (specifier === './models/MentorApplication') {
            return { shortCircuit: true, url: 'mock-training://mentorapp' };
          }
          if (specifier.startsWith('.') && !specifier.endsWith('.js') && !specifier.endsWith('.jsx') && !specifier.endsWith('.json')) {
            const pf = fileURLToPath(context.parentURL);
            for (const candidate of [
              path.resolve(path.dirname(pf), specifier + '.js'),
              path.resolve(path.dirname(pf), specifier + '.jsx'),
              path.resolve(path.dirname(pf), specifier, 'index.js'),
            ]) {
              if (fs.existsSync(candidate)) return { shortCircuit: true, url: pathToFileURL(candidate).href };
            }
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-training://next-navigation') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export function notFound() { const e = new Error("NEXT_NOT_FOUND"); e.digest = "NEXT_NOT_FOUND"; throw e; }',
          };
        }
        if (url === 'mock-training://stub-component') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function StubComponent(props) { return null; }',
          };
        }
        if (url === 'mock-training://mongodb') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default async function dbConnect() { return null; }',
          };
        }
        if (url === 'mock-training://mentorapp') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default { find() { return { select: () => ({ lean: async () => [] }) }; } };',
          };
        }
        if (url.endsWith('.json')) {
          const jsonText = fs.readFileSync(fileURLToPath(url), 'utf8');
          return { shortCircuit: true, format: 'module', source: 'export default ' + jsonText + ';' };
        }
        if (url.startsWith('file:') && !url.includes('node_modules') && (url.endsWith('.jsx') || url.includes('/app/training/'))) {
          const src = fs.readFileSync(fileURLToPath(url), 'utf8');
          const out = Babel.transform(src, { presets: [['react', { runtime: 'automatic' }]] });
          return { shortCircuit: true, format: 'module', source: out.code };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    trainingData = await import('../app/lib/training-data.js');
    trainingDetailMod = await import('../app/training/[slug]/page.js');
    reviewsSectionMod = await import('../app/components/training/ReviewsSection.jsx');
    sitemapMod = await import('../app/sitemap.js');
  });

  test('all 4 slugs render page/metadata and unknown slug triggers notFound()', async () => {
    const staticParams = await trainingDetailMod.generateStaticParams();
    assert.deepStrictEqual(
      staticParams.map((p) => p.slug),
      EXPECTED_SLUGS
    );

    for (const slug of EXPECTED_SLUGS) {
      const meta = await trainingDetailMod.generateMetadata({ params: { slug } });
      assert.ok(meta.title && meta.title.length <= 60, `Title too long for ${slug}: ${meta.title}`);
      assert.ok(meta.description && meta.description.length <= 155, `Description too long for ${slug}`);
      assert.strictEqual(meta.alternates?.canonical, `https://www.outlinedev.com/training/${slug}`);
      assert.strictEqual(meta.robots?.index, true);

      const rendered = await trainingDetailMod.default({ params: { slug } });
      assert.ok(rendered);
    }

    await assert.rejects(
      () => trainingDetailMod.default({ params: { slug: 'non-existent-training' } }),
      (err) => err.message === 'NEXT_NOT_FOUND'
    );
  });

  test('JSON-LD for each training page parses cleanly with Course + FAQPage + BreadcrumbList and excludes forbidden schema fields', () => {
    for (const slug of EXPECTED_SLUGS) {
      const program = trainingData.getTrainingBySlug(slug);
      const rawJson = JSON.stringify(trainingDetailMod.buildTrainingJsonLd(program));
      const parsed = JSON.parse(rawJson);

      const types = (parsed['@graph'] || []).map((n) => n['@type']);
      assert.ok(types.includes('Course'), `Missing Course JSON-LD on ${slug}`);
      assert.ok(types.includes('FAQPage'), `Missing FAQPage JSON-LD on ${slug}`);
      assert.ok(types.includes('BreadcrumbList'), `Missing BreadcrumbList JSON-LD on ${slug}`);

      for (const forbidden of ['AggregateRating', 'Review', '"telephone"', '"price"', '"offers"']) {
        assert.ok(!rawJson.includes(forbidden), `Forbidden schema field ${forbidden} found on ${slug}`);
      }
    }
  });

  test('no training data contains forbidden marketing, pricing, or Emtec terms', () => {
    const banned = ['emtec', '$', '₹', 'fee', 'price', 'limited seats', 'guarantee'];
    const allText = JSON.stringify({
      programs: trainingData.TRAINING_PROGRAMS,
      timezones: trainingData.TRAINING_TIMEZONES,
      formats: trainingData.TRAINING_FORMATS,
      steps: trainingData.MATCHING_STEPS,
    }).toLowerCase();

    for (const term of banned) {
      assert.ok(!allText.includes(term), `Training data contains forbidden term: ${term}`);
    }

    // Related mentor links must only reference indexable combos (never noindex skills/locations)
    for (const program of trainingData.TRAINING_PROGRAMS) {
      const links = trainingData.getRelatedMentorLinks(program.skillId);
      assert.ok(links.length > 0);
    }
    assert.deepStrictEqual(trainingData.getRelatedMentorLinks('java'), []);

    // Python & FastAPI program must mark deployment explicitly as Optional
    const pyProgram = trainingData.getTrainingBySlug('python-fastapi-training');
    assert.ok(pyProgram);
    assert.strictEqual(pyProgram.sprints.length, 5);
    assert.strictEqual(pyProgram.faqs.length, 6);
    assert.ok(pyProgram.sprints[4].topics.some((t) => t.includes('Optional')));
    assert.ok(pyProgram.faqs.some((f) => f.answer.includes('Optional')));
  });

  test('empty data/google-reviews.json normalizes and renders without crashing or invented text', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const React = (await import('react')).default;
    const { renderToStaticMarkup } = await import('react-dom/server');
    const reviewsFile = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), 'data', 'google-reviews.json'), 'utf8')
    );
    assert.ok(typeof reviewsFile.TODO_FROM_OWNER === 'string' && reviewsFile.TODO_FROM_OWNER.length > 0);
    assert.deepStrictEqual(reviewsFile.reviews, []);

    const ReviewsSection = reviewsSectionMod.default;
    const htmlWithoutUrl = renderToStaticMarkup(
      React.createElement(ReviewsSection, { reviewsData: reviewsFile, googleProfileUrl: '' })
    );
    assert.ok(htmlWithoutUrl.includes('34 reviews, 5.0 on Google'));
    assert.ok(!htmlWithoutUrl.includes('View Google Profile'));

    const htmlWithUrl = renderToStaticMarkup(
      React.createElement(ReviewsSection, {
        reviewsData: reviewsFile,
        googleProfileUrl: 'https://share.google/test-profile',
      })
    );
    assert.ok(htmlWithUrl.includes('34 reviews, 5.0 on Google'));
    assert.ok(htmlWithUrl.includes('https://share.google/test-profile'));
    assert.ok(htmlWithUrl.includes('View Google Profile'));
  });

  test('sitemap.xml includes /training and all 5 training pages as a strict superset of pre-existing URLs (+1)', async () => {
    const entries = await sitemapMod.default();
    const urlSet = new Set(entries.map((e) => e.url));

    assert.ok(urlSet.has('https://www.outlinedev.com/training'));
    for (const slug of EXPECTED_SLUGS) {
      assert.ok(
        urlSet.has(`https://www.outlinedev.com/training/${slug}`),
        `Expected sitemap to include /training/${slug}`
      );
    }

    // Confirm existing core URLs, mentor subsets, and static blog posts remain intact (strict superset >= 6916)
    assert.ok(entries.length >= 6916, `Expected >= 6916 URLs in sitemap, got ${entries.length}`);
    assert.ok(urlSet.has('https://www.outlinedev.com/'));
    assert.ok(urlSet.has('https://www.outlinedev.com/full-stack-live-course'));
    assert.ok(urlSet.has('https://www.outlinedev.com/mentors/react-mentors-in-london'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/javascript-interview-questions'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/javascript-interview-questions-fundamentals'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/javascript-interview-questions-intermediate'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/javascript-interview-questions-advanced'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/playwright-interview-questions'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/playwright-interview-questions-fundamentals'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/playwright-interview-questions-intermediate'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/playwright-interview-questions-advanced'));
    assert.ok(urlSet.has('https://www.outlinedev.com/blogs/react-interview-questions-fundamentals'));
  });
});


describe('24. ExitIntentModal Route Allow-List (isExitIntentAllowed)', () => {
  let isExitIntentAllowed;

  before(async () => {
    ({ isExitIntentAllowed } = await import('../app/lib/exit-intent-paths.js'));
  });

  test('allows only root, /mentorship, /job-support, and /mentors/<slug> (trailing-slash safe)', () => {
    for (const allowed of [
      '/',
      '/mentorship',
      '/mentorship/',
      '/job-support',
      '/job-support/',
      '/mentors/react-mentors-in-pune',
      '/mentors/react-mentors-in-pune/',
    ]) {
      assert.strictEqual(isExitIntentAllowed(allowed), true, `Expected allowed: ${allowed}`);
    }
  });

  test('blocks non-landing pages, bare /mentors, null, and empty string', () => {
    for (const blocked of [
      '/hire/nextjs-developer',
      '/training',
      '/training/react-training',
      '/full-stack-live-course',
      '/blogs/anything',
      '/events',
      '/join',
      '/login',
      '/admin',
      '/expert-dashboard',
      '/mentors',
      '/mentors/',
      null,
      undefined,
      '',
    ]) {
      assert.strictEqual(isExitIntentAllowed(blocked), false, `Expected blocked: ${String(blocked)}`);
    }
  });
});


describe('25. Default Expert Matching, Empty DB, Cap=4 & Error Fallback', () => {
  let expertsMod;
  let defaultExpertMod;
  let matchedExpertsMod;

  before(async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { createRequire } from 'node:module';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const rootDir = process.cwd();
      const require = createRequire(pathToFileURL(path.join(rootDir, 'package.json')).href);
      const Babel = require('@babel/standalone');

      export async function resolve(specifier, context, nextResolve) {
        if (context.parentURL && context.parentURL.endsWith('/app/lib/experts.js')) {
          if (specifier === './mongodb.js') {
            return { shortCircuit: true, url: 'mock-default-expert://mongodb' };
          }
          if (specifier === '../models/MentorApplication.js') {
            return { shortCircuit: true, url: 'mock-default-expert://mentorapp' };
          }
          if (specifier === '../models/ExpertReview.js') {
            return { shortCircuit: true, url: 'mock-default-expert://expertreview' };
          }
        }
        if (context.parentURL && context.parentURL.endsWith('/MatchedExpertsSection.js')) {
          if (specifier === 'next/link') {
            return { shortCircuit: true, url: 'mock-default-expert://next-link' };
          }
          if (specifier === 'lucide-react') {
            return { shortCircuit: true, url: 'mock-default-expert://lucide' };
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-default-expert://mongodb') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default async function dbConnect() { return globalThis.__mockExpertsDb?.connect?.(); }',
          };
        }
        if (url === 'mock-default-expert://mentorapp') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              export default {
                find(query) {
                  let limitCount = null;
                  const chain = {
                    limit(n) { limitCount = n; return chain; },
                    async lean() {
                      const rows = await globalThis.__mockExpertsDb?.find?.(query);
                      if (!Array.isArray(rows)) return [];
                      return limitCount != null ? rows.slice(0, limitCount) : rows;
                    },
                  };
                  return chain;
                },
                findOne(query) {
                  return {
                    async lean() {
                      return (await globalThis.__mockExpertsDb?.findOne?.(query)) || null;
                    },
                  };
                },
              };
            \`,
          };
        }
        if (url === 'mock-default-expert://expertreview') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              export default {
                async aggregate(pipeline) {
                  return (await globalThis.__mockExpertsDb?.aggregate?.(pipeline)) || [];
                },
              };
            \`,
          };
        }
        if (url === 'mock-default-expert://next-link') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function Link({ children, ...rest }) { return null; }',
          };
        }
        if (url === 'mock-default-expert://lucide') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export const ShieldCheck = () => null; export const MapPin = () => null; export const ArrowRight = () => null; export const Star = () => null;',
          };
        }
        if (url.startsWith('file:') && url.endsWith('/MatchedExpertsSection.js')) {
          const src = fs.readFileSync(fileURLToPath(url), 'utf8');
          const out = Babel.transform(src, { presets: [['react', { runtime: 'automatic' }]] });
          return { shortCircuit: true, format: 'module', source: out.code };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    expertsMod = await import('../app/lib/experts.js');
    defaultExpertMod = await import('../app/lib/default-expert.js');
    matchedExpertsMod = await import('../app/components/experts/MatchedExpertsSection.js');
  });

  after(() => {
    delete globalThis.__mockExpertsDb;
  });

  test('flag off: MatchedExpertsSection returns null and getExpertsFor returns []', async () => {
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    process.env.EXPERTS_MATCHING_ENABLED = 'false';

    try {
      const pairs = [
        ['react', 'pune'],
        ['playwright', 'online'],
        ['nodejs', 'noida'],
      ];
      const MatchedExpertsSection = matchedExpertsMod.default;
      for (const [skillId, locationId] of pairs) {
        const res = await MatchedExpertsSection({ skillId, locationId, intent: 'mentor' });
        assert.strictEqual(res, null);
        const list = await expertsMod.getExpertsFor({ skillId, locationId, intent: 'mentor' });
        assert.deepStrictEqual(list, []);
      }
    } finally {
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
    }
  });

  test('flag on with empty DB: getExpertsFor returns [] (no static default profile)', async () => {
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';
    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async () => [],
    };

    try {
      for (const [skillId, locationId] of [
        ['react', 'pune'],
        ['playwright', 'online'],
        ['nodejs', 'noida'],
      ]) {
        const result = await expertsMod.getExpertsFor({ skillId, locationId, intent: 'mentor' });
        assert.deepStrictEqual(result, []);
      }
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('flag on with live owner (ramkumar) + 5 mock community experts: owner first even on other skills, max 4 cards, no duplicate slugs', async () => {
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const makeMockDoc = (slug, displayName, skillIds = ['react', 'playwright', 'nodejs']) => ({
      slug,
      displayName,
      photoUrl: '',
      status: 'approved',
      roles: ['mentor', 'hire'],
      published: {
        locationId: 'pune',
        locationIds: ['pune'],
        skillIds,
        mentor: { headline: 'Mentor', summary: 'Summary text', rate: 15 },
      },
    });

    const ownerDoc = makeMockDoc('ramkumar', 'Ramkumar Khubchandani', ['javascript', 'react']);
    const fiveCommunityDocs = [
      makeMockDoc('ramkumar', 'Ramkumar Khubchandani', ['javascript', 'react']),
      makeMockDoc('expert-one', 'Expert One'),
      makeMockDoc('expert-two', 'Expert Two'),
      makeMockDoc('expert-three', 'Expert Three'),
      makeMockDoc('expert-four', 'Expert Four'),
      makeMockDoc('expert-five', 'Expert Five'),
    ];

    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (query) => (query._id ? [] : fiveCommunityDocs),
      findOne: async (query) => (query.slug === 'ramkumar' ? ownerDoc : null),
    };

    try {
      const result = await expertsMod.getExpertsFor({
        skillId: 'playwright',
        locationId: 'pune',
        intent: 'mentor',
      });
      assert.strictEqual(result.length, 4);
      assert.strictEqual(result[0].slug, 'ramkumar');
      assert.ok(!result.some((e) => e.slug === 'ramkumar-khubchandani'));
      const slugs = result.map((e) => e.slug);
      assert.strictEqual(new Set(slugs).size, 4);

      // When owner profile is absent/hidden, returns up to 3 community experts
      globalThis.__mockExpertsDb = {
        connect: async () => ({}),
        find: async (query) => (query._id ? [] : fiveCommunityDocs.slice(1)),
        findOne: async () => null,
      };
      const noOwnerResult = await expertsMod.getExpertsFor({
        skillId: 'playwright',
        locationId: 'pune',
        intent: 'mentor',
      });
      assert.strictEqual(noOwnerResult.length, 3);
      assert.ok(!noOwnerResult.some((e) => e.slug === 'ramkumar-khubchandani'));
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('flag on when DB throws: returns [] without crashing', async () => {
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';
    globalThis.__mockExpertsDb = {
      connect: async () => {
        throw new Error('Simulated connection failure');
      },
      find: async () => {
        throw new Error('Simulated query failure');
      },
    };

    try {
      const result = await expertsMod.getExpertsFor({
        skillId: 'react',
        locationId: 'pune',
        intent: 'mentor',
      });
      assert.deepStrictEqual(result, []);
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('DEFAULT_EXPERT.photoUrl is non-empty and local path exists under public/ if starting with /', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { photoUrl } = defaultExpertMod.DEFAULT_EXPERT;
    assert.ok(typeof photoUrl === 'string' && photoUrl.trim().length > 0);
    if (photoUrl.startsWith('/')) {
      const fullPath = path.join(process.cwd(), 'public', photoUrl.slice(1));
      assert.ok(fs.existsSync(fullPath), `Missing local photo file at ${fullPath}`);
    }
  });
});

// =========================================================================
// 26. Availability Dropdown & Apply API Round-Trip (Task A)
// =========================================================================
describe('26. Availability Dropdown & Apply API Round-Trip', () => {
  let applyRouteMod;

  before(async () => {
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const projectRoot = ${JSON.stringify(process.cwd())};

      export async function resolve(specifier, context, nextResolve) {
        const parent = context.parentURL || '';
        if (parent.includes('/app/api/mentor/apply/')) {
          if (specifier === 'next-auth') return { shortCircuit: true, url: 'mock-task-a://next-auth' };
          if (specifier === 'next/server') return { shortCircuit: true, url: 'mock-task-a://next-server' };
          if (specifier === '@/app/lib/auth') return { shortCircuit: true, url: 'mock-task-a://auth' };
          if (specifier === '@/app/lib/mongodb') return { shortCircuit: true, url: 'mock-task-a://mongodb' };
          if (specifier === '@/app/models/MentorApplication') return { shortCircuit: true, url: 'mock-task-a://mentor-app' };
          if (specifier === '@/app/models/User') return { shortCircuit: true, url: 'mock-task-a://user' };
          if (specifier === '@/app/lib/experts') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/experts.js')).href };
          }
          if (specifier.startsWith('@/')) {
            const p = path.join(projectRoot, specifier.slice(2));
            if (fs.existsSync(p + '.js')) return { shortCircuit: true, url: pathToFileURL(p + '.js').href };
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-task-a://next-auth') {
          return { shortCircuit: true, format: 'module', source: 'export async function getServerSession() { return globalThis.__mockApplyState?.session || null; }' };
        }
        if (url === 'mock-task-a://next-server') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export const NextResponse = { json(data, init = {}) { return { status: init.status || 200, async json() { return data; } }; } };',
          };
        }
        if (url === 'mock-task-a://auth') {
          return { shortCircuit: true, format: 'module', source: 'export const authOptions = {};' };
        }
        if (url === 'mock-task-a://mongodb') {
          return { shortCircuit: true, format: 'module', source: 'export default async function dbConnect() { return {}; }' };
        }
        if (url === 'mock-task-a://user') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default { findById: () => ({ select: () => ({ lean: async () => globalThis.__mockApplyState?.user || null }) }) };',
          };
        }
        if (url === 'mock-task-a://mentor-app') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`export default {
              findOne: async (q) => globalThis.__mockApplyState?.existing || null,
              findOneAndUpdate: async (q, updateDoc) => {
                const next = { ...(globalThis.__mockApplyState?.existing || {}), ...updateDoc.$set };
                globalThis.__mockApplyState.existing = next;
                return next;
              },
            };\`,
          };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    applyRouteMod = await import('../app/api/mentor/apply/route.js');
  });

  after(() => {
    delete globalThis.__mockApplyState;
  });

  test('JoinClient renders availability <select> with all 6 presets and preserves legacy custom values at runtime', async () => {
    const fs = await import('node:fs');
    const src = fs.readFileSync('app/join/JoinClient.js', 'utf8');

    const expectedOptions = [
      'Part-time (10-20 hrs/week)',
      'Part-time (20-30 hrs/week)',
      'Full-time (30-40 hrs/week)',
      'Full-time (40+ hrs/week)',
      'Weekends only',
      'Custom (describe in your summary)',
    ];

    assert.ok(src.includes('<select'), 'JoinClient must use <select> for Availability');
    assert.ok(!src.includes('placeholder="Part-time (15-20 hrs/week), Full-time"'), 'Old free-text availability input must be replaced');
    for (const opt of expectedOptions) {
      assert.ok(src.includes(`"${opt}"`), `Missing availability option: ${opt}`);
    }
    assert.ok(
      src.includes('!HIRE_AVAILABILITY_OPTIONS.includes(formData.draft.hire.availability)'),
      'Must render existing custom availability values cleanly as an extra runtime option'
    );
  });

  test('POST /api/mentor/apply round-trips every dropdown option and keeps old free-text availability values', async () => {
    const optionsToRoundTrip = [
      'Part-time (10-20 hrs/week)',
      'Part-time (20-30 hrs/week)',
      'Full-time (30-40 hrs/week)',
      'Full-time (40+ hrs/week)',
      'Weekends only',
      'Custom (describe in your summary)',
      'Evenings after 7pm IST (legacy free text)',
    ];

    for (const availability of optionsToRoundTrip) {
      globalThis.__mockApplyState = {
        session: { user: { id: '507f1f77bcf86cd799439011', email: 'expert@example.com' } },
        user: { _id: '507f1f77bcf86cd799439011', email: 'expert@example.com' },
        existing: null,
      };

      const postReq = {
        json: async () => ({
          isDraftSave: true,
          roles: ['hire'],
          draft: {
            displayName: 'Test Developer',
            skillIds: ['react'],
            locationIds: ['pune'],
            hire: {
              headline: 'Senior React Consultant',
              summary: 'Helping teams ship resilient frontend applications.',
              rate: 55,
              availability,
            },
          },
        }),
      };

      const postRes = await applyRouteMod.POST(postReq);
      assert.strictEqual(postRes.status, 200);
      const postJson = await postRes.json();
      assert.strictEqual(postJson.application?.draft?.hire?.availability, availability);
      assert.strictEqual(postJson.application?.availability, availability);

      const getRes = await applyRouteMod.GET();
      assert.strictEqual(getRes.status, 200);
      const getJson = await getRes.json();
      assert.strictEqual(getJson.application?.draft?.hire?.availability, availability);
    }
  });
});

// =========================================================================
// 27. Student Reviews, Moderation, Google Link & Static Checks (Task B)
// =========================================================================
describe('27. Student Reviews, Moderation, Google Link & Static Checks', () => {
  let publicReviewsRoute;
  let adminReviewsRoute;
  let adminReviewModRoute;
  let reviewsBlockMod;
  let reviewsHelperMod;

  before(async () => {
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { createRequire } from 'node:module';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const projectRoot = ${JSON.stringify(process.cwd())};
      const require = createRequire(pathToFileURL(path.join(projectRoot, 'package.json')).href);
      const Babel = require('@babel/standalone');
      const scopedParents = [
        '/app/api/experts/',
        '/app/api/admin/reviews',
        '/StudentReviewsBlock.jsx',
      ];
      const matchesScope = (parent) => scopedParents.some((p) => parent.includes(p));

      export async function resolve(specifier, context, nextResolve) {
        const parent = context.parentURL || '';
        if (matchesScope(parent)) {
          if (specifier === 'next-auth') return { shortCircuit: true, url: 'mock-task-b://next-auth' };
          if (specifier === 'next/server') return { shortCircuit: true, url: 'mock-task-b://next-server' };
          if (specifier === 'next/cache') return { shortCircuit: true, url: 'mock-task-b://next-cache' };
          if (specifier === '@/app/lib/auth') return { shortCircuit: true, url: 'mock-task-b://auth' };
          if (specifier === '@/app/lib/mongodb') return { shortCircuit: true, url: 'mock-task-b://mongodb' };
          if (specifier === '@/app/lib/requireAdmin') return { shortCircuit: true, url: 'mock-task-b://require-admin' };
          if (specifier === '@/app/models/MentorApplication') return { shortCircuit: true, url: 'mock-task-b://mentor-app' };
          if (specifier === '@/app/models/ExpertReview') return { shortCircuit: true, url: 'mock-task-b://expert-review' };
          if (specifier === '@/app/models/User') return { shortCircuit: true, url: 'mock-task-b://user' };
          if (specifier === './WriteReviewButton') return { shortCircuit: true, url: 'mock-task-b://write-review-stub' };
          if (specifier === 'lucide-react') return { shortCircuit: true, url: 'mock-task-b://lucide' };
          if (specifier === '@/app/lib/experts') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/experts.js')).href };
          }
          if (specifier === '@/app/lib/expert-reviews') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/expert-reviews.js')).href };
          }
          if (specifier === '@/app/lib/google-ratings') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/google-ratings.js')).href };
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-task-b://next-auth') {
          return { shortCircuit: true, format: 'module', source: 'export async function getServerSession() { return globalThis.__mockReviewsDb?.session || null; }' };
        }
        if (url === 'mock-task-b://next-server') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export const NextResponse = { json(data, init = {}) { return { status: init.status || 200, async json() { return data; } }; } };',
          };
        }
        if (url === 'mock-task-b://next-cache') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              export function revalidatePath(p) {
                if (globalThis.__mockReviewsDb?.revalidatedPaths) globalThis.__mockReviewsDb.revalidatedPaths.push(p);
              }
              export function revalidateTag() {}
            \`,
          };
        }
        if (url === 'mock-task-b://auth') {
          return { shortCircuit: true, format: 'module', source: 'export const authOptions = {};' };
        }
        if (url === 'mock-task-b://mongodb') {
          return { shortCircuit: true, format: 'module', source: 'export default async function dbConnect() { return {}; }' };
        }
        if (url === 'mock-task-b://require-admin') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              export async function requireAdmin(s) {
                const st = globalThis.__mockReviewsDb;
                if (st?.isAdmin) return s;
                return null;
              }
              export function adminOnly() {
                return { status: 403, async json() { return { error: 'Forbidden' }; } };
              }
            \`,
          };
        }
        if (url === 'mock-task-b://user') {
          return { shortCircuit: true, format: 'module', source: 'export default {};' };
        }
        if (url === 'mock-task-b://write-review-stub') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function WriteReviewButton({ expertSlug }) { return { $$typeof: Symbol.for("react.transitional.element"), type: "button", key: null, props: { "data-slug": expertSlug, children: "Write a review" } }; }',
          };
        }
        if (url === 'mock-task-b://lucide') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'const Icon = (p) => null; export const Star = Icon; export const ShieldCheck = Icon; export const ExternalLink = Icon; export const MessageSquare = Icon;',
          };
        }
        if (url === 'mock-task-b://mentor-app') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`export default {
              findOne: (query) => ({
                populate: () => ({
                  lean: async () => {
                    const ex = globalThis.__mockReviewsDb?.expert || null;
                    if (!ex || ex.slug !== query.slug) return null;
                    return ex;
                  },
                }),
              }),
            };\`,
          };
        }
        if (url === 'mock-task-b://expert-review') {
          return {
            shortCircuit: true,
            format: 'module',
            source: \`
              function makeChain(items) {
                let list = [...items];
                const chain = {
                  populate() { return chain; },
                  select() { return chain; },
                  sort() { return chain; },
                  skip(n) { list = list.slice(n); return chain; },
                  limit(n) { list = list.slice(0, n); return chain; },
                  lean: async () => list.map(r => {
                    const userObj = globalThis.__mockReviewsDb?.usersById?.[String(r.userId)] || null;
                    return { ...r, userId: userObj ? { _id: userObj._id, name: userObj.name } : r.userId };
                  }),
                };
                return chain;
              }
              export default {
                find(filter = {}) {
                  const all = globalThis.__mockReviewsDb?.reviews || [];
                  const filtered = all.filter(r => {
                    if (filter.expertSlug && r.expertSlug !== filter.expertSlug) return false;
                    if (filter.status && r.status !== filter.status) return false;
                    return true;
                  });
                  return makeChain(filtered);
                },
                findOne(filter = {}) {
                  return {
                    lean: async () => {
                      const all = globalThis.__mockReviewsDb?.reviews || [];
                      return all.find(r =>
                        (!filter.expertId || String(r.expertId) === String(filter.expertId)) &&
                        (!filter.userId || String(r.userId) === String(filter.userId))
                      ) || null;
                    },
                  };
                },
                async countDocuments(filter = {}) {
                  const all = globalThis.__mockReviewsDb?.reviews || [];
                  return all.filter(r => {
                    if (filter.status && r.status !== filter.status) return false;
                    if (filter.userId && String(r.userId) !== String(filter.userId)) return false;
                    if (filter.createdAt?.$gte && new Date(r.createdAt) < filter.createdAt.$gte) return false;
                    return true;
                  }).length;
                },
                async create(doc) {
                  const created = {
                    _id: '507f191e810c19729de860' + String((globalThis.__mockReviewsDb.reviews.length + 10)).padStart(2, '0'),
                    createdAt: new Date(),
                    approvedAt: null,
                    adminNote: '',
                    ...doc,
                  };
                  globalThis.__mockReviewsDb.reviews.push(created);
                  return created;
                },
                async findById(id) {
                  const found = (globalThis.__mockReviewsDb?.reviews || []).find(r => String(r._id) === String(id));
                  if (!found) return null;
                  return Object.assign(found, {
                    save: async () => found,
                  });
                },
              };
            \`,
          };
        }
        if (url.startsWith('file:') && url.endsWith('/StudentReviewsBlock.jsx')) {
          const src = fs.readFileSync(fileURLToPath(url), 'utf8');
          const out = Babel.transform(src, { presets: [['react', { runtime: 'automatic' }]] });
          return { shortCircuit: true, format: 'module', source: out.code };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    reviewsHelperMod = await import('../app/lib/expert-reviews.js');
    publicReviewsRoute = await import('../app/api/experts/[slug]/reviews/route.js');
    adminReviewsRoute = await import('../app/api/admin/reviews/route.js');
    adminReviewModRoute = await import('../app/api/admin/reviews/[id]/route.js');
    reviewsBlockMod = await import('../app/experts/[slug]/StudentReviewsBlock.jsx');
  });

  after(() => {
    delete globalThis.__mockReviewsDb;
  });

  function setupMockState(overrides = {}) {
    globalThis.__mockReviewsDb = {
      session: { user: { id: 'user-student-1', email: 'student1@example.com', name: 'Priya Verma' } },
      isAdmin: false,
      expert: {
        _id: 'expert-doc-1',
        slug: 'arjun-sharma',
        userId: { _id: 'user-expert-owner', email: 'owner@example.com' },
      },
      usersById: {
        'user-student-1': { _id: 'user-student-1', name: 'Priya Verma', email: 'student1@example.com' },
        'user-student-2': { _id: 'user-student-2', name: 'Rohan Kulkarni', email: 'rohan@example.com' },
      },
      reviews: [],
      revalidatedPaths: [],
      ...overrides,
    };
  }

  test('POST /api/experts/[slug]/reviews enforces 401, self-review 403, duplicate 409, rating/text validation, HTML stripping, and rate limit', async () => {
    const validText = 'Very clear guidance on React performance profiling and system design.';

    // 1. Unauthenticated -> 401
    setupMockState({ session: null });
    let res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 5, text: validText }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 401);

    // 2. Own profile by userId -> 403
    setupMockState({
      session: { user: { id: 'user-expert-owner', email: 'different@example.com' } },
    });
    res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 5, text: validText }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 403);

    // 3. Own profile by email -> 403
    setupMockState({
      session: { user: { id: 'other-id', email: 'OWNER@example.com' } },
    });
    res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 5, text: validText }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 403);

    // 4. Invalid ratings -> 400
    setupMockState();
    for (const badRating of [0, 6, -1, 3.5, 'five', null]) {
      res = await publicReviewsRoute.POST(
        { json: async () => ({ rating: badRating, text: validText }) },
        { params: Promise.resolve({ slug: 'arjun-sharma' }) }
      );
      assert.strictEqual(res.status, 400, `Expected 400 for rating ${String(badRating)}`);
    }

    // 5. Text too short (even after stripping HTML) -> 400
    res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 5, text: '<b>Too</b> <script>short</script>' }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 400);

    // 6. Valid submission strips HTML -> 201 pending
    res = await publicReviewsRoute.POST(
      {
        json: async () => ({
          rating: 5,
          text: '<b>Excellent</b> mentorship session covering Next.js caching and SQL indexing.',
        }),
      },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 201);
    const body = await res.json();
    assert.strictEqual(body.message, 'Thanks, your review will appear after moderation');
    assert.strictEqual(globalThis.__mockReviewsDb.reviews.length, 1);
    assert.strictEqual(globalThis.__mockReviewsDb.reviews[0].status, 'pending');
    assert.strictEqual(
      globalThis.__mockReviewsDb.reviews[0].text,
      'Excellent mentorship session covering Next.js caching and SQL indexing.'
    );

    // 7. Duplicate submission by same user for same expert -> 409
    res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 4, text: validText }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 409);

    // 8. Rate limit (> 3 submissions per hour) -> 429
    setupMockState({
      reviews: [
        { expertId: 'other-1', expertSlug: 'other-1', userId: 'user-student-1', createdAt: new Date() },
        { expertId: 'other-2', expertSlug: 'other-2', userId: 'user-student-1', createdAt: new Date() },
        { expertId: 'other-3', expertSlug: 'other-3', userId: 'user-student-1', createdAt: new Date() },
      ],
    });
    res = await publicReviewsRoute.POST(
      { json: async () => ({ rating: 5, text: validText }) },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 429);
  });

  test('GET /api/experts/[slug]/reviews returns approved only, First L., and omits email/userId', async () => {
    setupMockState({
      reviews: [
        {
          _id: 'r1',
          expertId: 'expert-doc-1',
          expertSlug: 'arjun-sharma',
          userId: 'user-student-1',
          rating: 5,
          text: 'Helpful mock interviews and clean architecture feedback on our API routes.',
          status: 'approved',
          verifiedStudent: true,
          approvedAt: new Date('2026-12-10T10:00:00Z'),
        },
        {
          _id: 'r2',
          expertId: 'expert-doc-1',
          expertSlug: 'arjun-sharma',
          userId: 'user-student-2',
          rating: 2,
          text: 'Pending review that must stay hidden until admin approves it.',
          status: 'pending',
          verifiedStudent: false,
        },
      ],
    });

    const res = await publicReviewsRoute.GET(
      { url: 'http://localhost:3000/api/experts/arjun-sharma/reviews?page=1' },
      { params: Promise.resolve({ slug: 'arjun-sharma' }) }
    );
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.approvedCount, 1);
    assert.strictEqual(data.averageRating, 5);
    assert.strictEqual(data.reviews.length, 1);
    assert.strictEqual(data.reviews[0].reviewerName, 'Priya V.');
    assert.strictEqual(data.reviews[0].verifiedStudent, true);
    assert.strictEqual('email' in data.reviews[0], false);
    assert.strictEqual('userId' in data.reviews[0], false);
    assert.ok(!JSON.stringify(data).includes('student1@example.com'));
  });

  test('PATCH /api/admin/reviews/[id] moderates status/verified/note, ignores rating/text, and revalidates profile', async () => {
    const validId = '507f1f77bcf86cd799439099';
    setupMockState({
      isAdmin: true,
      session: { user: { id: 'admin-1', email: 'ramkumarkhub@gmail.com', role: 'admin' } },
      reviews: [
        {
          _id: validId,
          expertId: 'expert-doc-1',
          expertSlug: 'arjun-sharma',
          userId: 'user-student-1',
          rating: 3,
          text: 'Original student review text that admin must not alter.',
          status: 'pending',
          verifiedStudent: false,
          adminNote: '',
        },
      ],
    });

    const prevMockCache = globalThis.__mockNextCache;
    globalThis.__mockNextCache = {
      revalidatePath: (p) => globalThis.__mockReviewsDb.revalidatedPaths.push(p),
      revalidateTag: () => {},
    };

    try {
      const res = await adminReviewModRoute.PATCH(
        {
          json: async () => ({
            status: 'approved',
            verifiedStudent: true,
            adminNote: 'Confirmed cohort attendance',
            rating: 5,
            text: 'Tampered marketing review text',
          }),
        },
        { params: Promise.resolve({ id: validId }) }
      );
      assert.strictEqual(res.status, 200);
      const json = await res.json();
      assert.strictEqual(json.review.status, 'approved');
      assert.strictEqual(json.review.verifiedStudent, true);
      assert.strictEqual(json.review.adminNote, 'Confirmed cohort attendance');
      // rating and text MUST stay untouched
      assert.strictEqual(json.review.rating, 3);
      assert.strictEqual(json.review.text, 'Original student review text that admin must not alter.');
      assert.ok(globalThis.__mockReviewsDb.revalidatedPaths.includes('/experts/arjun-sharma'));
    } finally {
      if (prevMockCache === undefined) delete globalThis.__mockNextCache;
      else globalThis.__mockNextCache = prevMockCache;
    }
  });

  test('StudentReviewsBlock shows average from 1 review (REVIEW_MIN_COUNT_FOR_AVERAGE = 1), hides stars at 0, and shows Google rating only for ramkumar', async () => {
    const React = (await import('react')).default;
    const { renderToStaticMarkup } = await import('react-dom/server');
    const StudentReviewsBlock = reviewsBlockMod.default;
    assert.strictEqual(reviewsHelperMod.REVIEW_MIN_COUNT_FOR_AVERAGE, 1);

    // Case 0: zero reviews -> "No reviews yet", no student stars, no "New" badge
    const zeroHtml = renderToStaticMarkup(
      React.createElement(StudentReviewsBlock, {
        expertSlug: 'arjun-sharma',
        expertName: 'Arjun Sharma',
        approvedCount: 0,
        averageRating: null,
        reviews: [],
      })
    );
    assert.ok(zeroHtml.includes('No reviews yet'));
    assert.ok(!zeroHtml.includes('out of 5'));
    assert.ok(!zeroHtml.includes('on Google'));

    // Case 1 (= 1): shows "5.0 (1 review)" and stars
    const oneReview = [
      { _id: '1', rating: 5, text: 'Great session one with clear debugging walkthrough.', userId: { name: 'Asha Patel' }, verifiedStudent: true },
    ];
    const oneSummary = reviewsHelperMod.buildPublicReviewsSummary(oneReview);
    assert.strictEqual(oneSummary.averageRating, 5);

    const oneHtml = renderToStaticMarkup(
      React.createElement(StudentReviewsBlock, {
        expertSlug: 'arjun-sharma',
        expertName: 'Arjun Sharma',
        ...oneSummary,
      })
    );
    assert.ok(oneHtml.includes('5.0 (1 review)'));
    assert.ok(oneHtml.includes('Average rating 5.0 out of 5 from 1 review'));
    assert.ok(oneHtml.includes('Asha P.'));
    assert.ok(oneHtml.includes('Verified student'));

    // Case 3 (5, 4, 4 -> 4.3): shows "4.3 (3 reviews)" + Google rating line ONLY for ramkumar
    const threeReviews = [
      { _id: '1', rating: 5, text: 'Great session one with clear debugging walkthrough.', userId: { name: 'Asha Patel' }, verifiedStudent: true },
      { _id: '2', rating: 4, text: 'Very helpful architecture review and career tips.', userId: { name: 'Karan Mehta' }, verifiedStudent: false },
      { _id: '3', rating: 4, text: 'Solid mentorship for production TypeScript refactoring.', userId: { name: 'Neha Singh' }, verifiedStudent: true },
    ];
    const threeSummary = reviewsHelperMod.buildPublicReviewsSummary(threeReviews);
    assert.strictEqual(threeSummary.averageRating, 4.3);

    const threeHtml = renderToStaticMarkup(
      React.createElement(StudentReviewsBlock, {
        expertSlug: 'ramkumar',
        expertName: 'Ramkumar Khubchandani',
        ...threeSummary,
        googleReviewsUrl: 'https://share.google/example-reviews',
      })
    );
    assert.ok(threeHtml.includes('4.3 (3 reviews)'));
    assert.ok(threeHtml.includes('5.0 on Google · 34 reviews'));
    assert.ok(threeHtml.includes('Read reviews on Google'));
    assert.ok(threeHtml.includes('https://share.google/example-reviews'));
  });

  test('/experts/[slug]/page.js remains static, no AggregateRating/Review JSON-LD, and grep allows static ratings ONLY in app/lib/google-ratings.js', async () => {
    const fs = await import('node:fs');
    const googleRatingsMod = await import('../app/lib/google-ratings.js');

    const expertPageSrc = fs.readFileSync('app/experts/[slug]/page.js', 'utf8');
    assert.ok(expertPageSrc.includes('revalidate = 2592000'));
    assert.ok(!expertPageSrc.includes('getServerSession'));
    assert.ok(!expertPageSrc.includes('cookies('));
    assert.ok(!expertPageSrc.includes('headers('));
    assert.ok(!expertPageSrc.includes('AggregateRating'));
    assert.ok(!expertPageSrc.includes('"@type": "Review"') && !expertPageSrc.includes("'@type': 'Review'"));

    // Validate GOOGLE_RATINGS schema in app/lib/google-ratings.js
    const entries = Object.entries(googleRatingsMod.GOOGLE_RATINGS || {});
    assert.ok(entries.length >= 1, 'Expected at least ramkumar in GOOGLE_RATINGS');
    for (const [slug, entry] of entries) {
      assert.ok(typeof entry.asOf === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.asOf), `${slug} must have valid asOf date`);
      assert.ok(typeof entry.rating === 'number' && entry.rating > 0 && entry.rating <= 5, `${slug} rating must be > 0`);
      assert.ok(typeof entry.count === 'number' && entry.count > 0, `${slug} count must be > 0`);
    }

    const filesToAudit = [
      'app/models/ExpertReview.js',
      'app/lib/expert-reviews.js',
      'app/lib/experts.js',
      'app/lib/default-expert.js',
      'app/api/experts/[slug]/reviews/route.js',
      'app/api/admin/reviews/route.js',
      'app/api/admin/reviews/[id]/route.js',
      'app/admin/reviews/page.js',
      'app/admin/mentors/page.js',
      'app/api/admin/mentors/update-status/route.js',
      'app/components/experts/MatchedExpertsSection.js',
      'app/experts/[slug]/StudentReviewsBlock.jsx',
      'app/experts/[slug]/WriteReviewButton.jsx',
      'app/experts/[slug]/page.js',
    ];

    const forbiddenPatterns = [
      /process\.env\.[A-Z0-9_]*RATING/i,
      /useState\s*\(\s*[1-5]\s*\)/,
      /(?:defaultRating|adminRating|overrideRating|presetRating)\s*[:=]/i,
      /(?:averageRating|rating|reviewCount)\s*[:=]\s*[1-9](?:\.\d+)?/,
    ];

    for (const file of filesToAudit) {
      const content = fs.readFileSync(file, 'utf8');
      for (const rx of forbiddenPatterns) {
        assert.ok(!rx.test(content), `Forbidden rating pattern ${rx} found in ${file}`);
      }
      assert.ok(!content.includes('AggregateRating'), `AggregateRating must not appear in ${file}`);
      assert.ok(!content.includes('"@type": "Review"') && !content.includes("'@type':'Review'"), `Review JSON-LD must not appear in ${file}`);
    }

    // Also confirm admin review moderation PATCH ignores rating/text in body
    const adminPatchSrc = fs.readFileSync('app/api/admin/reviews/[id]/route.js', 'utf8');
    assert.ok(!adminPatchSrc.includes('review.rating ='));
    assert.ok(!adminPatchSrc.includes('review.text ='));
  });
});

// =========================================================================
// 28. Expert Card & Profile Location Display Rules
// =========================================================================
describe('28. Expert Card & Profile Location Display Rules', () => {
  let locHelperMod;
  let matchedSectionMod;
  let expertProfilePageMod;

  before(async () => {
    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { createRequire } from 'node:module';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const projectRoot = ${JSON.stringify(process.cwd())};
      const require = createRequire(pathToFileURL(path.join(projectRoot, 'package.json')).href);
      const Babel = require('@babel/standalone');

      const matchesLocScope = (parent) => {
        const decoded = decodeURIComponent(parent || '');
        return (
          decoded.includes('MatchedExpertsSection.js?suite=28') ||
          decoded.includes('/app/experts/[slug]/page.js')
        );
      };

      export async function resolve(specifier, context, nextResolve) {
        const parent = context.parentURL || '';
        if (matchesLocScope(parent)) {
          if (specifier === 'next/link') return { shortCircuit: true, url: 'mock-loc-28://next-link' };
          if (specifier === 'next/navigation') return { shortCircuit: true, url: 'mock-loc-28://next-nav' };
          if (specifier === 'lucide-react') return { shortCircuit: true, url: 'mock-loc-28://lucide' };
          if (specifier === '@/app/lib/mongodb') return { shortCircuit: true, url: 'mock-loc-28://mongodb' };
          if (specifier === '@/app/models/MentorApplication') return { shortCircuit: true, url: 'mock-loc-28://mentorapp' };
          if (specifier === '@/app/models/ExpertReview') return { shortCircuit: true, url: 'mock-loc-28://expertreview' };
          if (specifier === '@/app/models/User') return { shortCircuit: true, url: 'mock-loc-28://user' };
          if (specifier === '@/app/components/Header') return { shortCircuit: true, url: 'mock-loc-28://stub' };
          if (specifier === '@/app/components/Footer') return { shortCircuit: true, url: 'mock-loc-28://stub' };
          if (specifier === './AdminProfileControls') return { shortCircuit: true, url: 'mock-loc-28://stub' };
          if (specifier === './StudentReviewsBlock') return { shortCircuit: true, url: 'mock-loc-28://stub' };
          if (specifier === '@/app/lib/experts') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/experts.js')).href };
          }
          if (specifier === '@/app/lib/expert-location') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/expert-location.js')).href };
          }
          if (specifier === '@/app/lib/expert-reviews') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/expert-reviews.js')).href };
          }
          if (specifier === '@/app/lib/google-ratings') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/google-ratings.js')).href };
          }
          if (specifier === '@/app/lib/schema-helpers') {
            return { shortCircuit: true, url: pathToFileURL(path.join(projectRoot, 'app/lib/schema-helpers.js')).href };
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-loc-28://next-link') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function Link({ href, children, prefetch, ...rest }) { return { $$typeof: Symbol.for("react.transitional.element"), type: "a", key: null, props: { href, children, ...rest } }; }',
          };
        }
        if (url === 'mock-loc-28://next-nav') {
          return { shortCircuit: true, format: 'module', source: 'export function notFound() { throw new Error("NOT_FOUND"); }' };
        }
        if (url === 'mock-loc-28://lucide') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'const Icon = () => null; export const ShieldCheck = Icon; export const MapPin = Icon; export const ArrowRight = Icon; export const Clock = Icon; export const Briefcase = Icon; export const GraduationCap = Icon; export const ExternalLink = Icon; export const Award = Icon; export const BookOpen = Icon; export const Code2 = Icon; export const Globe = Icon; export const Home = Icon; export const ArrowLeft = Icon; export const Sparkles = Icon; export const Star = Icon;',
          };
        }
        if (url === 'mock-loc-28://stub') {
          return { shortCircuit: true, format: 'module', source: 'export function Header() { return null; } export function Footer() { return null; } export default function Stub() { return null; }' };
        }
        if (url === 'mock-loc-28://mongodb') {
          return { shortCircuit: true, format: 'module', source: 'export default async function dbConnect() { return {}; }' };
        }
        if (url === 'mock-loc-28://user') {
          return { shortCircuit: true, format: 'module', source: 'export default {};' };
        }
        if (url === 'mock-loc-28://mentorapp') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default { findOne: () => ({ lean: async () => globalThis.__mockLocDisplayDb?.profileDoc || null }) };',
          };
        }
        if (url === 'mock-loc-28://expertreview') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default { find: () => ({ populate: () => ({ sort: () => ({ lean: async () => [] }) }) }) };',
          };
        }
        if (
          decodeURIComponent(url).includes('MatchedExpertsSection.js?suite=28') ||
          (url.startsWith('file:') && decodeURIComponent(url).endsWith('/app/experts/[slug]/page.js'))
        ) {
          const filePath = decodeURIComponent(url).includes('?suite=28')
            ? path.join(projectRoot, 'app/components/experts/MatchedExpertsSection.js')
            : fileURLToPath(url);
          const src = fs.readFileSync(filePath, 'utf8');
          const out = Babel.transform(src, { presets: [['react', { runtime: 'automatic' }]] });
          return { shortCircuit: true, format: 'module', source: out.code };
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    locHelperMod = await import('../app/lib/expert-location.js');
    matchedSectionMod = await import('../app/components/experts/MatchedExpertsSection.js?suite=28');
    expertProfilePageMod = await import('../app/experts/[slug]/page.js');
  });

  after(() => {
    delete globalThis.__mockExpertsDb;
    delete globalThis.__mockLocDisplayDb;
  });

  test('London-page card with London expert renders "London" and never "+N cities" or "Home:"', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const londonDoc = {
      slug: 'london-dev',
      displayName: 'Oliver Grant',
      photoUrl: '',
      status: 'approved',
      roles: ['mentor'],
      published: {
        locationId: 'london',
        locationIds: ['london', 'manchester', 'dublin'],
        timezone: 'Europe/London',
        skillIds: ['react'],
        mentor: { headline: 'Staff React Mentor', summary: 'Helping engineers grow.', rate: 18 },
      },
    };

    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : [londonDoc]),
      findOne: async () => null,
    };

    try {
      const element = await matchedSectionMod.default({
        skillId: 'react',
        locationId: 'london',
        intent: 'mentor',
      });
      const html = renderToStaticMarkup(element);
      assert.ok(html.includes('London'), 'Expected "London" in rendered card');
      assert.ok(!/\+\d+\s+cit(y|ies)/i.test(html), 'Must not render "+N cities"');
      assert.ok(!html.includes('Home:'), 'Must not render "Home:"');
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('Dallas-page card with Pune expert renders "Remote • IST (UTC+5:30)", omits "Pune", and omits "+N cities"', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const puneDoc = {
      slug: 'pune-dev',
      displayName: 'Neha Deshmukh',
      photoUrl: '',
      status: 'approved',
      roles: ['mentor'],
      published: {
        locationId: 'pune',
        locationIds: ['pune', 'mumbai', 'bangalore'],
        timezone: 'Asia/Kolkata',
        skillIds: ['react'],
        mentor: { headline: 'React Architect', summary: 'Live coding and reviews.', rate: 15 },
      },
    };

    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : [puneDoc]),
      findOne: async () => null,
    };

    try {
      const element = await matchedSectionMod.default({
        skillId: 'react',
        locationId: 'dallas',
        intent: 'mentor',
      });
      const html = renderToStaticMarkup(element);
      assert.ok(html.includes('Remote'), 'Expected "Remote" in rendered card');
      assert.ok(html.includes('IST (UTC+5:30)'), 'Expected timezone label "IST (UTC+5:30)" in rendered card');
      assert.ok(!html.includes('Pune'), 'City name "Pune" must not appear in Dallas-page card');
      assert.ok(!/\+\d+\s+cit(y|ies)/i.test(html), 'Must not render "+N cities"');

      // Also verify fallback when timezone is missing -> "Remote" only
      assert.strictEqual(
        locHelperMod.formatCardLocationLabel({ location: { id: 'pune', name: 'Pune' }, timezone: '' }, 'dallas'),
        'Remote'
      );
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('/experts/[slug] profile page omits city when offlineSupport is false and shows city only in offline block when true', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');

    const baseDoc = {
      _id: '507f1f77bcf86cd799439022',
      slug: 'priya-kulkarni',
      displayName: 'Priya Kulkarni',
      photoUrl: '',
      status: 'approved',
      roles: ['mentor'],
      published: {
        displayName: 'Priya Kulkarni',
        roles: ['mentor'],
        skillIds: ['react'],
        locationId: 'pune',
        locationIds: ['pune', 'mumbai'],
        timezone: 'Asia/Kolkata',
        offlineSupport: false,
        links: {
          github: 'https://github.com/priya-kulkarni',
          linkedin: 'https://linkedin.com/in/priya-kulkarni',
        },
        mentor: {
          headline: 'Senior React Mentor',
          summary: 'Practical 1-on-1 architecture and interview sessions for frontend engineers.',
          rate: 15,
          offlineSupport: false,
        },
      },
    };

    // Case 1: offlineSupport false -> city "Pune" (and "Mumbai") must NOT appear; country + timezone MUST appear; LinkedIn MUST remain hidden from public page
    globalThis.__mockLocDisplayDb = { profileDoc: baseDoc };
    const falseEl = await expertProfilePageMod.default({ params: Promise.resolve({ slug: 'priya-kulkarni' }) });
    const falseHtml = renderToStaticMarkup(falseEl);
    assert.ok(falseHtml.includes('India • IST (UTC+5:30)'));
    assert.ok(falseHtml.includes('https://github.com/priya-kulkarni'));
    assert.ok(!falseHtml.includes('linkedin.com/in/priya-kulkarni'), 'Public profile must hide LinkedIn URL');
    assert.ok(!falseHtml.includes('Pune'), 'Profile must not render city when offlineSupport is false');
    assert.ok(!falseHtml.includes('Mumbai'), 'Profile must not render secondary support cities');
    assert.ok(!falseHtml.includes('addressLocality'), 'JSON-LD must not include addressLocality');

    // Case 2: offlineSupport true -> location line still shows "India • IST (UTC+5:30)", offline block shows "Pune"
    globalThis.__mockLocDisplayDb = {
      profileDoc: {
        ...baseDoc,
        published: {
          ...baseDoc.published,
          offlineSupport: true,
          mentor: { ...baseDoc.published.mentor, offlineSupport: true },
        },
      },
    };
    const trueEl = await expertProfilePageMod.default({ params: Promise.resolve({ slug: 'priya-kulkarni' }) });
    const trueHtml = renderToStaticMarkup(trueEl);
    assert.ok(trueHtml.includes('India • IST (UTC+5:30)'));
    assert.ok(
      trueHtml.includes('Available for offline tutoring &amp; home visits for learners nearby in Pune.') ||
        trueHtml.includes('Available for offline tutoring & home visits for learners nearby in Pune.'),
      'Expected offline tutoring block to show city when offlineSupport is true'
    );
  });

  test('rankExperts output matches exact deterministic snapshot (ranking/matching unchanged)', () => {
    const candidates = [
      {
        slug: 'global-react',
        displayName: 'Global React',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['online'],
        mentor: { headline: 'Global', summary: 'Summary' },
      },
      {
        slug: 'india-react',
        displayName: 'India React',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['pune'],
        mentor: { headline: 'India', summary: 'Summary' },
      },
      {
        slug: 'city-react',
        displayName: 'City React',
        roles: ['mentor'],
        skillIds: ['react'],
        locationIds: ['bangalore'],
        interviewedByOutlineDev: true,
        mentor: { headline: 'City', summary: 'Summary' },
      },
    ];

    const ranked = rankExperts({
      candidates,
      targetSkillId: 'react',
      targetLocationId: 'bangalore',
      intent: 'mentor',
    });

    assert.deepStrictEqual(
      ranked.map((r) => r.slug),
      ['ramkumar-khubchandani', 'city-react', 'india-react', 'global-react']
    );
  });
});

// =========================================================================
// 29. Expert Card Real Student Ratings & Verified Google Rating Rules
// =========================================================================
describe('29. Expert Card Real Student Ratings & Verified Google Rating Rules', () => {
  let expertsMod;
  let matchedSectionMod;
  let googleRatingsMod;
  let reviewsHelperMod;

  before(async () => {
    expertsMod = await import('../app/lib/experts.js');
    matchedSectionMod = await import('../app/components/experts/MatchedExpertsSection.js?suite=28');
    googleRatingsMod = await import('../app/lib/google-ratings.js');
    reviewsHelperMod = await import('../app/lib/expert-reviews.js');
  });

  function makeExpertDoc(slug, displayName, city = 'pune') {
    return {
      slug,
      displayName,
      photoUrl: '',
      status: 'approved',
      roles: ['mentor'],
      published: {
        locationId: city,
        locationIds: [city],
        timezone: 'Asia/Kolkata',
        skillIds: ['react'],
        mentor: { headline: 'Senior React Mentor', summary: 'Hands-on code review and prep.', rate: 15 },
      },
    };
  }

  test('0 approved reviews renders no student star row and no "New" badge on card', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const arpitaDoc = makeExpertDoc('arpita', 'Arpita Padasali');
    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : [arpitaDoc]),
      findOne: async () => null,
      aggregate: async () => [],
    };

    try {
      const el = await matchedSectionMod.default({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      const html = renderToStaticMarkup(el);
      assert.ok(html.includes('Arpita Padasali'));
      assert.ok(!html.includes('Average rating'), 'Must not render student stars at 0 reviews');
      assert.ok(!html.includes('out of 5'), 'Must not render rating aria-label at 0 reviews');
      assert.ok(!html.includes('>New<'), 'Must not render "New" badge at 0 reviews');
      assert.ok(!html.includes('on Google'), 'arpita is not in GOOGLE_RATINGS');
      assert.ok(!html.includes('AggregateRating') && !html.includes('"@type":"Review"') && !html.includes('"@type": "Review"'));
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('1 approved review of rating 5 renders "5.0 (1 review)" and 3 approved reviews (5,4,4) renders "4.3 (3 reviews)"', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const arpitaDoc = makeExpertDoc('arpita', 'Arpita Padasali');

    // Mock collection simulates Mongo aggregation filtering status === 'approved' only
    const fakeCollection = [
      { expertSlug: 'arpita', rating: 5, status: 'approved' },
      { expertSlug: 'arpita', rating: 1, status: 'pending' },
      { expertSlug: 'arpita', rating: 1, status: 'rejected' },
    ];

    const runFakeAggregate = (pipeline) => {
      const matchStage = pipeline.find((s) => s.$match)?.$match || {};
      const slugIn = matchStage.expertSlug?.$in || [];
      const reqStatus = matchStage.status;
      assert.strictEqual(reqStatus, 'approved', 'Aggregation must filter status === approved');
      const grouped = new Map();
      for (const row of fakeCollection) {
        if (!slugIn.includes(row.expertSlug)) continue;
        if (row.status !== reqStatus) continue;
        const cur = grouped.get(row.expertSlug) || { count: 0, sum: 0 };
        cur.count += 1;
        cur.sum += row.rating;
        grouped.set(row.expertSlug, cur);
      }
      return Array.from(grouped.entries()).map(([slug, g]) => ({
        _id: slug,
        count: g.count,
        avg: g.sum / g.count,
      }));
    };

    let aggregateCallCount = 0;
    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : [arpitaDoc]),
      findOne: async () => null,
      aggregate: async (pipeline) => {
        aggregateCallCount += 1;
        return runFakeAggregate(pipeline);
      },
    };

    try {
      // 1 approved review (plus 1 pending & 1 rejected ignored) -> 5.0 (1 review)
      const oneEl = await matchedSectionMod.default({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      const oneHtml = renderToStaticMarkup(oneEl);
      assert.ok(oneHtml.includes('5.0 (1 review)'), `Expected "5.0 (1 review)", got: ${oneHtml}`);
      assert.strictEqual(aggregateCallCount, 1);

      // Add 2 more approved reviews (4 and 4) => (5+4+4)/3 = 4.333... => 4.3 (3 reviews)
      fakeCollection.push(
        { expertSlug: 'arpita', rating: 4, status: 'approved' },
        { expertSlug: 'arpita', rating: 4, status: 'approved' }
      );
      aggregateCallCount = 0;
      const threeEl = await matchedSectionMod.default({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      const threeHtml = renderToStaticMarkup(threeEl);
      assert.ok(threeHtml.includes('4.3 (3 reviews)'), `Expected "4.3 (3 reviews)", got: ${threeHtml}`);
      assert.strictEqual(aggregateCallCount, 1);

      // Verify buildPublicReviewsSummary also excludes pending/rejected
      const summary = reviewsHelperMod.buildPublicReviewsSummary([
        { _id: '1', rating: 5, text: 'Great mentoring experience in live sessions.', status: 'approved', userId: { name: 'Asha P' } },
        { _id: '2', rating: 4, text: 'Very solid system design walkthrough today.', status: 'approved', userId: { name: 'Karan M' } },
        { _id: '3', rating: 4, text: 'Clear explanation of React performance profiling.', status: 'approved', userId: { name: 'Neha S' } },
        { _id: '4', rating: 1, text: 'Pending must be ignored.', status: 'pending', userId: { name: 'Bad P' } },
        { _id: '5', rating: 1, text: 'Rejected must be ignored.', status: 'rejected', userId: { name: 'Bad R' } },
      ]);
      assert.strictEqual(summary.approvedCount, 3);
      assert.strictEqual(summary.averageRating, 4.3);
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('aggregate is called ONCE per getExpertsFor run for N experts', async () => {
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const docs = [
      makeExpertDoc('ramkumar', 'Ramkumar Khubchandani'),
      makeExpertDoc('arpita', 'Arpita Padasali'),
      makeExpertDoc('neha-dev', 'Neha Kulkarni'),
    ];
    const aggregateCalls = [];
    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : docs),
      findOne: async () => null,
      aggregate: async (pipeline) => {
        aggregateCalls.push(pipeline);
        return [
          { _id: 'ramkumar', count: 2, avg: 5 },
          { _id: 'neha-dev', count: 1, avg: 4 },
        ];
      },
    };

    try {
      const experts = await expertsMod.getExpertsFor({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      assert.strictEqual(experts.length, 3);
      assert.strictEqual(aggregateCalls.length, 1, 'Expected exactly ONE ExpertReview.aggregate call for all experts');
      const inSlugs = aggregateCalls[0][0].$match.expertSlug.$in;
      assert.ok(inSlugs.includes('ramkumar') && inSlugs.includes('arpita') && inSlugs.includes('neha-dev'));
      assert.strictEqual(experts.find((e) => e.slug === 'ramkumar').reviewCount, 2);
      assert.strictEqual(experts.find((e) => e.slug === 'arpita').reviewCount, 0);
      assert.strictEqual(experts.find((e) => e.slug === 'neha-dev').averageRating, 4);
    } finally {
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });

  test('Google rating line appears ONLY for slugs in GOOGLE_RATINGS with "on Google" and proper link attributes', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const prevFlag = process.env.EXPERTS_MATCHING_ENABLED;
    const prevNodeEnv = process.env.NODE_ENV;
    const prevGoogleUrl = googleRatingsMod.GOOGLE_RATINGS.ramkumar.url;
    process.env.EXPERTS_MATCHING_ENABLED = 'true';
    process.env.NODE_ENV = 'development';

    const ramDoc = makeExpertDoc('ramkumar', 'Ramkumar Khubchandani');
    const arpitaDoc = makeExpertDoc('arpita', 'Arpita Padasali');

    globalThis.__mockExpertsDb = {
      connect: async () => ({}),
      find: async (q) => (q._id ? [] : [ramDoc, arpitaDoc]),
      findOne: async () => null,
      aggregate: async () => [],
    };

    try {
      // With URL set -> renders link with target="_blank" rel="noopener noreferrer nofollow"
      googleRatingsMod.GOOGLE_RATINGS.ramkumar.url = 'https://share.google/3mpLWkHvvZfR1aPHj';
      const elWithUrl = await matchedSectionMod.default({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      const htmlWithUrl = renderToStaticMarkup(elWithUrl);
      assert.ok(htmlWithUrl.includes('5.0 on Google · 34 reviews'));
      assert.ok(htmlWithUrl.includes('rel="noopener noreferrer nofollow"'));
      assert.ok(htmlWithUrl.includes('target="_blank"'));
      assert.ok(htmlWithUrl.includes('https://share.google/3mpLWkHvvZfR1aPHj'));

      // Count occurrences: only ONE "on Google" line (for ramkumar, NOT arpita)
      assert.strictEqual(htmlWithUrl.split('on Google').length - 1, 1);

      // With empty URL -> renders text without Google anchor tag
      googleRatingsMod.GOOGLE_RATINGS.ramkumar.url = '';
      const elNoUrl = await matchedSectionMod.default({ skillId: 'react', locationId: 'pune', intent: 'mentor' });
      const htmlNoUrl = renderToStaticMarkup(elNoUrl);
      assert.ok(htmlNoUrl.includes('5.0 on Google · 34 reviews'));
      assert.ok(!htmlNoUrl.includes('share.google'));
      assert.ok(!htmlNoUrl.includes('nofollow'));
    } finally {
      googleRatingsMod.GOOGLE_RATINGS.ramkumar.url = prevGoogleUrl;
      delete globalThis.__mockExpertsDb;
      if (prevFlag === undefined) delete process.env.EXPERTS_MATCHING_ENABLED;
      else process.env.EXPERTS_MATCHING_ENABLED = prevFlag;
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
    }
  });
});

// =========================================================================
// 30. Playwright Multi-Language Content, Byte-Identical Non-Playwright Pages & Sitemap
// =========================================================================
describe('30. Playwright Multi-Language Content, Byte-Identical Non-Playwright Pages & Sitemap', () => {
  let mentorSeoPageMod;
  let seoContentMod;

  before(async () => {
    const { register } = await import('node:module');
    const path = await import('node:path');
    const { pathToFileURL } = await import('node:url');
    const rootDir = process.cwd();

    const loaderCode = `
      import fs from 'node:fs';
      import path from 'node:path';
      import { createRequire } from 'node:module';
      import { fileURLToPath, pathToFileURL } from 'node:url';

      const root = ${JSON.stringify(rootDir)};
      const require = createRequire(pathToFileURL(path.join(root, 'package.json')).href);
      const Babel = require('@babel/standalone');

      const STUB_MODS = new Set([
        '../Header',
        '../Footer',
        './MentorshipModalTrigger',
        './ReviewMarquee',
        '../public/ProofStrip',
        '../public/GoogleRatingLine',
        '../../components/experts/MatchedExpertsSection',
      ]);

      export async function resolve(specifier, context, nextResolve) {
        const parent = context.parentURL || '';
        const isSuite30 =
          parent.includes('?suite=30') ||
          decodeURIComponent(parent).includes('/app/mentors/[slug]/page.js') ||
          parent.includes('/components/mentorship/MentorshipLanding.js');

        if (isSuite30) {
          if (specifier === 'next/link') return { shortCircuit: true, url: 'mock-pw-30://link' };
          if (specifier === 'next/dynamic') return { shortCircuit: true, url: 'mock-pw-30://dynamic' };
          if (specifier === 'next/navigation') return { shortCircuit: true, url: 'mock-pw-30://nav' };
          if (specifier === 'lucide-react') return { shortCircuit: true, url: 'mock-pw-30://lucide' };
          if (STUB_MODS.has(specifier)) return { shortCircuit: true, url: 'mock-pw-30://stub' };

          if (specifier.startsWith('@/')) {
            const target = path.resolve(root, specifier.slice(2));
            for (const c of [target, target + '.js', target + '.jsx']) {
              if (fs.existsSync(c)) return { shortCircuit: true, url: pathToFileURL(c).href + '?suite=30' };
            }
          }
          if (specifier.startsWith('.') && parent.startsWith('file:')) {
            const pf = fileURLToPath(parent.split('?')[0]);
            const base = path.resolve(path.dirname(pf), specifier);
            for (const c of [base, base + '.js', base + '.jsx']) {
              if (fs.existsSync(c) && fs.statSync(c).isFile()) {
                return { shortCircuit: true, url: pathToFileURL(c).href + '?suite=30' };
              }
            }
          }
        }
        return nextResolve(specifier, context);
      }

      export async function load(url, context, nextLoad) {
        if (url === 'mock-pw-30://link') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function Link({ href, children, prefetch, ...rest }) { return { $$typeof: Symbol.for("react.transitional.element"), type: "a", key: null, props: { href, children, ...rest } }; }',
          };
        }
        if (url === 'mock-pw-30://dynamic') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export default function dynamic(loader, opts) { return function DynamicStub(props) { return opts?.loading ? opts.loading() : null; }; }',
          };
        }
        if (url === 'mock-pw-30://nav') {
          return { shortCircuit: true, format: 'module', source: 'export function notFound() { throw new Error("NOT_FOUND"); }' };
        }
        if (url === 'mock-pw-30://lucide') {
          const icons = ["ArrowRight","Code","Users","Zap","Globe","MessageSquare","Sparkles","MapPin","Compass","Briefcase","Trophy","ExternalLink"];
          return {
            shortCircuit: true,
            format: 'module',
            source: 'const I = (p) => null; ' + icons.map(n => 'export const ' + n + ' = I;').join(' '),
          };
        }
        if (url === 'mock-pw-30://stub') {
          return {
            shortCircuit: true,
            format: 'module',
            source: 'export function Header() { return null; } export function Footer() { return null; } export default function Stub({ children }) { return children || null; }',
          };
        }

        if (url.startsWith('file:') && !url.includes('node_modules') && url.includes('?suite=30')) {
          const cleanUrl = url.split('?')[0];
          const filePath = fileURLToPath(cleanUrl);
          if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
            const src = fs.readFileSync(filePath, 'utf8');
            const out = Babel.transform(src, { presets: [['react', { runtime: 'automatic' }]] });
            return { shortCircuit: true, format: 'module', source: out.code };
          }
        }
        return nextLoad(url, context);
      }
    `;
    register('data:text/javascript,' + encodeURIComponent(loaderCode));
    mentorSeoPageMod = await import(pathToFileURL(path.join(rootDir, 'app/mentors/[slug]/page.js')).href + '?suite=30');
    seoContentMod = await import('../app/lib/seo-content.js');
  });

  test('seo-content fixes "playwight" typo and defines TypeScript, Python, Java stacks with verified code and no fees/Emtec', async () => {
    const fs = await import('node:fs');
    const raw = fs.readFileSync('app/lib/seo-content.js', 'utf8');
    assert.ok(!raw.includes('playwight'), 'Typo "playwight" must be fixed');
    assert.ok(raw.includes('Configure Playwright config for parallel execution'));

    const pw = seoContentMod.SKILL_CONTENT.playwright;
    assert.strictEqual(Array.isArray(pw.stacks), true);
    assert.strictEqual(pw.stacks.length, 3);
    assert.deepStrictEqual(pw.stacks.map((s) => s.id), ['typescript', 'python', 'java']);

    for (const stack of pw.stacks) {
      assert.strictEqual(stack.topics.length, 4, `${stack.id} must have 4 topics`);
      const lines = stack.snippet.split('\n');
      assert.ok(lines.length <= 8, `${stack.id} snippet must be <= 8 lines, got ${lines.length}`);
      assert.ok(typeof stack.summary === 'string' && stack.summary.length > 20);
      assert.ok(typeof stack.bestFor === 'string' && stack.bestFor.length > 10);
    }

    const combinedNewText = JSON.stringify({ stacks: pw.stacks, extraFaqs: pw.extraFaqs });
    for (const banned of ['Emtec', 'emtec', '$', '₹']) {
      assert.ok(!combinedNewText.includes(banned), `Banned token ${banned} found in Playwright additions`);
    }
    assert.ok(!/\bfee\b/i.test(combinedNewText), 'No mention of fee allowed in Playwright additions');

    // Exact facts checks
    const ts = pw.stacks.find((s) => s.id === 'typescript');
    assert.ok(ts.snippet.includes("import { test, expect } from '@playwright/test'"));
    assert.ok(ts.summary.includes('@playwright/test') && ts.summary.includes('fixtures') && ts.summary.includes('parallel workers') && ts.summary.includes('trace viewer') && ts.summary.includes('Codegen'));

    const py = pw.stacks.find((s) => s.id === 'python');
    assert.ok(py.summary.includes('pytest-playwright') && py.summary.includes('pip install pytest-playwright') && py.summary.includes('playwright install') && py.summary.includes('page fixture'));
    assert.ok(py.snippet.includes('from playwright.sync_api import Page, expect'));
    assert.ok(py.snippet.includes('name="Sign in"'));
    assert.ok(py.snippet.includes('name="Dashboard"'));
    assert.ok(py.snippet.includes('.to_be_visible()'));
    assert.ok(!py.snippet.includes('{') && !py.snippet.includes('}'), 'Python snippet must contain no { or }');

    const jv = pw.stacks.find((s) => s.id === 'java');
    assert.ok(jv.summary.includes('Playwright.create()') && jv.summary.includes('Browser') && jv.summary.includes('BrowserContext') && jv.summary.includes('Page') && jv.summary.includes('JUnit 5') && jv.summary.includes('Maven'));
    assert.ok(jv.summary.includes('one Playwright instance per thread'));
    assert.ok(jv.snippet.includes('Playwright.create()'));
  });

  test('Playwright mentor pages render "Playwright by language", timezone city line, training links, and identical JSON-LD/visible extra FAQs', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const html = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'playwright-mentors-in-pune' } }));
    const decodeHtml = (s) =>
      s
        .replace(/&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
    const decodedHtml = decodeHtml(html);

    // Section placement: after Technical Interview Prep and before Frequently Asked Questions
    const prepIdx = html.indexOf('Technical Interview Prep');
    const sectionIdx = html.indexOf('Playwright by language');
    const faqIdx = html.indexOf('Frequently Asked Questions');
    assert.ok(prepIdx > -1 && sectionIdx > prepIdx && faqIdx > sectionIdx, 'Playwright by language must appear after existing content and before FAQ');

    // Check rendered Playwright-only section has no banned words/symbols
    const playwrightSectionSlice = decodedHtml.slice(sectionIdx, faqIdx);
    for (const banned of ['Emtec', 'emtec', '$', '₹']) {
      assert.ok(!playwrightSectionSlice.includes(banned), `Banned token ${banned} in Playwright section`);
    }
    assert.ok(!/\bfee\b/i.test(playwrightSectionSlice));

    // City line reusing locationContent.techHubDescription first sentence
    const puneFirstSentence = seoContentMod.getLocationContent('pune', 'Pune').techHubDescription.match(/^[^.!?]+[.!?]/)[0];
    assert.ok(decodedHtml.includes(`Sessions for Pune are arranged in your timezone (${puneFirstSentence})`));

    // Scrollable mobile-safe <pre> snippets and all stack fields
    assert.ok(html.includes('overflow-x-auto'));
    for (const stack of seoContentMod.SKILL_CONTENT.playwright.stacks) {
      assert.ok(decodedHtml.includes(stack.summary));
      assert.ok(decodedHtml.includes(stack.bestFor));
      assert.ok(decodedHtml.includes(stack.snippet));
      for (const topic of stack.topics) {
        assert.ok(decodedHtml.includes(topic));
      }
    }

    // Structured training programs row with exact 3 links and nothing else
    const trainingRowMatch = html.match(/Structured training programs:<\/span>([\s\S]*?)<\/div>/);
    assert.ok(trainingRowMatch, 'Expected Structured training programs row');
    const rowHrefs = Array.from(trainingRowMatch[1].matchAll(/href="([^"]+)"/g)).map((m) => m[1]);
    assert.deepStrictEqual(rowHrefs, [
      '/training/playwright-typescript-training',
      '/training/playwright-java-training',
      '/training',
    ]);

    // Extract JSON-LD and check visible FAQ matches FAQPage JSON-LD text identically
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, 'Expected JSON-LD script on page');
    const ldData = JSON.parse(ldMatch[1]);
    const faqNode = ldData['@graph'].find((n) => n['@type'] === 'FAQPage');
    assert.ok(faqNode);

    const expectedExtraQuestions = [
      'Playwright with TypeScript or Python: which should I learn?',
      'Can I move from Selenium to Playwright?',
      'Do you teach Playwright with Java?',
    ];
    for (const qText of expectedExtraQuestions) {
      const ldItem = faqNode.mainEntity.find((item) => item.name === qText);
      assert.ok(ldItem, `Expected JSON-LD FAQ for "${qText}"`);
      assert.ok(decodedHtml.includes(`>${qText}<`), `Expected visible FAQ heading for "${qText}"`);
      assert.ok(decodedHtml.includes(ldItem.acceptedAnswer.text), `Expected matching visible answer for "${qText}"`);
    }
  });

  test('non-Playwright, non-training-mapped skill pages render without Playwright or training-row content', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');

    for (const slug of ['java-mentors-in-online', 'vue-mentors-in-london', 'angular-mentors-in-pune']) {
      const html = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug } }));
      assert.ok(!html.includes('Playwright by language'));
      assert.ok(!html.includes('Structured training programs'));
      assert.ok(!html.includes('Playwright with TypeScript or Python: which should I learn?'));
    }
  });
});

// =========================================================================
// 31. Training Links Helper & Indexable Mentor Page Links Row
// =========================================================================
describe('31. Training Links Helper & Indexable Mentor Page Links Row', () => {
  let trainingLinksMod;
  let mentorSeoPageMod;

  before(async () => {
    const path = await import('node:path');
    const { pathToFileURL } = await import('node:url');
    trainingLinksMod = await import('../app/lib/training-links.js');
    // Reuses ?suite=30 loader registered in Suite 30
    mentorSeoPageMod = await import(pathToFileURL(path.join(process.cwd(), 'app/mentors/[slug]/page.js')).href + '?suite=30');
  });

  test('getTrainingLinksForSkill maps all supported skills accurately with max 3 links and no query strings', () => {
    for (const id of ['react', 'nextjs', 'redux', 'zustand']) {
      const links = trainingLinksMod.getTrainingLinksForSkill(id);
      assert.deepStrictEqual(links, [
        { href: '/training/react-training', label: 'React Training: 1:1 and group' },
        { href: '/training', label: 'All training programs' },
      ]);
      assert.ok(links.length <= 3);
      assert.ok(links.every((l) => !l.href.includes('?')));
    }

    for (const id of ['node', 'mongodb', 'fullstack', 'web-development', 'javascript', 'typescript']) {
      const links = trainingLinksMod.getTrainingLinksForSkill(id);
      assert.deepStrictEqual(links, [
        { href: '/training/full-stack-mern-training', label: 'Full Stack MERN Training: 1:1 and group' },
        { href: '/training', label: 'All training programs' },
      ]);
      assert.ok(links.length <= 3);
      assert.ok(links.every((l) => !l.href.includes('?')));
    }

    const pwLinks = trainingLinksMod.getTrainingLinksForSkill('playwright');
    assert.deepStrictEqual(pwLinks, [
      { href: '/training/playwright-typescript-training', label: 'Playwright with TypeScript Training' },
      { href: '/training/playwright-java-training', label: 'Playwright with Java Training' },
      { href: '/training', label: 'All training programs' },
    ]);
    assert.ok(pwLinks.length <= 3);
    assert.ok(pwLinks.every((l) => !l.href.includes('?')));

    const pyLinks = trainingLinksMod.getTrainingLinksForSkill('python');
    assert.deepStrictEqual(pyLinks, [
      { href: '/training/python-fastapi-training', label: 'Python and FastAPI Training: 1:1' },
      { href: '/training', label: 'All training programs' },
    ]);
    assert.ok(pyLinks.length <= 3);
    assert.ok(pyLinks.every((l) => !l.href.includes('?')));

    for (const other of ['ai', 'django', 'java', 'aws', 'rust', '', null, undefined]) {
      assert.deepStrictEqual(trainingLinksMod.getTrainingLinksForSkill(other), []);
    }
  });

  test('indexable react, node, python, and playwright pages render exact training row once with data-source and prefetch={false}', async () => {
    const fs = await import('node:fs');
    const { renderToStaticMarkup } = await import('react-dom/server');

    const landingSrc = fs.readFileSync('app/components/mentorship/MentorshipLanding.js', 'utf8');
    assert.ok(landingSrc.includes('prefetch={false}'));
    assert.ok(landingSrc.includes('data-source={`mentor-page:${skill.id}`}'));

    // 1. React page (indexable)
    const reactHtml = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'react-mentors-in-london' } }));
    assert.strictEqual(reactHtml.split('Structured training programs:').length - 1, 1);
    assert.ok(reactHtml.indexOf('Technical Interview Prep') < reactHtml.indexOf('Structured training programs:'));
    assert.ok(reactHtml.indexOf('Structured training programs:') < reactHtml.indexOf('Frequently Asked Questions'));
    assert.ok(reactHtml.includes('href="/training/react-training"'));
    assert.ok(reactHtml.includes('href="/training"'));
    assert.ok(reactHtml.includes('data-source="mentor-page:react"'));
    assert.ok(!reactHtml.includes('/training/react-training?'));
    assert.ok(!reactHtml.includes('/training/python-fastapi-training'));

    // 2. Node page (indexable)
    const nodeHtml = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'node-mentors-in-pune' } }));
    assert.strictEqual(nodeHtml.split('Structured training programs:').length - 1, 1);
    assert.ok(nodeHtml.includes('href="/training/full-stack-mern-training"'));
    assert.ok(nodeHtml.includes('href="/training"'));
    assert.ok(nodeHtml.includes('data-source="mentor-page:node"'));
    assert.ok(!nodeHtml.includes('/training/python-fastapi-training'));

    // 3. Python page (indexable) -> links /training/python-fastapi-training
    const pythonHtml = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'python-mentors-in-online' } }));
    assert.strictEqual(pythonHtml.split('Structured training programs:').length - 1, 1);
    assert.ok(pythonHtml.includes('href="/training/python-fastapi-training"'));
    assert.ok(pythonHtml.includes('Python and FastAPI Training: 1:1'));
    assert.ok(pythonHtml.includes('href="/training"'));
    assert.ok(pythonHtml.includes('All training programs'));
    assert.ok(pythonHtml.includes('data-source="mentor-page:python"'));

    // 4. Playwright page (indexable) -> single row, not duplicated
    const pwHtml = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'playwright-mentors-in-pune' } }));
    assert.strictEqual(pwHtml.split('Structured training programs:').length - 1, 1, 'Playwright page must not duplicate training row');
    assert.ok(pwHtml.includes('href="/training/playwright-typescript-training"'));
    assert.ok(pwHtml.includes('href="/training/playwright-java-training"'));
    assert.ok(pwHtml.includes('href="/training"'));
    assert.ok(pwHtml.includes('data-source="mentor-page:playwright"'));
    assert.ok(pwHtml.includes('All training programs'));
    assert.ok(!pwHtml.includes('/training/python-fastapi-training'));
  });

  test('unmapped skills and non-indexable/fallback pages render NO training row', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');

    // Unmapped skill (java)
    const javaHtml = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: 'java-mentors-in-online' } }));
    assert.ok(!javaHtml.includes('Structured training programs'));
    assert.ok(!javaHtml.includes('data-source="mentor-page:'));

    // Fallback skill (rust) and fallback location (cairo -> robots noindex)
    for (const noindexSlug of ['rust-mentors-in-pune', 'react-mentors-in-cairo', 'playwright-mentors-in-cairo', 'python-mentors-in-cairo']) {
      const meta = await mentorSeoPageMod.generateMetadata({ params: { slug: noindexSlug } });
      assert.strictEqual(meta.robots?.index, false, `${noindexSlug} must be noindex`);
      const html = renderToStaticMarkup(mentorSeoPageMod.default({ params: { slug: noindexSlug } }));
      assert.ok(!html.includes('Structured training programs'), `${noindexSlug} must not render training links row`);
    }
  });
});
