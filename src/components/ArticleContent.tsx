import React, { useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  Clock,
  Maximize2,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  CLOSING_SECTION,
  INTRO_PARAGRAPHS,
  PROFILE_FACTS,
} from '../data/articleData';

interface ArticleContentProps {
  fontScale: 'sm' | 'md' | 'lg';
  onFontScaleChange: (scale: 'sm' | 'md' | 'lg') => void;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onShare: () => void;
  onTagClick: (tag: string) => void;
  onBreadcrumbClick: (crumb: string) => void;
}

const FONT_SIZE_CLASS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-[16px] leading-[1.95]',
  md: 'text-[18px] leading-[2.05]',
  lg: 'text-[20px] leading-[2.1]',
};

export const ArticleContent: React.FC<ArticleContentProps> = ({
  fontScale,
  onFontScaleChange,
  bookmarked,
  onToggleBookmark,
  onShare,
  onTagClick,
  onBreadcrumbClick,
}) => {
  const [tocOpen, setTocOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const proseSize = FONT_SIZE_CLASS[fontScale];

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTocOpen(false);
  };

  return (
    <article className="bg-white">
      {/* Breadcrumb */}
      <nav aria-label="مسار التصفح" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#5a6470] no-print">
        {ARTICLE_META.breadcrumb.map((crumb, idx) => (
          <React.Fragment key={crumb}>
            {idx > 0 && <span className="text-slate-300">/</span>}
            <button
              type="button"
              onClick={() => onBreadcrumbClick(crumb)}
              className={`cursor-pointer transition-colors hover:text-[#c4161c] ${
                idx === ARTICLE_META.breadcrumb.length - 1 ? 'text-[#14263c] font-semibold' : ''
              }`}
            >
              {crumb}
            </button>
          </React.Fragment>
        ))}
      </nav>

      {/* Kicker (unboxed text, zero pill) */}
      <div className="mb-2.5 flex items-center gap-2.5">
        <span className="inline-block w-6 h-[2px] bg-[#c4161c]" aria-hidden="true" />
        <p className="text-xs sm:text-[13px] font-bold text-[#c4161c] tracking-wide">
          {ARTICLE_META.kicker}
        </p>
      </div>

      {/* Main Headline */}
      <h1 className="font-display text-2xl sm:text-3xl md:text-[2.35rem] font-black text-[#14263c] leading-[1.35] mb-3">
        {ARTICLE_META.title}
      </h1>

      {/* Deck / Subtitle */}
      <p className="text-base sm:text-lg text-[#454f5b] leading-[1.8] mb-5 max-w-3xl">
        {ARTICLE_META.subtitle}
      </p>

      {/* Metadata & Reader Actions Bar */}
      <div className="border-y border-[#e2e5e9] py-3 mb-6 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5a6470]">
          <span className="font-bold text-[#14263c]">{ARTICLE_META.source}</span>
          <span aria-hidden="true">·</span>
          <span>{ARTICLE_META.date}</span>
          <span aria-hidden="true">·</span>
          <span>{ARTICLE_META.publishTime}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#c4161c]" />
            {ARTICLE_META.readTime}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Font zoom controls */}
          <div className="inline-flex items-center border border-[#dce0e5] divide-x divide-x-reverse divide-[#dce0e5] ml-1.5">
            <button
              type="button"
              onClick={() => onFontScaleChange('sm')}
              className={`px-2 py-1 text-[11px] font-bold cursor-pointer transition-colors ${
                fontScale === 'sm' ? 'bg-[#14263c] text-white' : 'text-[#454f5b] hover:bg-[#f1f3f5]'
              }`}
              title="تصغير الخط"
              aria-label="تصغير حجم الخط"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => onFontScaleChange('md')}
              className={`px-2 py-1 text-xs font-bold cursor-pointer transition-colors ${
                fontScale === 'md' ? 'bg-[#14263c] text-white' : 'text-[#454f5b] hover:bg-[#f1f3f5]'
              }`}
              title="الحجم الافتراضي"
              aria-label="حجم الخط الافتراضي"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => onFontScaleChange('lg')}
              className={`px-2 py-1 text-[13px] font-bold cursor-pointer transition-colors ${
                fontScale === 'lg' ? 'bg-[#14263c] text-white' : 'text-[#454f5b] hover:bg-[#f1f3f5]'
              }`}
              title="تكبير الخط"
              aria-label="تكبير حجم الخط"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border cursor-pointer transition-colors ${
              bookmarked
                ? 'bg-[#fdf4f4] border-[#c4161c]/40 text-[#c4161c]'
                : 'border-[#dce0e5] text-[#3e4651] hover:bg-[#f1f3f5]'
            }`}
            aria-label={bookmarked ? 'إزالة من المحفوظات' : 'حفظ التقرير'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{bookmarked ? 'محفوظ' : 'حفظ'}</span>
          </button>

          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border border-[#dce0e5] text-[#3e4651] hover:bg-[#f1f3f5] cursor-pointer transition-colors"
            aria-label="مشاركة ونسخ رابط التقرير"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">مشاركة</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border border-[#dce0e5] text-[#3e4651] hover:bg-[#f1f3f5] cursor-pointer transition-colors"
            aria-label="طباعة التقرير"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">طباعة</span>
          </button>
        </div>
      </div>

      {/* Hero Editorial Portrait Composition (preserves full vertical framing without head cropping) */}
      <figure className="mb-8 border border-[#e2e5e9] bg-[#f8f9fa]">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-6 relative bg-[#1c232d] group overflow-hidden">
            {!imgError ? (
              <>
                <img
                  src={ARTICLE_META.imageSrc}
                  alt={ARTICLE_META.imageCaption}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full max-h-[540px] aspect-[3/4] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="no-print absolute bottom-3 left-3 bg-[#14263c]/85 hover:bg-[#c4161c] text-white px-2.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  aria-label="عرض الصورة بالحجم الكامل"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>تكبير الصورة</span>
                </button>
              </>
            ) : (
              <div className="w-full aspect-[3/4] flex flex-col items-center justify-center p-8 text-center text-slate-200 bg-[#14263c]">
                <span className="font-display text-2xl font-bold mb-2">ليث رباح الدين مخلف</span>
                <span className="text-xs text-slate-300">28 نوفمبر 2006 • خبير تقني شاب</span>
              </div>
            )}
          </div>

          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between bg-[#f8f9fa]">
            <div>
              <div className="border-b-2 border-[#14263c] pb-2 mb-5 flex items-center justify-between">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#14263c]">
                  ليث رباح الدين مخلف في سطور
                </h2>
                <span className="text-[11px] font-bold text-[#c4161c]">بطاقة التقرير</span>
              </div>

              <dl className="divide-y divide-[#e2e5e9]">
                {PROFILE_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <dt className="text-xs font-bold text-[#5a6470]">{fact.label}</dt>
                    <dd className="text-sm font-bold text-[#14263c]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#dfe3e8]">
              <p className="text-xs text-[#4a5568] leading-relaxed">
                يرصد هذا التقرير الخاص التحول من الاستخدام التقليدي للتقنية إلى ثقافة الفهم والتحليل
                واستكشاف الأنظمة الرقمية لدى الجيل الشاب.
              </p>
            </div>
          </div>
        </div>

        <figcaption className="px-4 py-2.5 bg-white border-t border-[#e2e5e9] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5a6470]">
          <span className="font-medium text-[#2c343e]">{ARTICLE_META.imageCaption}</span>
          <span className="text-[11px] text-[#727c88]">{ARTICLE_META.imageCredit}</span>
        </figcaption>
      </figure>

      {/* Collapsible Quick Section Index */}
      <div className="mb-8 border border-[#e2e5e9] bg-[#fcfcfd] no-print">
        <button
          type="button"
          onClick={() => setTocOpen((o) => !o)}
          className="w-full px-4 py-3 flex items-center justify-between text-right cursor-pointer hover:bg-[#f4f6f8] transition-colors"
          aria-expanded={tocOpen}
        >
          <span className="font-display text-sm font-bold text-[#14263c]">
            فهرس محاور التقرير ({ARTICLE_SECTIONS.length + 1} محاور)
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#c4161c] transition-transform ${tocOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {tocOpen && (
          <div className="px-4 pb-4 pt-1 border-t border-[#e2e5e9] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {ARTICLE_SECTIONS.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleJump(sec.id)}
                className="text-right py-1.5 text-xs sm:text-[13px] font-medium text-[#3e4651] hover:text-[#c4161c] cursor-pointer flex items-baseline gap-2 border-b border-dashed border-[#eceff3] last:border-b-0"
              >
                <span className="text-[#c4161c] font-bold text-[11px] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug">{sec.heading}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleJump(CLOSING_SECTION.id)}
              className="text-right py-1.5 text-xs sm:text-[13px] font-medium text-[#3e4651] hover:text-[#c4161c] cursor-pointer flex items-baseline gap-2"
            >
              <span className="text-[#c4161c] font-bold text-[11px] shrink-0">
                {String(ARTICLE_SECTIONS.length + 1).padStart(2, '0')}
              </span>
              <span className="leading-snug">{CLOSING_SECTION.heading}</span>
            </button>
          </div>
        )}
      </div>

      {/* Article Prose Body */}
      <div className="max-w-[74ch] text-[#1f262e]">
        {/* Opening Intro Paragraphs */}
        <div className="space-y-5 mb-9">
          {INTRO_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className={`${proseSize} ${index === 0 ? 'font-medium text-[#141a21]' : 'text-[#28303a]'}`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* All Verbatim Report Sections */}
        {ARTICLE_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mb-10 scroll-mt-20">
            <h2 className="font-display text-xl sm:text-[1.45rem] font-extrabold text-[#14263c] leading-[1.45] mb-4 pt-2 border-t border-[#eceff3]">
              {section.heading}
            </h2>

            <div className="space-y-4">
              {section.paragraphs.map((p, i) => (
                <p key={i} className={`${proseSize} text-[#28303a]`}>
                  {p}
                </p>
              ))}
            </div>

            {section.pullQuote && (
              <blockquote className="my-8 py-6 px-2 border-y border-[#d6dce2] text-center">
                <p className="font-display text-lg sm:text-xl font-bold text-[#14263c] leading-[1.75]">
                  {section.pullQuote}
                </p>
              </blockquote>
            )}
          </section>
        ))}

        {/* Structured Dossier Reprise in Prose Flow */}
        <section id="profile-summary" className="my-10 border border-[#dfe3e8] bg-[#f8f9fa] p-5 sm:p-6 scroll-mt-20">
          <div className="flex items-center justify-between border-b-2 border-[#c4161c] pb-2 mb-4">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#14263c]">
              ليث رباح الدين مخلف في سطور
            </h2>
            <span className="text-xs font-bold text-[#5a6470]">ملخص بيانات التقرير</span>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {PROFILE_FACTS.map((item) => (
              <div key={item.label} className="border-b border-[#e5e8ec] pb-2.5 flex flex-col gap-0.5">
                <dt className="text-xs font-bold text-[#c4161c]">{item.label}</dt>
                <dd className="text-sm sm:text-[15px] font-bold text-[#14263c]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Closing Section */}
        <section id={CLOSING_SECTION.id} className="mb-10 scroll-mt-20">
          <h2 className="font-display text-xl sm:text-[1.45rem] font-extrabold text-[#14263c] leading-[1.45] mb-4 pt-2 border-t border-[#eceff3]">
            {CLOSING_SECTION.heading}
          </h2>
          <div className="space-y-4">
            {CLOSING_SECTION.paragraphs.map((p, i) => (
              <p key={i} className={`${proseSize} text-[#28303a]`}>
                {p}
              </p>
            ))}
          </div>
        </section>
      </div>

      {/* Tags Row (Unboxed quiet text links, zero pill clutter) */}
      <div className="mt-8 pt-5 border-t border-[#e2e5e9] flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs sm:text-[13px] no-print">
        <span className="font-bold text-[#14263c] ml-1">الكلمات الدلالية:</span>
        {ARTICLE_META.tags.map((tag, idx) => (
          <React.Fragment key={tag}>
            {idx > 0 && <span className="text-slate-300" aria-hidden="true">·</span>}
            <button
              type="button"
              onClick={() => onTagClick(tag)}
              className="text-[#4a5568] hover:text-[#c4161c] font-semibold cursor-pointer transition-colors underline-offset-4 hover:underline"
            >
              {tag}
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Full-Resolution Portrait Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="عرض صورة التقرير بالحجم الكامل"
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="self-end mb-2 bg-white/10 hover:bg-[#c4161c] text-white p-2 cursor-pointer transition-colors"
              aria-label="إغلاق الصورة"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={ARTICLE_META.imageSrc}
              alt={ARTICLE_META.imageCaption}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto object-contain bg-[#141a21]"
            />
            <p className="mt-3 text-center text-xs sm:text-sm text-slate-200 font-medium">
              {ARTICLE_META.imageCaption}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};
