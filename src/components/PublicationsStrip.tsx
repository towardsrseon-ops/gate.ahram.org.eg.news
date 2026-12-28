import React from 'react';
import { PUBLICATIONS, type PublicationItem } from '../data/articleData';

interface PublicationsStripProps {
  onSelectPublication: (pub: PublicationItem) => void;
}

export const PublicationsStrip: React.FC<PublicationsStripProps> = ({ onSelectPublication }) => {
  return (
    <section
      id="public"
      className="bg-[#f4f5f7] border-y border-[#dfe3e8] mt-14 no-print"
      aria-label="إصدارات مؤسسة الأهرام"
    >
      <div className="max-w-[1260px] mx-auto px-4 py-7">
        <div className="flex flex-col md:flex-row md:items-stretch gap-5">
          <div className="md:w-44 shrink-0 bg-[#14263c] text-white p-4 flex flex-col items-center justify-center text-center border-b-4 border-[#b69049]">
            <h3 className="font-display text-base font-extrabold leading-snug">
              إصدارات
              <br />
              مؤسسة الأهرام
            </h3>
            <span className="text-[10px] text-slate-300 mt-1">منذ 1875</span>
          </div>

          <div className="flex-1 overflow-x-auto no-scrollbar">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 min-w-[260px]">
              {PUBLICATIONS.map((pub) => (
                <button
                  key={pub.id}
                  type="button"
                  onClick={() => onSelectPublication(pub)}
                  className="bg-white border border-[#e2e5e9] hover:border-[#c4161c]/50 px-3 py-3.5 text-center transition-all hover:shadow-sm cursor-pointer flex flex-col items-center justify-center min-h-[70px] group"
                >
                  <span
                    className={`font-display font-black text-sm leading-tight text-[#14263c] group-hover:text-[#c4161c] transition-colors ${
                      pub.latinSubtitle ? 'tracking-tight' : ''
                    }`}
                  >
                    {pub.name}
                  </span>
                  {pub.latinSubtitle && (
                    <span className="text-[10px] text-[#697380] mt-0.5 font-medium">
                      {pub.latinSubtitle}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
