"use client";

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageCircle, Calendar } from 'lucide-react';
import MentorshipModalTrigger from '../mentorship/MentorshipModalTrigger';
import TrainingEnquiryForm from './TrainingEnquiryForm';

export default function TrainingHero({ program }) {
  const whatsappText = `Hi Ram, I am interested in ${program.shortName} and would like to arrange a demo call.`;
  const whatsappHref = `https://wa.me/918237320942?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-dark-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-brand-primary">Home</Link>
          <span>/</span>
          <Link href="/training" className="hover:text-brand-primary">Training</Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-semibold">{program.shortName}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary">
              {program.tagline}
            </span>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {program.h1}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {program.summary} Learn directly through live screen-share sessions, practical sprint builds, and structured interview practice arranged around your local hours.
            </p>

            <ul className="space-y-3 pt-1">
              {program.heroBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                  <CheckCircle2 size={18} className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MentorshipModalTrigger
                skill={{ id: program.skillId, name: program.skillLabel }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-emerald-600 dark:bg-brand-primary dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-sm shadow-lg transition-all cursor-pointer"
              >
                <Calendar size={17} />
                <span>Book a free demo call</span>
              </MentorshipModalTrigger>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-bold text-sm transition-colors"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-5">
            <TrainingEnquiryForm program={program} />
          </div>
        </div>
      </div>
    </section>
  );
}
