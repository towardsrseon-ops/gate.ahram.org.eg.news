import React from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { OFFICIAL_LINKS, RELATED_REPORTS } from '../data/articleData';

const ACCENT_TOP_COLORS = [
  'border-t-[#c4161c]',
  'border-t-[#14263c]',
  'border-t-[#b69049]',
  'border-t-[#1d4d3e]',
];

export const RelatedSection: React.FC = () => {
  return (
    <section className="mt-12 pt-8 border-t-2 border-[#14263c] no-print" aria-label="تقارير وأخبار ذات صلة">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#c4161c]" aria-hidden="true" />
          <h2 className="font-display text-xl font-black text-[#14263c]">
            موضوعات وتقارير ذات صلة
          </h2>
        </div>
        <a
          href={OFFICIAL_LINKS.techPortal}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-[#c4161c] hover:text-[#14263c] inline-flex items-center gap-1 transition-colors"
        >
          <span>المزيد في اتصالات وتكنولوجيا</span>
          <ArrowUpLeft className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {RELATED_REPORTS.map((item, idx) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-right bg-[#fafbfc] border border-[#e2e5e9] border-t-[3px] ${
              ACCENT_TOP_COLORS[idx % ACCENT_TOP_COLORS.length]
            } p-4 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all group`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] font-bold">
                <span className="text-[#c4161c]">{item.category}</span>
                <span className="text-[#697380]">{item.readTime}</span>
              </div>
              <h3 className="font-display text-[15px] font-bold text-[#14263c] group-hover:text-[#c4161c] leading-[1.6] mb-2.5 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#5a6470] leading-relaxed line-clamp-2">
                {item.summary}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#e5e8ec] flex items-center justify-between text-[11px] text-[#5a6470]">
              <span>{item.date}</span>
              <span className="inline-flex items-center gap-0.5 font-bold text-[#14263c] group-hover:text-[#c4161c]">
                قراءة
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
