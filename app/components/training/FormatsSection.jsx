import React from 'react';
import { User, Users } from 'lucide-react';
import { TRAINING_FORMATS } from '@/app/lib/training-data';

export default function FormatsSection({ program = null }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-dark-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Choose 1:1 Mentoring or Small Group Classes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Both formats follow the same hands-on curriculum and include pull-request reviews on your project code.
          </p>
          {program?.primaryFormatNote && (
            <p className="text-sm font-semibold text-emerald-700 dark:text-brand-primary">
              {program.primaryFormatNote}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRAINING_FORMATS.map((fmt) => {
            const isOneOnOne = fmt.id === 'one-on-one';
            const Icon = isOneOnOne ? User : Users;
            return (
              <div
                key={fmt.id}
                className="bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-3xl p-7 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-brand-primary flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{fmt.title}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                    {fmt.badge}
                  </span>
                </div>

                <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Who It Suits</h4>
                    <p>{fmt.whoItSuits}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">How Sessions Run</h4>
                    <p>{fmt.howSessionsRun}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">How Progress Is Tracked</h4>
                    <p>{fmt.progressTracking}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
