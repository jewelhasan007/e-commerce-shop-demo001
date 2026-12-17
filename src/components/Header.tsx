import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Category } from '../types/fashion';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateCategory: (category: Category) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  cartCount,
  onOpenCart,
  onNavigateCategory,
  onNavigateSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#E3E1DA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl sm:text-2xl font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#171615] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
        >
          Maison Roche
        </a>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.06em] text-[#4E4C48]"
        >
          <button
            type="button"
            onClick={() => onNavigateCategory('All Pieces')}
            className="hover:text-[#171615] transition-colors duration-150 border-b border-transparent hover:border-[#171615] py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => onNavigateCategory('Outerwear')}
            className="hover:text-[#171615] transition-colors duration-150 border-b border-transparent hover:border-[#171615] py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
          >
            Outerwear
          </button>
          <button
            type="button"
            onClick={() => onNavigateCategory('Tailoring')}
            className="hover:text-[#171615] transition-colors duration-150 border-b border-transparent hover:border-[#171615] py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
          >
            Tailoring
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('lookbook')}
            className="hover:text-[#171615] transition-colors duration-150 border-b border-transparent hover:border-[#171615] py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
          >
            Lookbook
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('atelier')}
            className="hover:text-[#171615] transition-colors duration-150 border-b border-transparent hover:border-[#171615] py-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171615]"
          >
            Atelier
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="min-h-[40px] px-4 py-2 rounded-lg text-[13px] font-medium tracking-[0.04em] bg-[#171615] text-[#F7F6F2] hover:bg-[#2F2D2B] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615]"
          >
            Bag ({cartCount})
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] rounded-lg flex items-center justify-center text-[#171615] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E3E1DA] bg-[#F7F6F2] px-4 sm:px-6 py-3 flex flex-col text-[15px] text-[#171615]">
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateCategory('All Pieces'))}
            className="min-h-[44px] flex items-center justify-between text-left py-2.5 border-b border-[#ECEAE4] active:bg-[#ECEAE4]/60"
          >
            <span>Collections</span>
            <span className="text-[12px] text-[#6E6A63]">01</span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateCategory('Outerwear'))}
            className="min-h-[44px] flex items-center justify-between text-left py-2.5 border-b border-[#ECEAE4] active:bg-[#ECEAE4]/60"
          >
            <span>Outerwear</span>
            <span className="text-[12px] text-[#6E6A63]">02</span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateCategory('Tailoring'))}
            className="min-h-[44px] flex items-center justify-between text-left py-2.5 border-b border-[#ECEAE4] active:bg-[#ECEAE4]/60"
          >
            <span>Tailoring</span>
            <span className="text-[12px] text-[#6E6A63]">03</span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateSection('lookbook'))}
            className="min-h-[44px] flex items-center justify-between text-left py-2.5 border-b border-[#ECEAE4] active:bg-[#ECEAE4]/60"
          >
            <span>Lookbook</span>
            <span className="text-[12px] text-[#6E6A63]">04</span>
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateSection('atelier'))}
            className="min-h-[44px] flex items-center justify-between text-left py-2.5 active:bg-[#ECEAE4]/60"
          >
            <span>Atelier</span>
            <span className="text-[12px] text-[#6E6A63]">05</span>
          </button>
        </div>
      )}
    </header>
  );
}
