import React from 'react';
import { ArrowUpLeft } from 'lucide-react';
import {
  EDITOR_COLUMN,
  LEADERSHIP,
  MOST_READ_ITEMS,
  OFFICIAL_LINKS,
  TECH_SIDEBAR_ITEMS,
} from '../data/articleData';

interface SidebarProps {
  onJumpToProfile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onJumpToProfile }) => {
  return (
    <aside className="space-y-7 no-print" aria-label="المحتوى الجانبي">
      {/* Editor-in-Chief Column Widget (authentic gate.ahram.org.eg bg-writer) */}
      <section className="bg-[#14263c] text-white overflow-hidden border-t-4 border-[#b69049]">
        <div className="p-5 text-center">
          <p className="text-[11px] font-bold text-[#e2c27f] tracking-wider mb-3">
            {EDITOR_COLUMN.sectionTitle}
          </p>

          {/* Editorial Monogram Emblem */}
          <div className="w-20 h-20 mx-auto mb-3 rounded-full border-2 border-[#b69049] bg-[#0e1b2b] flex items-center justify-center">
            <span className="font-display text-2xl font-black text-[#e2c27f]" aria-hidden="true">
              م.د
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-1">
            بقلم: <span className="font-bold text-white">{LEADERSHIP.editorName}</span>
          </p>

          <a
            href={EDITOR_COLUMN.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-display text-xl font-extrabold text-white hover:text-[#e2c27f] transition-colors"
          >
            {EDITOR_COLUMN.articleTitle}
          </a>

          <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
            {EDITOR_COLUMN.excerpt}
          </p>

          <a
            href={EDITOR_COLUMN.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#e2c27f] hover:text-white transition-colors"
          >
            <span>قراءة المقال كاملاً</span>
            <ArrowUpLeft className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Most Read Ranked List */}
      <section className="border border-[#e2e5e9] bg-white">
        <div className="px-4 py-3 border-b-2 border-[#c4161c] flex items-center justify-between bg-[#fafbfc]">
          <h3 className="font-display text-base font-extrabold text-[#14263c]">الأكثر قراءة</h3>
          <span className="text-[11px] font-semibold text-[#5a6470]">اليوم</span>
        </div>

        <ol className="divide-y divide-[#eceff3]">
          {MOST_READ_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-right p-3.5 hover:bg-[#f8f9fa] transition-colors flex items-start gap-3 group"
              >
                <span className="font-display text-2xl font-black text-[#c4161c]/80 leading-none pt-0.5 w-6 text-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-[#5a6470] block mb-1">
                    {item.category}
                  </span>
                  <span className="text-[13px] font-bold text-[#14263c] group-hover:text-[#c4161c] leading-[1.6] block transition-colors">
                    {item.title}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* Technology & Telecoms Section */}
      <section className="border border-[#e2e5e9] bg-white sticky top-16">
        <div className="px-4 py-3 border-b-2 border-[#14263c] flex items-center justify-between bg-[#fafbfc]">
          <a
            href={OFFICIAL_LINKS.techPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-base font-extrabold text-[#14263c] hover:text-[#c4161c] transition-colors"
          >
            اتصالات وتكنولوجيا
          </a>
          <a
            href={OFFICIAL_LINKS.techPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold text-[#c4161c] hover:underline"
          >
            المزيد
          </a>
        </div>

        <div className="divide-y divide-[#eceff3]">
          {TECH_SIDEBAR_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-right p-4 hover:bg-[#f8f9fa] transition-colors group block"
            >
              <span className="text-[11px] text-[#5a6470] font-semibold block mb-1.5">
                {item.date} · {item.readTime}
              </span>
              <h4 className="font-display text-[13.5px] font-bold text-[#14263c] group-hover:text-[#c4161c] leading-[1.65] transition-colors">
                {item.title}
              </h4>
            </a>
          ))}
        </div>

        <div className="p-3.5 bg-[#f8f9fa] border-t border-[#e2e5e9]">
          <button
            type="button"
            onClick={onJumpToProfile}
            className="w-full py-2 text-xs font-bold text-[#14263c] hover:text-[#c4161c] border border-[#dce0e5] bg-white hover:border-[#c4161c]/40 cursor-pointer transition-colors"
          >
            الانتقال إلى «ليث رباح الدين مخلف في سطور»
          </button>
        </div>
      </section>
    </aside>
  );
};
