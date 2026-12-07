import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CAFE_INFO,
  CartLineItem,
  GENERATED_IMAGES,
  PICKUP_SLOTS,
  PickupOrder,
  formatCurrency,
} from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

interface OrderBagDrawerProps {
  isOpen: boolean;
  items: CartLineItem[];
  lastConfirmedOrder: PickupOrder | null;
  onClose: () => void;
  onUpdateQuantity: (lineId: string, delta: number) => void;
  onRemoveLine: (lineId: string) => void;
  onSubmitOrder: (customerName: string, customerPhone: string, pickupSlot: string) => void;
  onStartNewOrder: () => void;
}

const OAKLAND_TAX_RATE = 0.1025;

export function OrderBagDrawer({
  isOpen,
  items,
  lastConfirmedOrder,
  onClose,
  onUpdateQuantity,
  onRemoveLine,
  onSubmitOrder,
  onStartNewOrder,
}: OrderBagDrawerProps) {
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [showingReceipt, setShowingReceipt] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && showingReceipt) {
      setShowingReceipt(false);
    }
  }, [items.length, showingReceipt]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const tax = subtotal * OAKLAND_TAX_RATE;
  const total = subtotal + tax;

  const handlePlaceOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const digitsOnly = customerPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your name for the pickup counter.');
      return;
    }
    if (digitsOnly.length < 7) {
      setFormError('Please enter a valid phone number so we can text when ready.');
      return;
    }

    setFormError('');
    onSubmitOrder(trimmedName, customerPhone.trim(), pickupSlot);
    setShowingReceipt(true);
  };

  const showReceiptView =
    (showingReceipt || (items.length === 0 && lastConfirmedOrder !== null)) &&
    lastConfirmedOrder !== null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1410]/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF7F2] border-l border-[#DCD2C2] w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#DCD2C2] bg-[#F6F1E9] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={GENERATED_IMAGES.logo}
              alt="Mohka House logo"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover ring-1 ring-[#B48341]/70 bg-[#1C1410] shrink-0"
            />
            <div>
              <h2
                id="order-bag-title"
                className="font-serif text-2xl font-semibold text-[#1E1612] leading-tight"
              >
                {showReceiptView ? 'Pickup Confirmed' : 'Your Pickup Bag'}
              </h2>
              <p className="text-xs text-[#5E4E43] mt-0.5">
                {CAFE_INFO.addressLine1} · {CAFE_INFO.neighborhood}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#5E4E43] hover:text-[#1E1612] hover:bg-[#EFE8DC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        {showReceiptView && lastConfirmedOrder ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-5 rounded-xl bg-[#EFE8DC] border border-[#DCD2C2]">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#A6482E] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="font-mono tabular-nums text-xs text-[#A6482E] font-medium">
                    Order #{lastConfirmedOrder.orderNumber}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E1612] mt-0.5">
                    Brewing for {lastConfirmedOrder.customerName}
                  </h3>
                  <p className="text-sm text-[#5E4E43] mt-1.5">
                    Pickup window: <strong className="text-[#1E1612]">{lastConfirmedOrder.pickupSlot}</strong>
                  </p>
                  <p className="text-xs text-[#5E4E43] mt-1">
                    Pay at the counter upon arrival at {CAFE_INFO.fullAddress}.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#5E4E43]">
                Order Summary
              </p>
              <ul className="divide-y divide-[#DCD2C2] border-y border-[#DCD2C2]">
                {lastConfirmedOrder.items.map((line) => (
                  <li key={line.lineId} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1E1612]">
                        {line.quantity} × {line.name}
                      </p>
                      <p className="text-xs text-[#5E4E43] mt-0.5">{line.summary}</p>
                    </div>
                    <span className="font-mono tabular-nums text-sm text-[#1E1612] shrink-0">
                      {formatCurrency(line.unitPrice * line.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="space-y-1.5 pt-2 text-sm">
                <div className="flex justify-between text-[#5E4E43]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(lastConfirmedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5E4E43]">
                  <span>Estimated Oakland Tax</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(lastConfirmedOrder.tax)}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-[#1E1612] pt-2 border-t border-[#DCD2C2]">
                  <span>Total Due at Counter</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(lastConfirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowingReceipt(false);
                onStartNewOrder();
                onClose();
              }}
              className="w-full px-5 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#1E1612] hover:bg-[#2E231D] rounded-lg transition-colors cursor-pointer min-h-[44px]"
            >
              Start Another Order
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#EFE8DC] flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-[#5E4E43]" strokeWidth={1.6} />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1E1612] mb-2">
              Your bag is empty
            </h3>
            <p className="text-sm text-[#5E4E43] max-w-xs mb-6 leading-relaxed">
              Add a Haraz spiced coffee, Adeni chai, or warm honeycomb bread to schedule pickup at
              our Dimond District counter.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors cursor-pointer min-h-[42px]"
            >
              Browse the Menu
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="flex-1 overflow-y-auto flex flex-col">
            <div className="p-6 space-y-6 flex-1">
              {/* Itemized List */}
              <ul className="divide-y divide-[#DCD2C2]">
                {items.map((line) => (
                  <li key={line.lineId} className="py-4 first:pt-0 flex gap-3.5">
                    <div className="w-16 h-14 rounded-lg overflow-hidden border border-[#DCD2C2] shrink-0">
                      <ResilientImage
                        src={line.image}
                        alt={line.name}
                        fallbackTitle={line.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#1E1612] leading-snug">
                          {line.name}
                        </h4>
                        <span className="font-mono tabular-nums text-sm font-medium text-[#1E1612] shrink-0">
                          {formatCurrency(line.unitPrice * line.quantity)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5E4E43] mt-1 leading-relaxed">{line.summary}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#DCD2C2] bg-[#F6F1E9] rounded-md">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${line.name}`}
                            onClick={() => onUpdateQuantity(line.lineId, -1)}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1E1612] hover:bg-[#EFE8DC] rounded-l-md cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono tabular-nums text-xs font-medium text-[#1E1612]">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${line.name}`}
                            onClick={() => onUpdateQuantity(line.lineId, 1)}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1E1612] hover:bg-[#EFE8DC] rounded-r-md cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveLine(line.lineId)}
                          aria-label={`Remove ${line.name}`}
                          className="inline-flex items-center gap-1 text-xs text-[#5E4E43] hover:text-[#A6482E] transition-colors cursor-pointer py-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pickup Window */}
              <div className="pt-4 border-t border-[#DCD2C2] space-y-3">
                <label
                  htmlFor="pickup-slot"
                  className="flex items-center gap-2 text-sm font-semibold text-[#1E1612]"
                >
                  <Clock className="w-4 h-4 text-[#A6482E]" strokeWidth={1.75} />
                  <span>Pickup Window (Open until 9:30 PM)</span>
                </label>
                <select
                  id="pickup-slot"
                  value={pickupSlot}
                  onChange={(e) => setPickupSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F1E9] border border-[#DCD2C2] rounded-lg text-[#1E1612] focus:border-[#A6482E] focus:outline-none"
                >
                  {PICKUP_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Guest Info */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#1E1612]">Guest Details</p>
                <div>
                  <label htmlFor="guest-name" className="block text-xs text-[#5E4E43] mb-1">
                    Name for Counter Pickup
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F1E9] border border-[#DCD2C2] rounded-lg text-[#1E1612] placeholder:text-[#5E4E43]/60 focus:border-[#A6482E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="guest-phone" className="block text-xs text-[#5E4E43] mb-1">
                    Mobile Number (for pickup ready SMS)
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(510) 555-0194"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F1E9] border border-[#DCD2C2] rounded-lg text-[#1E1612] placeholder:text-[#5E4E43]/60 focus:border-[#A6482E] focus:outline-none"
                  />
                </div>
                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#A6482E]">
                    {formError}
                  </p>
                )}
              </div>
            </div>

            {/* Sticky Totals & Checkout CTA */}
            <div className="p-6 border-t border-[#DCD2C2] bg-[#F6F1E9] space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5E4E43]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5E4E43]">
                  <span>Estimated Tax (10.25%)</span>
                  <span className="font-mono tabular-nums">{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#1E1612] pt-2 border-t border-[#DCD2C2]">
                  <span>Total (Pay at Counter)</span>
                  <span className="font-mono tabular-nums">{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-5 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                Schedule Pickup · {formatCurrency(total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
