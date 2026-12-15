"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Check,
  X,
  Star,
  ShieldCheck,
  MessageSquare,
  ExternalLink,
  Loader2,
} from "lucide-react";

const STATUS_TABS = [
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
  { id: "all", label: "All" },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [counts, setCounts] = useState({});
  const [filter, setFilter] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [notesById, setNotesById] = useState({});
  const [verifiedById, setVerifiedById] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    fetchReviews();
  }, [filter]);

  const fetchReviews = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/reviews?status=${filter}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to load reviews.");
        setReviews([]);
        return;
      }
      const list = data.reviews || [];
      setReviews(list);
      if (data.counts) setCounts(data.counts);

      const nextNotes = {};
      const nextVerified = {};
      for (const r of list) {
        nextNotes[r._id] = r.adminNote || "";
        nextVerified[r._id] = Boolean(r.verifiedStudent);
      }
      setNotesById(nextNotes);
      setVerifiedById(nextVerified);
    } catch (err) {
      setError("Network error while loading reviews.");
    } finally {
      setLoading(false);
    }
  };

  const handleModerate = async (reviewId, nextStatus) => {
    setBusyId(reviewId);
    setError("");
    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: nextStatus,
          verifiedStudent: Boolean(verifiedById[reviewId]),
          adminNote: notesById[reviewId] || "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update review.");
        return;
      }
      await fetchReviews();
    } catch (err) {
      setError("Network error while moderating review.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-36 sm:pt-40 px-6 sm:px-10 pb-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <MessageSquare className="w-7 h-7 text-emerald-400" />
              <span>Student Reviews Moderation</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Approve or reject student-submitted reviews and mark verified learners. Submitted ratings and text cannot be altered.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/mentors"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-semibold transition"
            >
              Manage Mentors
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-semibold transition"
            >
              ← Back to Admin Hub
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
                filter === tab.id
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <span>{tab.label}</span>
              {typeof counts[tab.id] === "number" && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    filter === tab.id
                      ? "bg-slate-950/20 text-slate-950"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {counts[tab.id]}
                </span>
              )}
            </button>
          ))}
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-950/50 border border-red-800 text-red-200 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="py-16 text-center bg-slate-900/50 rounded-2xl border border-slate-800 p-8">
            <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-300">No reviews in this queue</h3>
            <p className="text-xs text-slate-500 mt-1">
              Student reviews will show up here for approval before appearing on expert profiles.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((rev) => {
              const isBusy = busyId === rev._id;
              const expertName = rev.expertId?.displayName || rev.expertSlug;
              const expertSlug = rev.expertId?.slug || rev.expertSlug;
              const reviewerName = rev.userId?.name || "Student";
              const reviewerEmail = rev.userId?.email || "";

              return (
                <div
                  key={rev._id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-md"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-bold text-white">{reviewerName}</span>
                        {reviewerEmail && (
                          <span className="text-xs text-slate-400">{reviewerEmail}</span>
                        )}
                        <span
                          className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
                            rev.status === "approved"
                              ? "bg-emerald-950 text-emerald-300 border-emerald-800"
                              : rev.status === "rejected"
                                ? "bg-red-950 text-red-300 border-red-800"
                                : "bg-amber-950 text-amber-300 border-amber-800"
                          }`}
                        >
                          {rev.status}
                        </span>
                      </div>

                      <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3">
                        <span>
                          Mentor:{" "}
                          <Link
                            href={`/experts/${expertSlug}`}
                            target="_blank"
                            className="text-emerald-400 hover:underline inline-flex items-center gap-1 font-semibold"
                          >
                            <span>{expertName}</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </span>
                        <span>
                          • Submitted:{" "}
                          {rev.createdAt ? new Date(rev.createdAt).toLocaleString() : ""}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 shrink-0">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx <= Number(rev.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-700"
                          }`}
                        />
                      ))}
                      <span className="text-xs font-bold text-slate-200 ml-1">
                        {rev.rating}/5
                      </span>
                    </div>
                  </div>

                  {/* Read-only review text */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {rev.text}
                  </div>

                  {/* Moderation controls */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center pt-2 border-t border-slate-800">
                    <label className="lg:col-span-3 flex items-center gap-2 text-xs text-slate-300 font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(verifiedById[rev._id])}
                        onChange={(e) =>
                          setVerifiedById((prev) => ({
                            ...prev,
                            [rev._id]: e.target.checked,
                          }))
                        }
                        className="rounded border-slate-700 bg-slate-950 text-emerald-500 focus:ring-emerald-500"
                      />
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Verified student</span>
                    </label>

                    <div className="lg:col-span-5">
                      <input
                        type="text"
                        value={notesById[rev._id] || ""}
                        onChange={(e) =>
                          setNotesById((prev) => ({
                            ...prev,
                            [rev._id]: e.target.value,
                          }))
                        }
                        placeholder="Optional internal admin note..."
                        maxLength={500}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-emerald-500 outline-none"
                      />
                    </div>

                    <div className="lg:col-span-4 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleModerate(rev._id, "approved")}
                        className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition flex items-center gap-1.5 disabled:opacity-60"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleModerate(rev._id, "rejected")}
                        className="px-3.5 py-2 bg-red-950/60 hover:bg-red-900 text-red-200 border border-red-800 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 disabled:opacity-60"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
