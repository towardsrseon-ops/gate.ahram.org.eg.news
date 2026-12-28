import React from 'react';
import { AhramLogo } from './AhramLogo';
import { FOOTER_COLUMNS, LEADERSHIP } from '../data/articleData';

interface FooterProps {
  onSelectFooterItem: (label: string) => void;
  onGoTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectFooterItem, onGoTop }) => {
  return (
    <footer className="bg-[#0e1b2b] text-slate-200 no-print">
      <div className="border-t-4 border-[#c4161c]" />
      <div className="max-w-[1260px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={onGoTop}
              className="text-right cursor-pointer focus:outline-none"
              aria-label="العودة لأعلى الصفحة"
            >
              <AhramLogo variant="dark" />
            </button>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-sm">
              جريدة الأهرام، التي تأسست في 5 أغسطس 1875، هي أكثر الصحف اليومية المصرية انتشارًا،
              وثاني أقدم صحيفة بعد الوقائع المصرية.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
              <div>
                <span className="text-[#e2c27f] font-semibold block">{LEADERSHIP.chairmanLabel}</span>
                <span className="font-bold text-white">{LEADERSHIP.chairmanName}</span>
              </div>
              <div>
                <span className="text-[#e2c27f] font-semibold block">{LEADERSHIP.editorLabel}</span>
                <span className="font-bold text-white">{LEADERSHIP.editorName}</span>
              </div>
            </div>
          </div>

          {/* Link Columns matching gate.ahram.org.eg */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-sm font-bold text-white mb-3 pb-2 border-b border-white/15">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.items.map((label) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => onSelectFooterItem(label)}
                        className="text-xs sm:text-[13px] text-slate-300 hover:text-[#e2c27f] transition-colors cursor-pointer text-right"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لمؤسسة الأهرام — بوابة الأهرام الإلكترونية</p>
          <button
            type="button"
            onClick={onGoTop}
            className="text-slate-300 hover:text-white font-semibold cursor-pointer transition-colors"
          >
            العودة إلى الأعلى ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
