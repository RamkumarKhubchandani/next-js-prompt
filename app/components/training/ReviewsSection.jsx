import React from 'react';
import { ExternalLink } from 'lucide-react';
import ReviewMarquee from '../mentorship/ReviewMarquee';

export function normalizeGoogleReviews(rawData) {
  if (Array.isArray(rawData)) return rawData;
  if (rawData && Array.isArray(rawData.reviews)) return rawData.reviews;
  return [];
}

export default function ReviewsSection({ reviewsData, googleProfileUrl }) {
  const reviews = normalizeGoogleReviews(reviewsData).filter(
    (r) => r && r.name && r.text
  );
  const profileUrl = typeof googleProfileUrl === 'string' ? googleProfileUrl.trim() : '';

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-900/70 border-b border-slate-200 dark:border-dark-800 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Google Reviews
          </h2>

          {reviews.length === 0 ? (
            <div className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-8 max-w-lg mx-auto shadow-sm space-y-4">
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                34 reviews, 5.0 on Google
              </p>
              {profileUrl && (
                <div>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 dark:bg-brand-primary dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-sm transition-colors"
                  >
                    <span>View Google Profile</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                34 reviews, 5.0 on Google
              </p>
              {profileUrl && (
                <div>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-dark-700 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:border-brand-primary transition-colors"
                  >
                    <span>View Google Profile</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {reviews.length > 0 && (
          <div className="mt-10">
            <ReviewMarquee>
              {reviews.map((rev, idx) => (
                <article
                  key={`${rev.name}-${idx}`}
                  className="w-80 sm:w-96 shrink-0 bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-2xl p-6 text-left shadow-sm flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-dark-700 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{rev.name}</p>
                      {rev.skill && (
                        <p className="text-slate-500 dark:text-slate-400">{rev.skill}</p>
                      )}
                    </div>
                    <div className="text-right text-slate-500 dark:text-slate-400">
                      {rev.rating && <span className="font-bold text-amber-500">{rev.rating}/5</span>}
                      {rev.date && <p>{rev.date}</p>}
                    </div>
                  </div>
                </article>
              ))}
            </ReviewMarquee>
          </div>
        )}
      </div>
    </section>
  );
}
