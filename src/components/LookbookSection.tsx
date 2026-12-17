import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { LOOKBOOK_ENTRIES } from '../data/collection';
import { Product } from '../types/fashion';
import { ResilientImage } from './ResilientImage';

interface LookbookSectionProps {
  products: Product[];
  onInspectProduct: (product: Product) => void;
}

export function LookbookSection({
  products,
  onInspectProduct,
}: LookbookSectionProps) {
  const [activeLookId, setActiveLookId] = useState(LOOKBOOK_ENTRIES[0].id);

  const activeLook =
    LOOKBOOK_ENTRIES.find((entry) => entry.id === activeLookId) ??
    LOOKBOOK_ENTRIES[0];

  const featuredProducts = activeLook.featuredProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section id="lookbook" className="border-b border-[#E3E1DA] bg-[#F2F0EA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24">
        {/* Top Lookbook Switcher Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-10 border-b border-[#DCDAD2]">
          <div>
            <p className="text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2.5 sm:mb-3">
              Seasonal Study &amp; Craftsmanship
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-normal text-[#171615] text-balance">
              The Architecture of Drape
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select seasonal look"
            className="flex items-center gap-1 p-1 rounded-xl bg-[#E5E2DA] self-start md:self-auto max-w-full overflow-x-auto"
          >
            {LOOKBOOK_ENTRIES.map((entry) => {
              const isSelected = entry.id === activeLook.id;
              return (
                <button
                  key={entry.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveLookId(entry.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-[12px] font-medium tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#F7F6F2] text-[#171615] shadow-xs'
                      : 'text-[#5C5954] hover:text-[#171615]'
                  }`}
                >
                  {entry.lookNumber}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Lookbook + Atelier Craftsmanship Split */}
        <div className="pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 rounded-2xl bg-[#ECEAE4] overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
            <ResilientImage
              src={activeLook.image}
              alt={activeLook.imageAlt}
              fallbackLabel={activeLook.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div
            id="atelier"
            className="lg:col-span-6 flex flex-col justify-between py-1 lg:py-2"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-[12px] tracking-[0.08em] uppercase text-[#6E6A63] mb-3">
                <span>{activeLook.lookNumber}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{activeLook.subtitle}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#171615] mb-3 sm:mb-4">
                {activeLook.title}
              </h3>

              <p className="text-[15px] leading-[1.65] text-[#4E4C48] max-w-[54ch] mb-7 sm:mb-8">
                {activeLook.notes}
              </p>

              {/* Atelier Tailoring Architecture Note & Minimal Pattern Schematic */}
              <div className="border-t border-b border-[#DCDAD2] py-5 sm:py-6 mb-7 sm:mb-8 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                <div className="sm:col-span-4 flex justify-start sm:justify-start">
                  <svg
                    viewBox="0 0 140 110"
                    className="w-32 sm:w-36 h-24 sm:h-28 text-[#4E4C48]"
                    fill="none"
                    aria-label="Tailoring lapel and shoulder construction draft"
                  >
                    <path
                      d="M24 22 L54 14 L70 28 L86 14 L116 22 L124 94 L16 94 Z"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <path
                      d="M54 14 L64 52 L70 28 L76 52 L86 14"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <line
                      x1="70"
                      y1="28"
                      x2="70"
                      y2="94"
                      stroke="currentColor"
                      strokeWidth="0.75"
                      strokeDasharray="3 3"
                    />
                    <circle cx="64" cy="64" r="2" fill="currentColor" />
                    <circle cx="64" cy="78" r="2" fill="currentColor" />
                  </svg>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-[12px] tracking-[0.08em] uppercase text-[#6E6A63] mb-1.5">
                    Paris Atelier Construction
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[#4E4C48]">
                    Each shoulder is basted by hand with floating horsehair
                    canvas and genuine buffalo horn closures, allowing the cloth
                    to mold quietly to the wearer over decades.
                  </p>
                </div>
              </div>
            </div>

            {/* Shop Pieces Featured in This Look */}
            <div>
              <p className="text-[12px] tracking-[0.1em] uppercase text-[#6E6A63] mb-3 sm:mb-4">
                Featured in {activeLook.lookNumber}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {featuredProducts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onInspectProduct(item)}
                    className="min-h-[68px] flex items-center justify-between gap-4 p-4 rounded-xl bg-[#F7F6F2] border border-[#DCDAD2] hover:border-[#171615] active:bg-[#ECEAE4] transition-colors text-left cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.06em] text-[#6E6A63] mb-0.5">
                        {item.category}
                      </p>
                      <p className="text-[14px] font-medium text-[#171615] truncate">
                        {item.name}
                      </p>
                      <p className="text-[13px] text-[#4E4C48] tabular-nums mt-1">
                        &euro;{item.priceEur.toLocaleString('en-US')}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#6E6A63] group-hover:text-[#171615] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
