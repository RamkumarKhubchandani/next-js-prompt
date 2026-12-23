import React from 'react';
import { Code2, Hammer, CheckCircle2 } from 'lucide-react';

export default function CurriculumSection({ program }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-900/70 border-b border-slate-200 dark:border-dark-800">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-primary/10 text-emerald-700 dark:text-brand-primary text-xs font-bold uppercase tracking-wider">
            <Code2 size={14} /> {program.sprints.length}-Sprint Curriculum
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            What You Build &amp; Master Sprint by Sprint
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {program.interviewPrepLine}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {program.sprints.map((sprint) => (
            <div
              key={sprint.number}
              className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-emerald-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-brand-primary text-xs font-mono font-bold">
                    Sprint {String(sprint.number).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {sprint.title}
                </h3>
                <ul className="space-y-2 mb-5">
                  {sprint.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 size={15} className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-dark-700">
                <div className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-dark-900/80 rounded-xl p-3">
                  <Hammer size={14} className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5" />
                  <span><strong>Hands-on Build:</strong> {sprint.build}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {Array.isArray(program.seleniumToPlaywrightMap) && program.seleniumToPlaywrightMap.length > 0 && (
          <div className="bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Selenium WebDriver to Playwright Java Reference Map
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-dark-900 text-slate-900 dark:text-white">
                  <tr>
                    <th className="px-4 py-3 font-bold rounded-tl-xl">Legacy Selenium Pattern</th>
                    <th className="px-4 py-3 font-bold rounded-tr-xl">Playwright for Java Approach</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-dark-700">
                  {program.seleniumToPlaywrightMap.map((row) => (
                    <tr key={row.selenium}>
                      <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">{row.selenium}</td>
                      <td className="px-4 py-3 font-mono text-emerald-700 dark:text-brand-primary">{row.playwright}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
