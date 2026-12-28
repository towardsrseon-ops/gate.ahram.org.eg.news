import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TICKER_ITEMS } from '../data/articleData';

export const TickerBar: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const loopItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-[#f1f3f5] border-b border-[#dfe3e8] no-print" aria-label="شريط آخر الأخبار">
      <div className="max-w-[1260px] mx-auto px-4 flex items-stretch h-10 overflow-hidden">
        <div className="bg-[#c4161c] text-white px-3.5 sm:px-4 flex items-center gap-2 shrink-0 z-10">
          <span className="font-display font-bold text-xs sm:text-[13px] whitespace-nowrap">
            آخر الأخبار
          </span>
        </div>

        <div className="flex-1 overflow-hidden flex items-center relative px-3">
          <div className={`ticker-track ${paused ? 'paused' : ''}`}>
            {loopItems.map((item, idx) =>
              item.featured ? (
                <React.Fragment key={`${item.id}-${idx}`}>
                  <a
                    href={item.href}
                    className="text-xs sm:text-[13px] font-semibold transition-colors text-[#c4161c] hover:text-[#9e1116] px-4"
                  >
                    {item.title}
                  </a>
                  <span className="text-[#c4161c]/60 font-bold select-none" aria-hidden="true">
                    |
                  </span>
                </React.Fragment>
              ) : (
                <React.Fragment key={`${item.id}-${idx}`}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-[13px] font-semibold transition-colors text-[#1b1f24] hover:text-[#c4161c] px-4"
                  >
                    {item.title}
                  </a>
                  <span className="text-[#c4161c]/60 font-bold select-none" aria-hidden="true">
                    |
                  </span>
                </React.Fragment>
              )
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="px-2.5 text-[#4a5568] hover:text-[#c4161c] hover:bg-[#e5e8ec] flex items-center justify-center shrink-0 cursor-pointer transition-colors border-r border-[#dfe3e8]"
          aria-label={paused ? 'تشغيل شريط الأخبار' : 'إيقاف شريط الأخبار مؤقتاً'}
          title={paused ? 'تشغيل' : 'إيقاف مؤقت'}
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
