import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TRAINING_PROGRAMS } from '../lib/training-data';

export const metadata = {
  title: '1:1 and Group Developer Training | OutlineDev',
  description: 'Live 1:1 mentoring and small group training in Playwright TypeScript, Playwright Java, Full Stack MERN, and React.',
  alternates: {
    canonical: 'https://www.outlinedev.com/training',
  },
  openGraph: {
    title: '1:1 and Group Developer Training | OutlineDev',
    description: 'Live 1:1 mentoring and small group training in Playwright TypeScript, Playwright Java, Full Stack MERN, and React.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TrainingIndexPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-dark-900 dark:text-light-100 font-sans transition-colors duration-500">
      <Header />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-brand-primary">
              <GraduationCap size={15} /> Live Practitioner Training
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              1:1 and Small Group Engineering Training
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Six-sprint, code-reviewed training tracks tailored to your timezone and experience level. Choose a track below to inspect every sprint and request a demo call.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRAINING_PROGRAMS.map((program) => (
              <div
                key={program.slug}
                className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-emerald-500/50 transition-colors"
              >
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-dark-900 text-xs font-bold text-emerald-700 dark:text-brand-primary">
                    {program.tagline}
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    {program.shortName}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {program.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {program.outcomes.slice(0, 3).map((out) => (
                      <li key={out} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 size={16} className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-dark-700">
                  <Link
                    href={`/training/${program.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 dark:bg-brand-primary dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-sm transition-colors"
                  >
                    <span>Explore {program.sprints.length}-Sprint Curriculum</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
