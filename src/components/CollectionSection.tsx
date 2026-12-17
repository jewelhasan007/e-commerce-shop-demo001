import { Check, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Category, Product } from '../types/fashion';
import { ResilientImage } from './ResilientImage';

interface CollectionSectionProps {
  products: Product[];
  activeCategory: Category;
  searchQuery: string;
  recentlyAddedId: string | null;
  onSelectCategory: (category: Category) => void;
  onSearchChange: (query: string) => void;
  onInspectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: Category[] = [
  'All Pieces',
  'Outerwear',
  'Tailoring',
  'Knitwear',
  'Leather Goods',
];

export function CollectionSection({
  products,
  activeCategory,
  searchQuery,
  recentlyAddedId,
  onSelectCategory,
  onSearchChange,
  onInspectProduct,
  onQuickAdd,
}: CollectionSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === 'All Pieces' || product.category === activeCategory;
      const normalized = searchQuery.trim().toLowerCase();
      const matchesQuery =
        normalized.length === 0 ||
        product.name.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized) ||
        product.millOrigin.toLowerCase().includes(normalized) ||
        product.fabricComposition.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceEur - b.priceEur;
      if (sortBy === 'price-desc') return b.priceEur - a.priceEur;
      return 0;
    });

  return (
    <section
      id="collection"
      className="border-b border-[#E3E1DA] bg-[#F7F6F2]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24">
        {/* Section Heading & Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#E3E1DA]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2.5 sm:mb-3">
                Ready-to-Wear &amp; Leather Goods
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-normal text-[#171615] text-balance">
                Autumn&ndash;Winter Wardrobe Edition
              </h2>
            </div>
            <span className="text-[12px] text-[#6E6A63] tabular-nums xl:hidden shrink-0">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 sm:gap-4">
            {/* Clean Segmented Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="flex items-center gap-1 p-1 rounded-xl bg-[#ECEAE4] overflow-x-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-lg text-[12px] font-medium tracking-[0.03em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615] ${
                      isActive
                        ? 'bg-[#F7F6F2] text-[#171615] shadow-xs'
                        : 'text-[#5C5954] hover:text-[#171615]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Input */}
              <div className="relative flex-1 sm:min-w-[220px]">
                <Search
                  className="w-4 h-4 text-[#6E6A63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search cloth, mill, piece..."
                  aria-label="Search garments, fabrics, or mills"
                  className="w-full min-h-[44px] sm:min-h-[40px] pl-9 pr-9 py-2 rounded-lg text-[16px] sm:text-[13px] bg-white border border-[#DCDAD2] text-[#171615] placeholder:text-[#8A867E] focus:outline-none focus:border-[#171615] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => onSearchChange('')}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-[#6E6A63] hover:text-[#171615] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <select
                aria-label="Sort garments"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-lg text-[14px] sm:text-[12px] font-medium bg-white border border-[#DCDAD2] text-[#171615] focus:outline-none focus:border-[#171615] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 sm:py-20 text-center max-w-md mx-auto">
            <p className="font-display text-2xl text-[#171615] mb-2">
              No matching garments found
            </p>
            <p className="text-[14px] text-[#6E6A63] mb-6">
              Adjust your category selection or clear your cloth search to view
              the complete Autumn&ndash;Winter release.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All Pieces');
                onSearchChange('');
                setSortBy('featured');
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium hover:bg-[#2F2D2B] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
            {filteredProducts.map((product) => {
              const isJustAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col transition-transform duration-200 ease-out lg:hover:-translate-y-0.5"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] rounded-xl bg-[#ECEAE4] overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615]"
                      aria-label={`Inspect ${product.name}`}
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </button>

                    {/* Desktop Hover Quick Bar */}
                    <div className="hidden lg:flex absolute inset-x-3 bottom-3 items-center justify-between gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="px-3.5 py-2 rounded-lg bg-[#F7F6F2]/95 text-[#171615] text-[12px] font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect Piece
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#171615]/95 text-[#F7F6F2] text-[12px] font-medium hover:bg-[#171615] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <span>Quick Add ({product.sizes[0]})</span>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata */}
                  <div className="flex items-center justify-between gap-3 text-[11px] sm:text-[12px] tracking-[0.06em] uppercase text-[#6E6A63] mb-1.5">
                    <span className="truncate">
                      {product.category} &middot; {product.millOrigin}
                    </span>
                    <span className="shrink-0 text-[#4E4C48]">
                      {product.availability}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="text-left text-[16px] font-semibold text-[#171615] group-hover:text-[#5E2129] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <span className="text-[15px] font-medium text-[#171615] tabular-nums shrink-0">
                      &euro;{product.priceEur.toLocaleString('en-US')}
                    </span>
                  </div>

                  <p className="text-[13px] text-[#6E6A63] mt-1 truncate">
                    {product.fabricComposition}
                  </p>

                  {/* Mobile/Tablet Touch Action Row */}
                  <div className="flex lg:hidden items-center gap-2.5 mt-3.5">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="flex-1 min-h-[44px] px-3 py-2 rounded-lg border border-[#DCDAD2] bg-white text-[#171615] text-[12px] font-medium tracking-[0.04em] active:bg-[#ECEAE4] transition-colors cursor-pointer"
                    >
                      Inspect Piece
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="flex-1 min-h-[44px] px-3 py-2 rounded-lg bg-[#171615] text-[#F7F6F2] text-[12px] font-medium tracking-[0.04em] active:bg-[#2F2D2B] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Quick Add ({product.sizes[0]})</span>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
