import mongoose from 'mongoose';

const expertReviewSchema = new mongoose.Schema(
  {
    expertId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MentorApplication',
      required: true,
    },
    expertSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      validate: {
        validator: Number.isInteger,
        message: 'Rating must be an integer between 1 and 5.',
      },
    },
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 30,
      maxlength: 800,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    verifiedStudent: {
      type: Boolean,
      default: false,
    },
    adminNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    approvedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: false }
);

// One review per user per expert
expertReviewSchema.index({ expertId: 1, userId: 1 }, { unique: true });
expertReviewSchema.index({ expertSlug: 1, status: 1 });
expertReviewSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.ExpertReview || mongoose.model('ExpertReview', expertReviewSchema);
