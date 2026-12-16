import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/lib/auth';
import dbConnect from '@/app/lib/mongodb';
import MentorApplication from '@/app/models/MentorApplication';
import ExpertReview from '@/app/models/ExpertReview';
import User from '@/app/models/User';
import {
  REVIEW_MIN_COUNT_FOR_AVERAGE,
  REVIEW_RATE_LIMIT_PER_HOUR,
  REVIEWS_PAGE_SIZE,
  isOwnExpertProfile,
  toPublicReview,
  validateReviewInput,
} from '@/app/lib/expert-reviews';

export async function GET(req, { params }) {
  try {
    const { slug } = await params;
    const cleanSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
    if (!cleanSlug) {
      return NextResponse.json({ error: 'Missing expert slug.' }, { status: 400 });
    }

    const { searchParams } = new URL(req.url);
    const rawPage = Number(searchParams.get('page') || 1);
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

    await dbConnect();

    const filter = { expertSlug: cleanSlug, status: 'approved' };

    const [docs, allRatings] = await Promise.all([
      ExpertReview.find(filter)
        .populate({ path: 'userId', model: User, select: 'name' })
        .sort({ approvedAt: -1, createdAt: -1 })
        .skip((page - 1) * REVIEWS_PAGE_SIZE)
        .limit(REVIEWS_PAGE_SIZE)
        .lean(),
      ExpertReview.find(filter).select('rating').lean(),
    ]);

    const approvedCount = Array.isArray(allRatings) ? allRatings.length : 0;
    let averageRating = null;
    if (approvedCount >= REVIEW_MIN_COUNT_FOR_AVERAGE) {
      const sum = allRatings.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
      averageRating = Math.round((sum / approvedCount) * 10) / 10;
    }

    const reviews = (docs || []).map(toPublicReview).filter(Boolean);
    const totalPages = Math.max(1, Math.ceil(approvedCount / REVIEWS_PAGE_SIZE));

    return NextResponse.json({
      reviews,
      approvedCount,
      averageRating,
      page,
      pageSize: REVIEWS_PAGE_SIZE,
      totalPages,
    });
  } catch (err) {
    console.error('GET /api/experts/[slug]/reviews error:', err);
    return NextResponse.json({ error: 'Failed to load reviews.' }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required to submit a review.' }, { status: 401 });
    }

    const { slug } = await params;
    const cleanSlug = typeof slug === 'string' ? slug.trim().toLowerCase() : '';
    if (!cleanSlug) {
      return NextResponse.json({ error: 'Missing expert slug.' }, { status: 400 });
    }

    await dbConnect();

    const expert = await MentorApplication.findOne({
      slug: cleanSlug,
      status: { $nin: ['hidden', 'rejected'] },
      published: { $ne: null },
    })
      .populate({ path: 'userId', model: User, select: 'email' })
      .lean();

    if (!expert) {
      return NextResponse.json({ error: 'Expert profile not found.' }, { status: 404 });
    }

    if (isOwnExpertProfile({ sessionUser: session.user, expertApp: expert })) {
      return NextResponse.json({ error: 'You cannot review your own profile.' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const validation = validateReviewInput({
      rating: body?.rating,
      text: body?.text,
    });

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const existing = await ExpertReview.findOne({
      expertId: expert._id,
      userId: session.user.id,
    }).lean();

    if (existing) {
      return NextResponse.json({ error: 'You have already submitted a review for this mentor.' }, { status: 409 });
    }

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentSubmissions = await ExpertReview.countDocuments({
      userId: session.user.id,
      createdAt: { $gte: oneHourAgo },
    });

    if (recentSubmissions >= REVIEW_RATE_LIMIT_PER_HOUR) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait before submitting another review.' },
        { status: 429 }
      );
    }

    try {
      await ExpertReview.create({
        expertId: expert._id,
        expertSlug: expert.slug || cleanSlug,
        userId: session.user.id,
        rating: validation.rating,
        text: validation.text,
        status: 'pending',
        verifiedStudent: false,
      });
    } catch (createErr) {
      if (createErr?.code === 11000) {
        return NextResponse.json({ error: 'You have already submitted a review for this mentor.' }, { status: 409 });
      }
      throw createErr;
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thanks, your review will appear after moderation',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/experts/[slug]/reviews error:', err);
    return NextResponse.json({ error: 'Failed to submit review.' }, { status: 500 });
  }
}
