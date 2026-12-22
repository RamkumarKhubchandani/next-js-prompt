import React from "react";
import { Star, ShieldCheck, ExternalLink, MessageSquare } from "lucide-react";
import { REVIEW_MIN_COUNT_FOR_AVERAGE } from "@/app/lib/expert-reviews";
import { GOOGLE_RATINGS } from "@/app/lib/google-ratings";
import WriteReviewButton from "./WriteReviewButton";

export default function StudentReviewsBlock({
  expertSlug,
  expertName,
  approvedCount = 0,
  averageRating = null,
  reviews = [],
  googleReviewsUrl = "",
}) {
  const showAverage =
    approvedCount >= REVIEW_MIN_COUNT_FOR_AVERAGE &&
    typeof averageRating === "number" &&
    averageRating > 0;
  const googleRating = GOOGLE_RATINGS[expertSlug];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Student reviews
            </h2>
            {showAverage ? (
              <div className="flex items-center gap-2 mt-1">
                <div
                  className="flex items-center gap-0.5"
                  role="img"
                  aria-label={`Average rating ${averageRating.toFixed(1)} out of 5 from ${approvedCount} ${approvedCount === 1 ? "review" : "reviews"}`}
                >
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <Star
                      key={starIdx}
                      aria-hidden="true"
                      className={`w-4 h-4 ${
                        starIdx <= Math.round(averageRating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {`${averageRating.toFixed(1)} (${approvedCount} ${approvedCount === 1 ? "review" : "reviews"})`}
                </span>
              </div>
            ) : null}
            {googleRating && (
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" aria-hidden="true" />
                {googleRating.url ? (
                  <a
                    href={googleRating.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="font-semibold hover:text-emerald-600 dark:hover:text-emerald-400 underline-offset-2 hover:underline transition-colors"
                  >
                    {`${googleRating.rating.toFixed(1)} on Google · ${googleRating.count} ${googleRating.count === 1 ? "review" : "reviews"}`}
                  </a>
                ) : (
                  <span className="font-semibold">
                    {`${googleRating.rating.toFixed(1)} on Google · ${googleRating.count} ${googleRating.count === 1 ? "review" : "reviews"}`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {googleReviewsUrl && (
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs sm:text-sm transition"
            >
              <span>Read reviews on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <WriteReviewButton expertSlug={expertSlug} expertName={expertName} />
        </div>
      </div>

      {approvedCount === 0 || reviews.length === 0 ? (
        <div className="py-8 px-6 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
          <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400">
            No reviews yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {review.reviewerName}
                  </span>
                  {review.verifiedStudent && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Verified student</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx <= Number(review.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300 dark:text-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                  {review.createdAt && (
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(review.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                {review.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
