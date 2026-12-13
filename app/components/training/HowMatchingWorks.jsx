import React from 'react';
import { MATCHING_STEPS } from '@/app/lib/training-data';

export default function HowMatchingWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-dark-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            How Mentor Matching Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Every enquiry is reviewed personally by our team before any demo call is scheduled.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MATCHING_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-2xl p-6 space-y-3"
            >
              <span className="inline-block px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-brand-primary font-mono text-xs font-extrabold">
                Step {item.step}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
