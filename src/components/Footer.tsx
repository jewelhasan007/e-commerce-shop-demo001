import { FormEvent, useState } from 'react';
import { Category } from '../types/fashion';

interface FooterProps {
  onNavigateCategory: (category: Category) => void;
  onOpenCart: () => void;
}

export function Footer({ onNavigateCategory, onOpenCart }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg(null);
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-[#171615] text-[#ECEAE4]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 sm:pb-12 border-b border-[#2E2C29]">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl tracking-[0.14em] uppercase text-[#F7F6F2] mb-4">
              Maison Roche
            </p>
            <p className="text-[14px] leading-[1.65] text-[#B5B1A8] max-w-[38ch]">
              Independent Parisian house dedicated to architectural tailoring,
              natural undyed fibres, and numbered seasonal wardrobes.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] tracking-[0.12em] uppercase text-[#938F86] mb-4">
              Collections
            </p>
            <ul className="space-y-1 text-[14px] text-[#DCDAD2]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('Outerwear')}
                  className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                >
                  Outerwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('Tailoring')}
                  className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                >
                  Tailoring
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('Knitwear')}
                  className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                >
                  Knitwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('Leather Goods')}
                  className="min-h-[36px] inline-flex items-center hover:text-white transition-colors cursor-pointer"
                >
                  Leather Goods
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[12px] tracking-[0.12em] uppercase text-[#938F86] mb-4">
              Flagship Salons
            </p>
            <ul className="space-y-3 text-[13px] text-[#B5B1A8]">
              <li>
                <span className="text-[#F7F6F2] block">Paris</span>
                24 Rue Saint-Honor&eacute;, 75001
              </li>
              <li>
                <span className="text-[#F7F6F2] block">Milan</span>
                Via Brera 18, 20121
              </li>
              <li>
                <span className="text-[#F7F6F2] block">Tokyo</span>
                Minami-Aoyama 5-Chome, Minato-ku
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[12px] tracking-[0.12em] uppercase text-[#938F86] mb-4">
              Private Client Dispatch
            </p>
            <p className="text-[13px] leading-[1.6] text-[#B5B1A8] mb-4">
              Receive seasonal lookbook notes and early appointments for
              numbered cloth editions.
            </p>

            {subscribedEmail ? (
              <div className="p-3.5 rounded-xl border border-[#3B3834] text-[13px] text-[#F7F6F2]">
                Confirmed for <span className="font-medium">{subscribedEmail}</span>.
                Seasonal notes will arrive prior to public release.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    aria-label="Email address for private client dispatch"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-[16px] sm:text-[13px] bg-[#22201E] border border-[#3B3834] text-[#F7F6F2] placeholder:text-[#7C7870] focus:outline-none focus:border-[#F7F6F2]"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#F7F6F2] text-[#171615] text-[12px] font-medium tracking-[0.06em] uppercase hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-[12px] text-[#E8A598]">{errorMsg}</p>
                )}
              </form>
            )}

            <button
              type="button"
              onClick={onOpenCart}
              className="mt-5 min-h-[40px] inline-flex items-center text-[12px] tracking-[0.06em] uppercase text-[#DCDAD2] border-b border-[#5C5954] pb-0.5 hover:text-white hover:border-white transition-colors cursor-pointer"
            >
              Review Shopping Bag
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#8E8A81]">
          <p>&copy; 2026 Maison Roche Paris. All rights reserved.</p>
          <p>Complimentary Express Courier on Orders Over &euro;450</p>
        </div>
      </div>
    </footer>
  );
}
