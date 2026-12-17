import { ArrowRight } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/collection';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onViewLookbook: () => void;
  onShopHeroCoat: () => void;
}

const STUDIO_STANDARDS = [
  {
    index: '01',
    title: 'Traceable Heritage Mills',
    detail: 'Biella, Como, Ichinomiya & Hawick',
  },
  {
    index: '02',
    title: '48-Hour Paris Dispatch',
    detail: 'Insured express courier worldwide',
  },
  {
    index: '03',
    title: 'Complimentary Alterations',
    detail: 'Blind-stitch sleeve & trouser hemming',
  },
  {
    index: '04',
    title: 'Numbered Small Editions',
    detail: 'Under 180 garments per cloth lot',
  },
];

export function HeroSection({
  onExploreCollection,
  onViewLookbook,
  onShopHeroCoat,
}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E3E1DA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-6 order-2 lg:order-1">
            <div>
              <p className="text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[#6E6A63] mb-4 sm:mb-6">
                Autumn / Winter 2026 &middot; Rue Saint-Honor&eacute;, Paris
              </p>

              <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#171615] text-balance mb-5 sm:mb-6">
                Architectural tailoring cut for unhurried permanence.
              </h1>

              <p className="text-[15px] leading-[1.65] text-[#4E4C48] max-w-[44ch] mb-8 sm:mb-10">
                Double-faced virgin wool, raw Como tussah silk, and 6-ply
                Scottish cashmere shaped in small Parisian atelier runs.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="min-h-[44px] inline-flex items-center justify-center gap-3 px-6 py-3 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium tracking-[0.06em] hover:bg-[#2F2D2B] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onViewLookbook}
                  className="min-h-[44px] inline-flex items-center text-[13px] font-medium tracking-[0.04em] text-[#171615] border-b border-[#171615] pb-0.5 hover:text-[#5E2129] hover:border-[#5E2129] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Seasonal Lookbook
                </button>
              </div>
            </div>

            <div className="mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-[#E3E1DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[13px] text-[#4E4C48]">
                <span className="text-[#171615] font-medium">Featured Look 01</span>
                <span className="mx-2 text-[#A7A39B]" aria-hidden="true">
                  /
                </span>
                <span>Brushed Camel Cashmere Overcoat</span>
              </div>
              <button
                type="button"
                onClick={onShopHeroCoat}
                className="self-start sm:self-auto min-h-[40px] sm:min-h-0 inline-flex items-center text-[12px] font-medium tracking-[0.06em] uppercase text-[#171615] hover:text-[#5E2129] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inspect Piece
              </button>
            </div>
          </div>

          {/* Right Campaign Portrait */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              onClick={onShopHeroCoat}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onShopHeroCoat();
                }
              }}
              aria-label="Inspect Featured Look 01: Brushed Camel Cashmere Overcoat"
              className="group relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[540px] rounded-2xl bg-[#ECEAE4] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615]"
            >
              <ResilientImage
                src={HERO_CAMPAIGN_IMAGE}
                alt="Maison Roche Autumn-Winter 2026 brushed camel cashmere overcoat in sunlit Parisian gallery"
                fallbackLabel="Autumn / Winter 2026 Campaign"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 via-black/25 to-transparent"
              />
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-6 right-4 sm:right-6 flex items-end justify-between gap-4 text-[#F7F6F2] text-[12px] tracking-[0.05em]">
                <span>Campaign Plate 01 &middot; Paris Limestone Gallery</span>
                <span className="tabular-nums shrink-0 font-medium">&euro;1,890</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Atelier Provenance Strip */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#E3E1DA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {STUDIO_STANDARDS.map((item) => (
            <div key={item.index} className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-medium text-[#6E6A63] tabular-nums shrink-0">
                  {item.index}.
                </span>
                <h2 className="text-[14px] font-medium text-[#171615]">
                  {item.title}
                </h2>
              </div>
              <p className="text-[13px] text-[#6E6A63] pl-6">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
