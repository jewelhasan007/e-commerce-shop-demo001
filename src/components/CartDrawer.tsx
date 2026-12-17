import { CheckCircle2, Gift, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CartItem, OrderConfirmation } from '../types/fashion';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  giftPackaging: boolean;
  giftNote: string;
  onToggleGiftPackaging: () => void;
  onGiftNoteChange: (note: string) => void;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 450;
const MAX_GIFT_NOTE_LENGTH = 180;

export function CartDrawer({
  isOpen,
  items,
  giftPackaging,
  giftNote,
  onToggleGiftPackaging,
  onGiftNoteChange,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.priceEur * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 25;
  const orderTotal = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !email.trim().includes('@') ||
      !address.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please complete all recipient and delivery fields.');
      return;
    }

    setFormError(null);
    const randomOrderNum = Math.floor(1040 + Math.random() * 8900);
    setConfirmation({
      orderNumber: `MR-${randomOrderNum}`,
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      giftPackaging,
      giftNote: giftPackaging && giftNote.trim() ? giftNote.trim() : undefined,
      totalEur: orderTotal,
      itemCount: totalCount,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleResetAfterConfirm = () => {
    setStep('bag');
    setConfirmation(null);
    onClose();
  };

  const renderGiftPackagingControl = (textareaId: string) => (
    <div className="p-4 rounded-xl bg-[#EFEFEB] border border-[#DCDAD2] space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <Gift
            className="w-4 h-4 text-[#171615] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div>
            <p className="text-[13px] font-medium text-[#171615] leading-snug">
              Signature Parisian Gift Packaging
            </p>
            <p className="text-[12px] text-[#6E6A63] mt-0.5 leading-relaxed">
              Embossed linen box, grosgrain ribbon &amp; wax-sealed cotton card
              &middot; Complimentary
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={giftPackaging}
          aria-label="Toggle signature Parisian gift packaging"
          onClick={onToggleGiftPackaging}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615] ${
            giftPackaging
              ? 'bg-[#171615] border-[#171615]'
              : 'bg-[#DCDAD2] border-[#C9C6BC]'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-[#F7F6F2] transition-transform duration-150 ${
              giftPackaging ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {giftPackaging && (
        <div className="pt-2 border-t border-[#DCDAD2]">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor={textareaId}
              className="text-[11px] uppercase tracking-[0.06em] text-[#6E6A63]"
            >
              Custom Gift Note (Optional)
            </label>
            <span className="text-[11px] text-[#6E6A63] tabular-nums">
              {giftNote.length} / {MAX_GIFT_NOTE_LENGTH}
            </span>
          </div>
          <textarea
            id={textareaId}
            rows={3}
            maxLength={MAX_GIFT_NOTE_LENGTH}
            value={giftNote}
            onChange={(e) => onGiftNoteChange(e.target.value)}
            placeholder="Write a personal message for the embossed enclosure card..."
            className="w-full px-3 py-2.5 rounded-lg text-[16px] sm:text-[13px] bg-white border border-[#DCDAD2] text-[#171615] placeholder:text-[#8A867E] focus:outline-none focus:border-[#171615] resize-none"
          />
        </div>
      )}
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full sm:rounded-l-2xl overflow-hidden bg-[#F7F6F2] text-[#171615] flex flex-col shadow-2xl border-l border-[#DCDAD2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#E3E1DA] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#171615]">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Client Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step !== 'confirmed' && (
              <p className="text-[12px] text-[#6E6A63] tabular-nums">
                {totalCount} {totalCount === 1 ? 'piece' : 'pieces'} selected
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-11 h-11 rounded-lg flex items-center justify-center border border-[#DCDAD2] hover:border-[#171615] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 sm:py-6">
          {step === 'confirmed' && confirmation ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[#EFEFEB] border border-[#DCDAD2]">
                <div className="flex items-center gap-2.5 text-[#171615] mb-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-[14px] font-semibold">
                    Order #{confirmation.orderNumber} Confirmed &mdash; Preparing
                    Atelier Dispatch
                  </p>
                </div>
                <p className="text-[13px] leading-[1.6] text-[#4E4C48]">
                  A confirmation dossier has been prepared for{' '}
                  <span className="text-[#171615] font-medium">
                    {confirmation.email}
                  </span>
                  . Garments ship within 48 hours from Rue Saint-Honor&eacute;.
                </p>
              </div>

              <dl className="space-y-3 text-[13px] border-t border-b border-[#E3E1DA] py-5">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6A63]">Recipient</dt>
                  <dd className="text-[#171615] font-medium text-right">
                    {confirmation.customerName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6A63]">Destination</dt>
                  <dd className="text-[#171615] text-right">
                    {confirmation.address}, {confirmation.postalCode}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6A63]">Settlement</dt>
                  <dd className="text-[#171615] text-right">
                    {confirmation.paymentMethod}
                  </dd>
                </div>
                {confirmation.giftPackaging && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6E6A63]">Presentation</dt>
                      <dd className="text-[#171615] text-right">
                        Signature Parisian Gift Box
                      </dd>
                    </div>
                    {confirmation.giftNote && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#6E6A63] shrink-0">Enclosure Note</dt>
                        <dd className="text-[#171615] italic text-right">
                          &ldquo;{confirmation.giftNote}&rdquo;
                        </dd>
                      </div>
                    )}
                  </>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6A63]">Total Settled</dt>
                  <dd className="text-[#171615] font-semibold tabular-nums text-right">
                    &euro;{confirmation.totalEur.toLocaleString('en-US')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleResetAfterConfirm}
                className="w-full min-h-[48px] py-3.5 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2F2D2B] transition-colors cursor-pointer"
              >
                Return to Collection
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-display text-2xl text-[#171615] mb-2">
                Your bag is empty
              </p>
              <p className="text-[14px] text-[#6E6A63] max-w-[28ch] mb-6">
                Select garments from the Autumn&ndash;Winter collection to
                prepare your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-6 py-3 rounded-lg bg-[#171615] text-[#F7F6F2] text-[12px] font-medium tracking-[0.06em] uppercase hover:bg-[#2F2D2B] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-6">
              {/* Complimentary Courier Status */}
              <div className="p-3.5 rounded-xl bg-[#EFEFEB] text-[12px] text-[#4E4C48] border border-[#E3E1DA]">
                {remainingForFreeShipping === 0 ? (
                  <span>
                    Complimentary express courier shipping unlocked on this
                    order.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="font-medium text-[#171615] tabular-nums">
                      &euro;{remainingForFreeShipping.toLocaleString('en-US')}
                    </strong>{' '}
                    more for complimentary express courier shipping.
                  </span>
                )}
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-[#E3E1DA]">
                {items.map((item) => (
                  <li key={item.key} className="py-5 flex gap-4">
                    <div className="w-20 h-20 rounded-lg bg-[#ECEAE4] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[14px] font-medium text-[#171615] leading-snug">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => onRemoveItem(item.key)}
                            className="min-w-[36px] min-h-[36px] -mr-2 -mt-1 rounded-lg flex items-center justify-center text-[#8A867E] hover:text-[#171615] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#6E6A63] mt-1">
                          {item.color} &middot; Size {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-lg overflow-hidden border border-[#DCDAD2] bg-white">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            className="w-9 h-9 flex items-center justify-center text-[#4E4C48] hover:text-[#171615] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            className="w-9 h-9 flex items-center justify-center text-[#4E4C48] hover:text-[#171615] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-[14px] font-medium text-[#171615] tabular-nums">
                          &euro;
                          {(item.priceEur * item.quantity).toLocaleString(
                            'en-US'
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {renderGiftPackagingControl('bag-gift-note')}
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
              noValidate
            >
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[12px] uppercase tracking-[0.06em] text-[#6E6A63] mb-1.5"
                >
                  Recipient Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Claire Beaumont"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-[16px] sm:text-[14px] bg-white border border-[#DCDAD2] text-[#171615] focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-[12px] uppercase tracking-[0.06em] text-[#6E6A63] mb-1.5"
                >
                  Client Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@atelier.fr"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-[16px] sm:text-[14px] bg-white border border-[#DCDAD2] text-[#171615] focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-[12px] uppercase tracking-[0.06em] text-[#6E6A63] mb-1.5"
                >
                  Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Rue de Rivoli, Paris"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-[16px] sm:text-[14px] bg-white border border-[#DCDAD2] text-[#171615] focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block text-[12px] uppercase tracking-[0.06em] text-[#6E6A63] mb-1.5"
                >
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="75004"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-[16px] sm:text-[14px] bg-white border border-[#DCDAD2] text-[#171615] focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div>
                <span className="block text-[12px] uppercase tracking-[0.06em] text-[#6E6A63] mb-2">
                  Payment Terms
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Card', 'Cash on Delivery'] as const).map((method) => {
                    const isSelected = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`min-h-[44px] py-2.5 px-3 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#171615] text-[#F7F6F2] border-[#171615]'
                            : 'bg-white text-[#171615] border-[#DCDAD2] hover:border-[#171615]'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
                {paymentMethod === 'Cash on Delivery' && (
                  <p className="text-[12px] text-[#6E6A63] mt-2">
                    Courier verification required upon parcel handoff. Total due
                    at delivery:{' '}
                    <span className="text-[#171615] font-medium tabular-nums">
                      &euro;{orderTotal.toLocaleString('en-US')}
                    </span>
                    .
                  </p>
                )}
              </div>

              {renderGiftPackagingControl('checkout-gift-note')}

              {formError && (
                <p className="text-[13px] text-[#8B2626]">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-5 sm:px-6 py-5 border-t border-[#E3E1DA] bg-[#EFEFEB] space-y-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#4E4C48]">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  &euro;{subtotal.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between text-[#4E4C48]">
                <span>Express Courier</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : `€${shippingFee}`}
                </span>
              </div>
              {giftPackaging && (
                <div className="flex justify-between text-[#4E4C48]">
                  <span>Parisian Gift Packaging</span>
                  <span>Complimentary</span>
                </div>
              )}
              <div className="flex justify-between text-[15px] font-semibold text-[#171615] pt-2 border-t border-[#DCDAD2]">
                <span>Total</span>
                <span className="tabular-nums">
                  &euro;{orderTotal.toLocaleString('en-US')}
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[48px] py-3.5 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2F2D2B] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="min-h-[48px] px-4 py-3.5 rounded-lg border border-[#171615] text-[#171615] text-[12px] font-medium uppercase tracking-[0.06em] hover:bg-white transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 min-h-[48px] py-3.5 rounded-lg bg-[#171615] text-[#F7F6F2] text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-[#2F2D2B] transition-colors cursor-pointer"
                >
                  Confirm Order (&euro;{orderTotal.toLocaleString('en-US')})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
