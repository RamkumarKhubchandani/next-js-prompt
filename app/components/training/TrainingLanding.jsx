import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Target, Compass } from 'lucide-react';
import { Header } from '../Header';
import { Footer } from '../Footer';
import TrainingHero from './TrainingHero';
import CurriculumSection from './CurriculumSection';
import FormatsSection from './FormatsSection';
import TimezoneSection from './TimezoneSection';
import HowMatchingWorks from './HowMatchingWorks';
import ReviewsSection from './ReviewsSection';
import TrainingFaqAccordion from './TrainingFaqAccordion';
import { TRAINING_PROGRAMS, getRelatedMentorLinks } from '@/app/lib/training-data';

export default function TrainingLanding({
  program,
  reviewsData,
  googleProfileUrl,
  matchedExpertsSection = null,
}) {
  const otherPrograms = TRAINING_PROGRAMS.filter((p) => p.slug !== program.slug);
  const mentorLinks = getRelatedMentorLinks(program.skillId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-dark-900 dark:text-light-100 font-sans selection:bg-brand-primary/30 transition-colors duration-500">
      <Header />

      {/* 1. Hero + Enquiry Form */}
      <TrainingHero program={program} />

      {/* 2. Who This Is For & Outcomes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-7 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary mb-3">
              <Target size={15} />
              <span>Who This Is For &amp; Outcomes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6">
              What You Can Build &amp; Deliver After Completing {program.shortName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {program.outcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-start gap-3 bg-white dark:bg-dark-900/70 border border-slate-200/80 dark:border-dark-700 rounded-2xl p-4"
                >
                  <CheckCircle2 size={18} className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Curriculum (6 Sprints) */}
      <CurriculumSection program={program} />

      {/* 4. Formats: 1:1 vs Small Group */}
      <FormatsSection program={program} />

      {/* 5. Timezone Coverage Table */}
      <TimezoneSection />

      {/* 6. How Matching Works (3 Manual Steps) */}
      <HowMatchingWorks />

      {/* 7. Real Approved Mentors (Rendered only when MatchedExpertsSection returns content) */}
      {matchedExpertsSection}

      {/* 8. Google Reviews */}
      <ReviewsSection reviewsData={reviewsData} googleProfileUrl={googleProfileUrl} />

      {/* 9. Frequently Asked Questions (6 questions) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-dark-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Clear answers about prerequisites, tools covered, formats, and scheduling.
            </p>
          </div>
          <TrainingFaqAccordion faqs={program.faqs} />
        </div>
      </section>

      {/* 10. Related Training Pages & Verified Mentor Pages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-900/70">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary">
              <Compass size={14} /> Explore Related Programs
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Other Live Training Tracks &amp; Mentor Directories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPrograms.map((other) => (
              <Link
                key={other.slug}
                href={`/training/${other.slug}`}
                className="group bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-sm"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary">
                    {other.tagline}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-emerald-700 dark:group-hover:text-brand-primary transition-colors">
                    {other.shortName}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {other.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mt-5">
                  <span>View syllabus</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {mentorLinks.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {mentorLinks.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  prefetch={false}
                  className="px-4 py-2 rounded-full bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-brand-primary hover:text-emerald-700 dark:hover:text-brand-primary transition-colors"
                >
                  {m.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
