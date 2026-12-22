import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/lib/auth';
import { requireAdmin, adminOnly } from '@/app/lib/requireAdmin';
import dbConnect from '@/app/lib/mongodb';
import ExpertReview from '@/app/models/ExpertReview';
import { isValidObjectId, revalidateExpertProfilePath } from '@/app/lib/experts';

const ALLOWED_MODERATION_STATUSES = ['approved', 'rejected'];

export async function PATCH(req, { params }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminSession = await requireAdmin(session);
    if (!adminSession) {
      return adminOnly();
    }

    const { id } = await params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: 'Invalid review id.' }, { status: 400 });
    }

    const body = await req.json().catch(() => ({}));
    const { status, verifiedStudent, adminNote } = body || {};

    if (status !== undefined && !ALLOWED_MODERATION_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Status must be 'approved' or 'rejected'." },
        { status: 400 }
      );
    }

    if (
      status === undefined &&
      typeof verifiedStudent !== 'boolean' &&
      adminNote === undefined
    ) {
      return NextResponse.json(
        { error: 'Provide status, verifiedStudent, or adminNote to update.' },
        { status: 400 }
      );
    }

    await dbConnect();

    const review = await ExpertReview.findById(id);
    if (!review) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    // Never modify rating, text, userId, expertId, or expertSlug from admin input
    if (status === 'approved') {
      review.status = 'approved';
      review.approvedAt = review.approvedAt || new Date();
    } else if (status === 'rejected') {
      review.status = 'rejected';
      review.approvedAt = null;
    }

    if (typeof verifiedStudent === 'boolean') {
      review.verifiedStudent = verifiedStudent;
    }

    if (adminNote !== undefined) {
      review.adminNote = String(adminNote || '').trim().slice(0, 500);
    }

    await review.save();

    if (review.expertSlug) {
      await revalidateExpertProfilePath(review.expertSlug);
    }

    try {
      const nextCache = await import('next/cache');
      if (nextCache && typeof nextCache.revalidateTag === 'function') {
        nextCache.revalidateTag('experts:reviews');
      }
    } catch (tagErr) {
      console.warn('revalidate experts:reviews tag warning:', tagErr?.message || tagErr);
    }

    return NextResponse.json({ success: true, review });
  } catch (err) {
    console.error('PATCH /api/admin/reviews/[id] error:', err);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
