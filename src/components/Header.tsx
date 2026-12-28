import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { AhramLogo } from './AhramLogo';
import {
  ARTICLE_META,
  LEADERSHIP,
  MORE_NAV_ITEMS,
  OFFICIAL_LINKS,
  PRIMARY_NAV_ITEMS,
} from '../data/articleData';

interface HeaderProps {
  readingProgress: number;
  onOpenSearch: (query?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ readingProgress, onOpenSearch }) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(searchQuery.trim());
    setSearchOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#f4f5f7] border-b border-[#e2e5e9] text-xs no-print">
        <div className="max-w-[1260px] mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={OFFICIAL_LINKS.english}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c4161c] hover:text-[#8f0f14] font-bold tracking-wide transition-colors"
                aria-label="النسخة الإنجليزية"
              >
                EN
              </a>
              <span className="text-slate-300">|</span>
              <a
                href={OFFICIAL_LINKS.french}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c4161c] hover:text-[#8f0f14] font-bold tracking-wide transition-colors"
                aria-label="النسخة الفرنسية"
              >
                FR
              </a>
            </div>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="text-[#3e4651] font-medium truncate">{ARTICLE_META.date}</span>
            <span className="text-slate-300 hidden md:inline">|</span>
            <a
              href={OFFICIAL_LINKS.store}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline text-[#3e4651] hover:text-[#c4161c] font-medium transition-colors whitespace-nowrap"
            >
              اشتراكات
            </a>
            <span className="text-slate-300 hidden md:inline">|</span>
            <a
              href={OFFICIAL_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline text-[#3e4651] hover:text-[#c4161c] font-medium transition-colors whitespace-nowrap"
            >
              اتصل بنا
            </a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Official Mobile Apps */}
            <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-[#d8dde3]">
              <a
                href={OFFICIAL_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4a5568] hover:text-black transition-colors"
                aria-label="تطبيق بوابة الأهرام على App Store"
                title="تطبيق بوابة الأهرام على App Store"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
              </a>
              <a
                href={OFFICIAL_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4a5568] hover:text-[#01875f] transition-colors"
                aria-label="تطبيق بوابة الأهرام على Google Play"
                title="تطبيق بوابة الأهرام على Google Play"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a2.01 2.01 0 0 1-.61-1.454V3.268c0-.57.237-1.086.609-1.454zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                </svg>
              </a>
            </div>

            {/* Official Social Platforms */}
            <a
              href={OFFICIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4a5568] hover:text-[#1877f2] transition-colors"
              aria-label="صفحة بوابة الأهرام الرسمية على فيسبوك"
              title="فيسبوك — بوابة الأهرام"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href={OFFICIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4a5568] hover:text-black transition-colors"
              aria-label="حساب بوابة الأهرام الرسمي على إكس"
              title="إكس — بوابة الأهرام"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href={OFFICIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4a5568] hover:text-[#c4161c] transition-colors"
              aria-label="قناة بوابة الأهرام الرسمية على يوتيوب"
              title="يوتيوب — بوابة الأهرام"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href={OFFICIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4a5568] hover:text-[#c13584] transition-colors"
              aria-label="حساب بوابة الأهرام الرسمي على إنستجرام"
              title="إنستجرام — بوابة الأهرام"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Masthead Band */}
      <header className="bg-white border-b border-[#e2e5e9] no-print">
        <div className="max-w-[1260px] mx-auto px-4 py-4 md:py-5 flex items-center justify-between gap-4">
          <a
            href={OFFICIAL_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4161c]/40 rounded"
            aria-label="الموقع الرسمي لبوابة الأهرام"
          >
            <AhramLogo variant="light" />
          </a>

          {/* Leadership strip matching gate.ahram.org.eg */}
          <div className="hidden md:flex items-center gap-6 text-right border-r border-[#e2e5e9] pr-6">
            <div>
              <p className="text-[11px] font-semibold text-[#c4161c] mb-0.5">
                {LEADERSHIP.chairmanLabel}
              </p>
              <p className="font-display text-sm font-bold text-[#14263c]">
                {LEADERSHIP.chairmanName}
              </p>
            </div>
            <div className="h-8 w-px bg-[#e2e5e9]" />
            <div>
              <p className="text-[11px] font-semibold text-[#c4161c] mb-0.5">
                {LEADERSHIP.editorLabel}
              </p>
              <p className="font-display text-sm font-bold text-[#14263c]">
                {LEADERSHIP.editorName}
              </p>
            </div>
          </div>

          {/* Mobile compact edition line */}
          <div className="md:hidden flex flex-col items-end text-left text-[10px] text-[#5a6470] leading-tight">
            <span className="font-bold text-[#c4161c]">رئيس التحرير</span>
            <span className="font-semibold text-[#14263c]">{LEADERSHIP.editorName}</span>
          </div>
        </div>
      </header>

      {/* Primary Sticky Navigation Bar */}
      <nav
        className="sticky top-0 z-40 bg-[#14263c] text-white border-b-2 border-[#c4161c] shadow-sm no-print"
        aria-label="أقسام بوابة الأهرام"
      >
        <div className="max-w-[1260px] mx-auto px-4 h-12 flex items-center justify-between gap-2">
          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-0.5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = item.id === 'home';
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-2.5 h-12 text-[13px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center transition-colors border-b-2 -mb-[2px] ${
                    isActive
                      ? 'bg-[#c4161c] text-white border-[#c4161c]'
                      : 'text-slate-100 hover:bg-white/10 hover:text-white border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`px-3 h-12 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1 transition-colors ${
                  moreOpen ? 'bg-white/15 text-white' : 'text-slate-100 hover:bg-white/10'
                }`}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
              >
                <span>المزيد</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-0 w-56 bg-white text-[#14263c] border border-[#dce0e5] shadow-xl py-1 z-50"
                >
                  {MORE_NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`w-full text-right px-4 py-2.5 text-[13px] font-semibold transition-colors flex items-center justify-between ${
                        item.id === 'tech'
                          ? 'text-[#c4161c] bg-[#fdf4f4] hover:bg-[#fae8e8]'
                          : 'hover:bg-[#f4f6f9] text-[#14263c]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.id === 'tech' && (
                        <span className="text-[10px] font-bold text-[#c4161c]">القسم الرسمي</span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile compact bar title & menu button */}
          <div className="flex lg:hidden items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -mr-2 text-white hover:bg-white/10 rounded cursor-pointer"
              aria-label="فتح القائمة"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-bold text-sm truncate text-white">
              اتصالات وتكنولوجيا — شخصيات تقنية
            </span>
          </div>

          {/* Search trigger & inline expandable input */}
          <div className="flex items-center gap-2 shrink-0">
            {searchOpen ? (
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-white/10 rounded-sm overflow-hidden"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في التقرير والأخبار..."
                  autoFocus
                  className="bg-transparent text-white placeholder-slate-300 text-xs px-3 py-1.5 w-36 sm:w-52 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 text-white hover:bg-[#c4161c] transition-colors cursor-pointer"
                  aria-label="تنفيذ البحث"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="px-2 py-1.5 text-slate-300 hover:text-white cursor-pointer"
                  aria-label="إغلاق البحث"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 text-xs font-semibold text-slate-100 hover:bg-white/10 rounded-sm cursor-pointer transition-colors whitespace-nowrap"
                aria-label="البحث"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">بحث</span>
              </button>
            )}
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div className="h-[3px] w-full bg-[#0e1b2b]/50 overflow-hidden">
          <div
            className="h-full bg-[#b69049] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, readingProgress))}%` }}
          />
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="bg-[#14263c] px-4 py-4 flex items-center justify-between border-b-2 border-[#c4161c]">
              <a
                href={OFFICIAL_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                <AhramLogo variant="dark" compact />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-white p-1.5 cursor-pointer"
                aria-label="إغلاق القائمة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-[#e2e5e9] bg-[#f8f9fa]">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#c4161c] font-semibold block">
                    {LEADERSHIP.chairmanLabel}
                  </span>
                  <span className="font-bold text-[#14263c]">{LEADERSHIP.chairmanName}</span>
                </div>
                <div>
                  <span className="text-[#c4161c] font-semibold block">
                    {LEADERSHIP.editorLabel}
                  </span>
                  <span className="font-bold text-[#14263c]">{LEADERSHIP.editorName}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#e2e5e9] flex items-center gap-4 text-xs font-semibold">
                <a
                  href={OFFICIAL_LINKS.store}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14263c] hover:text-[#c4161c]"
                >
                  اشتراكات
                </a>
                <a
                  href={OFFICIAL_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14263c] hover:text-[#c4161c]"
                >
                  اتصل بنا
                </a>
                <a
                  href={OFFICIAL_LINKS.english}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c4161c]"
                >
                  EN
                </a>
                <a
                  href={OFFICIAL_LINKS.french}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c4161c]"
                >
                  FR
                </a>
              </div>
            </div>

            <div className="py-2 flex-1">
              <p className="px-4 py-2 text-[11px] font-bold text-[#5a6470]">الأقسام الرئيسية</p>
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-right px-4 py-2.5 text-sm font-semibold text-[#14263c] hover:bg-[#f4f6f9] hover:text-[#c4161c] border-b border-[#f0f2f5]"
                >
                  {item.label}
                </a>
              ))}
              <p className="px-4 pt-4 pb-2 text-[11px] font-bold text-[#5a6470]">أقسام أخرى</p>
              {MORE_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-right px-4 py-2.5 text-sm font-semibold border-b border-[#f0f2f5] ${
                    item.id === 'tech'
                      ? 'text-[#c4161c] bg-[#fdf4f4]'
                      : 'text-[#14263c] hover:bg-[#f4f6f9] hover:text-[#c4161c]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
