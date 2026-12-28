import React from 'react';
import { AhramLogo } from './AhramLogo';
import { FOOTER_COLUMNS, LEADERSHIP, OFFICIAL_LINKS } from '../data/articleData';

interface FooterProps {
  onGoTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onGoTop }) => {
  return (
    <footer className="bg-[#0e1b2b] text-slate-200 no-print">
      <div className="border-t-4 border-[#c4161c]" />
      <div className="max-w-[1260px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href={OFFICIAL_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-right focus:outline-none"
              aria-label="الموقع الرسمي لبوابة الأهرام"
            >
              <AhramLogo variant="dark" />
            </a>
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

            {/* Official Social & App Store Row */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={OFFICIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#1877f2] text-white inline-flex items-center justify-center transition-colors"
                aria-label="فيسبوك — بوابة الأهرام"
                title="فيسبوك"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={OFFICIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-black text-white inline-flex items-center justify-center transition-colors"
                aria-label="إكس — بوابة الأهرام"
                title="إكس"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={OFFICIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#c4161c] text-white inline-flex items-center justify-center transition-colors"
                aria-label="يوتيوب — بوابة الأهرام"
                title="يوتيوب"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#c13584] text-white inline-flex items-center justify-center transition-colors"
                aria-label="إنستجرام — بوابة الأهرام"
                title="إنستجرام"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <span className="h-5 w-px bg-white/15 mx-0.5" aria-hidden="true" />
              <a
                href={OFFICIAL_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
                aria-label="تطبيق بوابة الأهرام على App Store"
                title="App Store"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
              </a>
              <a
                href={OFFICIAL_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-white/10 hover:bg-[#01875f] text-white inline-flex items-center justify-center transition-colors"
                aria-label="تطبيق بوابة الأهرام على Google Play"
                title="Google Play"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a2.01 2.01 0 0 1-.61-1.454V3.268c0-.57.237-1.086.609-1.454zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                </svg>
              </a>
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
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-[13px] text-slate-300 hover:text-[#e2c27f] transition-colors inline-block"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & AMAC Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-right">
            <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لمؤسسة الأهرام — بوابة الأهرام الإلكترونية</p>
            <span className="hidden sm:inline text-white/20">|</span>
            <a
              href={OFFICIAL_LINKS.amac}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#e2c27f] transition-colors"
            >
              مركز الأهرام للإدارة والحسابات الإلكترونية
            </a>
          </div>
          <button
            type="button"
            onClick={onGoTop}
            className="text-slate-300 hover:text-white font-semibold cursor-pointer transition-colors shrink-0"
          >
            العودة إلى الأعلى ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
