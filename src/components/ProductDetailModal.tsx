import { Check, Ruler, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types/fashion';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, color: string) => void;
  onOpenBag: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
  onOpenBag,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? 'One Size');
      setSelectedColor(product.colors[0]?.name ?? 'Default');
      setShowSizeGuide(false);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedSize, selectedColor);
    setJustAdded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#F7F6F2] text-[#171615] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment details"
          className="fixed sm:absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-lg flex items-center justify-center bg-[#F7F6F2]/95 hover:bg-white text-[#171615] border border-[#DCDAD2] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Gallery */}
        <div className="lg:col-span-7 bg-[#ECEAE4] flex flex-col">
          <div className="aspect-[4/3] lg:h-full w-full overflow-hidden">
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 px-5 pt-6 pb-0 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] sm:text-[12px] tracking-[0.08em] uppercase text-[#6E6A63] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums">{product.sku}</span>
            </div>

            <h2
              id="pdp-title"
              className="font-display text-2xl sm:text-3xl font-normal leading-tight text-[#171615] mb-3"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E3E1DA]">
              <span className="text-xl font-medium text-[#171615] tabular-nums">
                &euro;{product.priceEur.toLocaleString('en-US')}
              </span>
              <span className="text-[12px] tracking-[0.06em] uppercase text-[#4E4C48]">
                {product.availability}
              </span>
            </div>

            <p className="text-[14px] leading-[1.65] text-[#4E4C48] mt-5 mb-6">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-[12px] mb-2.5">
                <span className="uppercase tracking-[0.08em] text-[#6E6A63]">
                  Shade
                </span>
                <span className="font-medium text-[#171615]">
                  {selectedColor}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const isActive = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#171615] bg-white text-[#171615] font-medium'
                          : 'border-[#DCDAD2] bg-transparent text-[#4E4C48] hover:border-[#8A867E]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-black/15 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-[12px] mb-2.5">
                <span className="uppercase tracking-[0.08em] text-[#6E6A63]">
                  Size
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="min-h-[36px] inline-flex items-center gap-1.5 text-[#171615] hover:text-[#5E2129] transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showSizeGuide ? 'Hide Measurements' : 'Garment Measurements'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[44px] py-2.5 rounded-lg text-[13px] font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#171615] text-[#F7F6F2] border-[#171615]'
                          : 'bg-white text-[#171615] border-[#DCDAD2] hover:border-[#171615]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-4 p-4 rounded-xl bg-[#EFEFEB] border border-[#DCDAD2] overflow-x-auto">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#6E6A63] mb-2.5">
                    Garment Specifications (cm)
                  </p>
                  <table className="w-full min-w-[260px] text-[12px] text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-[#DCDAD2] text-[#6E6A63]">
                        <th className="py-1.5 font-medium">Size</th>
                        <th className="py-1.5 font-medium">Chest / Width</th>
                        <th className="py-1.5 font-medium">Shoulder / Rise</th>
                        <th className="py-1.5 font-medium">Length</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.measurements.map((row) => (
                        <tr
                          key={row.size}
                          className="border-b border-[#E3E1DA] last:border-b-0"
                        >
                          <td className="py-1.5 font-medium text-[#171615]">
                            {row.size}
                          </td>
                          <td className="py-1.5 text-[#4E4C48]">{row.chestCm}</td>
                          <td className="py-1.5 text-[#4E4C48]">
                            {row.shoulderCm}
                          </td>
                          <td className="py-1.5 text-[#4E4C48]">
                            {row.lengthCm}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Fabric & Provenance Spec List */}
            <dl className="border-t border-[#E3E1DA] pt-4 space-y-2 text-[13px] mb-6 sm:mb-8">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E6A63]">Cloth Origin</dt>
                <dd className="text-[#171615] font-medium text-right">
                  {product.millOrigin}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E6A63]">Composition</dt>
                <dd className="text-[#171615] text-right">
                  {product.fabricComposition}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E6A63]">Weight</dt>
                <dd className="text-[#171615] tabular-nums text-right">
                  {product.fabricWeight}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6E6A63]">Care</dt>
                <dd className="text-[#4E4C48] text-right">{product.careNote}</dd>
              </div>
            </dl>
          </div>

          {/* Sticky Mobile Buy Bar / Desktop Footer Action */}
          <div className="sticky bottom-0 -mx-5 px-5 py-3.5 sm:static sm:mx-0 sm:p-0 bg-[#F7F6F2]/95 backdrop-blur-sm sm:bg-transparent border-t border-[#E3E1DA] sm:border-t-0 space-y-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full min-h-[48px] py-3.5 px-6 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2F2D2B] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to Shopping Bag</span>
                </>
              ) : (
                <span>
                  Add to Bag &mdash; &euro;{product.priceEur.toLocaleString('en-US')}
                </span>
              )}
            </button>

            {justAdded && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBag();
                }}
                className="w-full min-h-[44px] py-2.5 px-6 rounded-lg border border-[#171615] text-[#171615] text-[12px] font-medium tracking-[0.06em] uppercase hover:bg-[#ECEAE4] transition-colors cursor-pointer"
              >
                View Shopping Bag &amp; Checkout
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
