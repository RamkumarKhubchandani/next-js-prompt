"use client";

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { TRAINING_TIMEZONES } from '@/app/lib/training-data';

export default function TrainingEnquiryForm({ program }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    country: '',
    timezone: TRAINING_TIMEZONES[0].region,
    skill: program.skillLabel,
    format: '1:1',
    goal: 'new skill',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const sourceTag = `training:${program.slug}`;
    const composedDescription = [
      `Source: ${sourceTag}`,
      `Skill Track: ${form.skill}`,
      `Preferred Format: ${form.format}`,
      `Country: ${form.country || 'Not provided'}`,
      `Timezone: ${form.timezone || 'Not provided'}`,
      `Goal: ${form.goal}`,
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/mentorship/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.whatsapp,
          goal: form.goal,
          budget: `Training Format: ${form.format}`,
          urgency: 'Flexible',
          stack: [program.skillId],
          otherStack: `${sourceTag} | ${form.skill} | ${form.format} | ${form.country} (${form.timezone})`,
          description: composedDescription,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.error || 'Could not submit your request. Please try again.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Submission failed. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white dark:bg-dark-800 border border-emerald-300 dark:border-emerald-700/60 rounded-3xl p-8 shadow-xl text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-brand-primary mx-auto flex items-center justify-center">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Demo Call Request Received
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Thank you, {form.name || 'developer'}. Our team will shortlist a mentor aligned with your {form.skill} goal and timezone ({form.timezone}), then contact you by hand to arrange your demo call.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-emerald-700 dark:text-brand-primary underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      id="training-enquiry-form"
      onSubmit={handleSubmit}
      className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4"
    >
      <div className="border-b border-slate-100 dark:border-dark-700 pb-3">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary">
          Request Demo Call &amp; Syllabus Walkthrough
        </p>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
          Tell us your goal and timezone
        </h2>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            name="whatsapp"
            required
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="+1 555 014 2200"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Country *
          </label>
          <input
            type="text"
            name="country"
            required
            value={form.country}
            onChange={handleChange}
            placeholder="e.g. USA, UK, India"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Timezone
          </label>
          <select
            name="timezone"
            value={form.timezone}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            {TRAINING_TIMEZONES.map((tz) => (
              <option key={tz.region} value={tz.region}>
                {tz.region}
              </option>
            ))}
            <option value="Other">Other timezone</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Preferred Format
          </label>
          <select
            name="format"
            value={form.format}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            <option value="1:1">1:1 Private Mentoring</option>
            <option value="group">Small Group Classes</option>
            <option value="not sure">Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Skill Track
          </label>
          <input
            type="text"
            name="skill"
            value={form.skill}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Primary Goal
          </label>
          <select
            name="goal"
            value={form.goal}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            <option value="job switch">Job switch / Interviews</option>
            <option value="new skill">Learn a new skill</option>
            <option value="job support">Job support</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          Message / Current Background
        </label>
        <textarea
          name="message"
          rows={2}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what you are currently working on or aiming for..."
          className="w-full px-3.5 py-2 rounded-xl text-sm bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 px-5 rounded-2xl bg-brand-primary hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send size={16} />
            <span>Request Free Demo Call</span>
          </>
        )}
      </button>
    </form>
  );
}
