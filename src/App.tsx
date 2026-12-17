import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LookbookSection } from './components/LookbookSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/collection';
import { CartItem, Category, Product } from './types/fashion';

const CART_STORAGE_KEY = 'maison_roche_bag_v1';
const GIFT_STORAGE_KEY = 'maison_roche_gift_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialGift(): { enabled: boolean; note: string } {
  try {
    const raw = window.localStorage.getItem(GIFT_STORAGE_KEY);
    if (!raw) return { enabled: false, note: '' };
    const parsed = JSON.parse(raw);
    return {
      enabled: Boolean(parsed?.enabled),
      note: typeof parsed?.note === 'string' ? parsed.note : '',
    };
  } catch {
    return { enabled: false, note: '' };
  }
}

export default function App() {
  const initialGift = loadInitialGift();
  const [activeCategory, setActiveCategory] = useState<Category>('All Pieces');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [giftPackaging, setGiftPackaging] = useState<boolean>(initialGift.enabled);
  const [giftNote, setGiftNote] = useState<string>(initialGift.note);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [bagNotice, setBagNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        GIFT_STORAGE_KEY,
        JSON.stringify({ enabled: giftPackaging, note: giftNote })
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [giftPackaging, giftNote]);

  useEffect(() => {
    const isOverlayOpen = Boolean(selectedProduct) || isCartOpen;
    document.body.style.overflow = isOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct, isCartOpen]);

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateCategory = (category: Category) => {
    setActiveCategory(category);
    scrollToElement('collection');
  };

  const handleAddToBag = (product: Product, size: string, color: string) => {
    const key = `${product.id}::${size}::${color}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          priceEur: product.priceEur,
          image: product.image,
          size,
          color,
          quantity: 1,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[0] ?? 'One Size';
    const defaultColor = product.colors[0]?.name ?? 'Default';
    handleAddToBag(product, defaultSize, defaultColor);
    setRecentlyAddedId(product.id);
    setBagNotice(`${product.name} (${defaultSize}) added to bag.`);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
    window.setTimeout(() => {
      setBagNotice((curr) =>
        curr === `${product.name} (${defaultSize}) added to bag.` ? null : curr
      );
    }, 4000);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setGiftPackaging(false);
    setGiftNote('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#171615]">
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateCategory={handleNavigateCategory}
        onNavigateSection={scrollToElement}
      />

      <main className="flex-1">
        <HeroSection
          onExploreCollection={() => scrollToElement('collection')}
          onViewLookbook={() => scrollToElement('lookbook')}
          onShopHeroCoat={() => setSelectedProduct(PRODUCTS[0])}
        />

        <CollectionSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          recentlyAddedId={recentlyAddedId}
          onSelectCategory={setActiveCategory}
          onSearchChange={setSearchQuery}
          onInspectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        <LookbookSection
          products={PRODUCTS}
          onInspectProduct={setSelectedProduct}
        />
      </main>

      <Footer
        onNavigateCategory={handleNavigateCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {bagNotice && !isCartOpen && !selectedProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-sm rounded-xl bg-[#171615] text-[#F7F6F2] px-4 py-3 shadow-xl border border-[#2E2C29] flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0 text-[13px]">
            <Check className="w-4 h-4 shrink-0 text-[#D8D3C8]" aria-hidden="true" />
            <span className="truncate">{bagNotice}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setBagNotice(null);
                setIsCartOpen(true);
              }}
              className="text-[12px] font-medium uppercase tracking-[0.06em] underline underline-offset-4 hover:text-white cursor-pointer whitespace-nowrap"
            >
              View Bag
            </button>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setBagNotice(null)}
              className="p-1 text-[#A7A39B] hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onOpenBag={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        giftPackaging={giftPackaging}
        giftNote={giftNote}
        onToggleGiftPackaging={() => setGiftPackaging((prev) => !prev)}
        onGiftNoteChange={setGiftNote}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
