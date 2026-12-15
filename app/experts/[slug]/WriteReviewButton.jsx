"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Star, X, Loader2, CheckCircle2, AlertCircle, MessageSquarePlus } from "lucide-react";
import { safeCallbackUrl } from "@/app/lib/safe-redirect";

export default function WriteReviewButton({ expertSlug, expertName }) {
  const { status: authStatus } = useSession();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleOpenClick = () => {
    if (authStatus !== "authenticated") {
      const target = safeCallbackUrl(`/experts/${expertSlug}`, "/experts");
      router.push(`/login?callbackUrl=${encodeURIComponent(target)}`);
      return;
    }
    setError("");
    setSuccessMsg("");
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    setSuccessMsg("");

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setError("Please select a star rating from 1 to 5.");
      return;
    }
    if (text.trim().length < 30) {
      setError("Please write at least 30 characters describing your experience.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/experts/${encodeURIComponent(expertSlug)}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, text }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not submit your review.");
        return;
      }
      setSuccessMsg(data.message || "Thanks, your review will appear after moderation");
      setRating(0);
      setText("");
    } catch {
      setError("Network error while submitting your review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpenClick}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition shadow-xs shrink-0"
      >
        <MessageSquarePlus className="w-4 h-4" />
        <span>Write a review</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Write a review for ${expertName}`}
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Write a review for {expertName}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Reviews are moderated before appearing publicly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close review modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {successMsg ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-3 px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5`}
                        className="p-1 rounded-lg hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            starValue <= rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300 dark:text-slate-700"
                          }`}
                        />
                      </button>
                    ))}
                    {rating > 0 && (
                      <span className="ml-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                        {rating} / 5
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="student-review-text"
                      className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                    >
                      Your Experience
                    </label>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {text.trim().length} / 800 chars (min 30)
                    </span>
                  </div>
                  <textarea
                    id="student-review-text"
                    rows={4}
                    maxLength={800}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Share how sessions helped with your project, debugging, or interview prep..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 outline-none"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-2 disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{submitting ? "Submitting..." : "Submit review"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
