import React from 'react';
import { Globe } from 'lucide-react';
import { TRAINING_TIMEZONES } from '@/app/lib/training-data';

export default function TimezoneSection() {
  return (
    <section
      id="timezones"
      className="scroll-mt-28 py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-900/70 border-b border-slate-200 dark:border-dark-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Globe size={14} /> Global Scheduling
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            We schedule in your timezone
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            We arrange sessions in your timezone after reviewing your enquiry. During your demo call, we confirm an evening or weekend schedule that matches your local calendar and mentor availability.
          </p>
        </div>

        <div className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-dark-900 text-slate-900 dark:text-white">
                <tr>
                  <th className="px-6 py-4 font-bold">Region</th>
                  <th className="px-6 py-4 font-bold">Typical Window</th>
                  <th className="px-6 py-4 font-bold">Example Overlap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-dark-700">
                {TRAINING_TIMEZONES.map((tz) => (
                  <tr key={tz.region} className="hover:bg-slate-50/80 dark:hover:bg-dark-900/40">
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      {tz.region}
                    </td>
                    <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                      {tz.window}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {tz.exampleOverlap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
