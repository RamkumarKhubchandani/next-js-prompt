"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function TrainingFaqAccordion({ faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIdx === index;
        return (
          <div
            key={faq.question}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-white dark:bg-dark-800 border-emerald-500/50 shadow-sm'
                : 'bg-slate-50 dark:bg-dark-800/60 border-slate-200 dark:border-dark-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 rounded-2xl cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-brand-primary pt-0.5 shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-emerald-600 dark:text-brand-primary' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-dark-700 pl-12">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
