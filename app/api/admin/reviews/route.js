import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/lib/auth';
import { requireAdmin, adminOnly } from '@/app/lib/requireAdmin';
import dbConnect from '@/app/lib/mongodb';
import ExpertReview from '@/app/models/ExpertReview';
import MentorApplication from '@/app/models/MentorApplication';
import User from '@/app/models/User';

const ALLOWED_STATUS_FILTERS = ['pending', 'approved', 'rejected', 'all'];

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminSession = await requireAdmin(session);
    if (!adminSession) {
      return adminOnly();
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const requestedStatus = searchParams.get('status') || 'pending';
    const statusFilter = ALLOWED_STATUS_FILTERS.includes(requestedStatus) ? requestedStatus : 'pending';
    const query = statusFilter === 'all' ? {} : { status: statusFilter };

    const [reviews, counts] = await Promise.all([
      ExpertReview.find(query)
        .populate({ path: 'expertId', model: MentorApplication, select: 'displayName slug' })
        .populate({ path: 'userId', model: User, select: 'name email' })
        .sort({ createdAt: -1 })
        .lean(),
      Promise.all([
        ExpertReview.countDocuments({ status: 'pending' }),
        ExpertReview.countDocuments({ status: 'approved' }),
        ExpertReview.countDocuments({ status: 'rejected' }),
        ExpertReview.countDocuments({}),
      ]).then(([pending, approved, rejected, all]) => ({
        pending,
        approved,
        rejected,
        all,
      })),
    ]);

    return NextResponse.json({ reviews, counts });
  } catch (err) {
    console.error('GET /api/admin/reviews error:', err);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
