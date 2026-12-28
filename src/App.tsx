/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpLeft, BookmarkCheck, CheckCircle2, ExternalLink, Search, X } from 'lucide-react';
import { Header } from './components/Header';
import { TickerBar } from './components/TickerBar';
import { ArticleContent } from './components/ArticleContent';
import { Sidebar } from './components/Sidebar';
import { RelatedSection } from './components/RelatedSection';
import { PublicationsStrip } from './components/PublicationsStrip';
import { Footer } from './components/Footer';
import {
  ARTICLE_META,
  ARTICLE_SECTIONS,
  CLOSING_SECTION,
  INTRO_PARAGRAPHS,
  MOST_READ_ITEMS,
  OFFICIAL_LINKS,
  RELATED_REPORTS,
  TECH_SIDEBAR_ITEMS,
  TICKER_ITEMS,
  type NewsItem,
} from './data/articleData';

type ModalState = { type: 'search'; query: string } | null;

const BOOKMARK_STORAGE_KEY = 'ahram_laith_report_bookmarked';

export default function App() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [bookmarked, setBookmarked] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(BOOKMARK_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal]);

  const showToast = (message: string) => setToast(message);

  const handleToggleBookmark = () => {
    setBookmarked((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(BOOKMARK_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage quota errors
      }
      showToast(next ? 'تم حفظ التقرير في قائمة المحفوظات' : 'تمت إزالة التقرير من المحفوظات');
      return next;
    });
  };

  const handleShare = async () => {
    const shareText = `${ARTICLE_META.title} — ${ARTICLE_META.source}`;
    try {
      if (navigator.clipboard && window.location.href) {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
        showToast('تم نسخ رابط التقرير لمشاركته');
      } else {
        showToast('يمكنك مشاركة التقرير من شريط عنوان المتصفح');
      }
    } catch {
      showToast('تم نسخ عنوان التقرير للمشاركة');
    }
  };

  const handleGoTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToProfile = () => {
    const el = document.getElementById('profile-summary');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenSearch = (initialQuery = '') => {
    setSearchInput(initialQuery);
    setModal({ type: 'search', query: initialQuery });
  };

  const handleTagClick = (tag: string) => {
    handleOpenSearch(tag);
  };

  const allSearchableNews = useMemo(() => {
    const map = new Map<string, NewsItem>();
    [...TICKER_ITEMS, ...MOST_READ_ITEMS, ...TECH_SIDEBAR_ITEMS, ...RELATED_REPORTS].forEach(
      (item) => {
        if (!map.has(item.id)) map.set(item.id, item);
      }
    );
    return Array.from(map.values());
  }, []);

  const searchResults = useMemo(() => {
    if (!modal || modal.type !== 'search') return { sections: [], news: [] };
    const q = searchInput.trim().toLowerCase();
    const allSections = [
      { id: 'top-intro', heading: ARTICLE_META.title, text: INTRO_PARAGRAPHS.join(' ') },
      ...ARTICLE_SECTIONS.map((s) => ({
        id: s.id,
        heading: s.heading,
        text: s.paragraphs.join(' '),
      })),
      {
        id: CLOSING_SECTION.id,
        heading: CLOSING_SECTION.heading,
        text: CLOSING_SECTION.paragraphs.join(' '),
      },
    ];

    if (!q) {
      return { sections: allSections.slice(0, 6), news: allSearchableNews.slice(0, 4) };
    }

    return {
      sections: allSections.filter(
        (s) => s.heading.toLowerCase().includes(q) || s.text.toLowerCase().includes(q)
      ),
      news: allSearchableNews.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
      ),
    };
  }, [modal, searchInput, allSearchableNews]);

  const officialSearchUrl = `${OFFICIAL_LINKS.searchBase}${encodeURIComponent(searchInput.trim())}`;

  return (
    <div id="top-intro" className="min-h-screen flex flex-col bg-white text-[#1b1f24]">
      <Header readingProgress={readingProgress} onOpenSearch={handleOpenSearch} />

      <TickerBar />

      <main className="flex-1 max-w-[1260px] w-full mx-auto px-4 py-7 sm:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Article Column */}
          <div className="lg:col-span-8 min-w-0">
            <ArticleContent
              fontScale={fontScale}
              onFontScaleChange={setFontScale}
              bookmarked={bookmarked}
              onToggleBookmark={handleToggleBookmark}
              onShare={handleShare}
              onTagClick={handleTagClick}
            />
          </div>

          {/* Editorial Sidebar */}
          <div className="lg:col-span-4 min-w-0">
            <Sidebar onJumpToProfile={handleJumpToProfile} />
          </div>
        </div>

        <RelatedSection />
      </main>

      <PublicationsStrip />

      <Footer onGoTop={handleGoTop} />

      {/* Non-blocking Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-50 bg-[#14263c] text-white px-4 py-3 shadow-xl border-b-2 border-[#b69049] flex items-center gap-2.5 text-xs sm:text-sm font-semibold no-print"
        >
          {bookmarked && toast.includes('حفظ') ? (
            <BookmarkCheck className="w-4 h-4 text-[#e2c27f] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#e2c27f] shrink-0" />
          )}
          <span>{toast}</span>
        </div>
      )}

      {/* Search Modal */}
      {modal && modal.type === 'search' && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 no-print"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label="البحث في التقرير وأرشيف بوابة الأهرام"
        >
          <div
            className="bg-white w-full max-w-xl max-h-[85vh] overflow-y-auto border-t-4 border-[#c4161c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#e2e5e9] flex items-center justify-between bg-[#fafbfc]">
              <span className="font-display text-sm font-extrabold text-[#14263c]">
                البحث في التقرير وأخبار بوابة الأهرام
              </span>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="text-[#5a6470] hover:text-[#c4161c] p-1 cursor-pointer transition-colors"
                aria-label="إغلاق النافذة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center border border-[#cfd5dd] focus-within:border-[#c4161c] mb-4 bg-[#fafbfc]">
                <span className="px-3 text-[#5a6470]">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="اكتب كلمة البحث (مثل: الذكاء الاصطناعي، 2006، الأمن السيبراني)..."
                  autoFocus
                  className="flex-1 py-2.5 pl-3 bg-transparent text-sm text-[#14263c] focus:outline-none"
                />
              </div>

              <a
                href={officialSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#14263c] hover:bg-[#c4161c] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>
                  {searchInput.trim()
                    ? `البحث عن «${searchInput.trim()}» في أرشيف بوابة الأهرام`
                    : 'البحث في أرشيف بوابة الأهرام'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="space-y-5">
                <div>
                  <h4 className="text-xs font-bold text-[#c4161c] mb-2 border-b border-[#eceff3] pb-1.5">
                    نتائج داخل التقرير الرئيسي ({searchResults.sections.length})
                  </h4>
                  {searchResults.sections.length === 0 ? (
                    <p className="text-xs text-[#5a6470] py-2">لا توجد محاور مطابقة.</p>
                  ) : (
                    <div className="divide-y divide-[#f0f2f5]">
                      {searchResults.sections.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => {
                            setModal(null);
                            const el = document.getElementById(sec.id);
                            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="w-full text-right py-2.5 hover:bg-[#f8f9fa] cursor-pointer flex items-center justify-between gap-3 group"
                        >
                          <div className="min-w-0">
                            <span className="font-display text-sm font-bold text-[#14263c] group-hover:text-[#c4161c] block truncate">
                              {sec.heading}
                            </span>
                            <span className="text-xs text-[#5a6470] line-clamp-1">{sec.text}</span>
                          </div>
                          <ArrowUpLeft className="w-4 h-4 text-[#c4161c] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#14263c] mb-2 border-b border-[#eceff3] pb-1.5">
                    أخبار وتقارير أخرى على بوابة الأهرام ({searchResults.news.length})
                  </h4>
                  {searchResults.news.length === 0 ? (
                    <p className="text-xs text-[#5a6470] py-2">لا توجد أخبار مطابقة.</p>
                  ) : (
                    <div className="divide-y divide-[#f0f2f5]">
                      {searchResults.news.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          {...(item.featured
                            ? {}
                            : { target: '_blank', rel: 'noopener noreferrer' })}
                          onClick={() => setModal(null)}
                          className="w-full text-right py-2.5 hover:bg-[#f8f9fa] flex items-center justify-between gap-3 group"
                        >
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold text-[#c4161c] block">
                              {item.category}
                            </span>
                            <span className="font-display text-sm font-bold text-[#14263c] group-hover:text-[#c4161c] block">
                              {item.title}
                            </span>
                          </div>
                          {!item.featured && (
                            <ExternalLink className="w-3.5 h-3.5 text-[#727c88] group-hover:text-[#c4161c] shrink-0" />
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
