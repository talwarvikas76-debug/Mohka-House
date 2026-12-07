import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import {
  DRINK_SIZES,
  DrinkCustomization,
  MILK_OPTIONS,
  MenuItem,
  PASTRY_WARMING_OPTIONS,
  SPICE_LEVELS,
  SWEETNESS_LEVELS,
  calculateCustomizedPrice,
  formatCurrency,
  isFoodCategory,
} from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

interface CustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToBag: (item: MenuItem, customization: DrinkCustomization, quantity: number) => void;
}

export function CustomizerModal({ item, onClose, onAddToBag }: CustomizerModalProps) {
  const [customization, setCustomization] = useState<DrinkCustomization>({
    size: '12oz',
    temperature: 'hot',
    spice: 'traditional',
    sweetness: 'light',
    milk: 'whole',
    warming: 'warmed',
    note: '',
  });
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    setCustomization({
      size: '12oz',
      temperature: item.defaultTemp ?? 'hot',
      spice: item.defaultSpice ?? 'traditional',
      sweetness: item.defaultSweetness ?? 'light',
      milk: item.defaultMilk ?? 'whole',
      warming: item.servedChilled ? 'room-temp' : 'warmed',
      note: '',
    });
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isFood = isFoodCategory(item.category);
  const availableSizes = item.supportsDallah
    ? DRINK_SIZES
    : DRINK_SIZES.filter((size) => size.id !== 'dallah');
  const unitPrice = calculateCustomizedPrice(item, customization);
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onAddToBag(item, customization, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#1C1410]/65 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF7F2] border border-[#DCD2C2] w-full max-w-2xl max-h-[92vh] sm:rounded-2xl rounded-t-2xl overflow-hidden flex flex-col shadow-2xl">
        {/* Header with compact imagery */}
        <div className="flex items-start gap-4 p-5 sm:p-6 border-b border-[#DCD2C2] bg-[#F6F1E9]">
          <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-[#DCD2C2]">
            <ResilientImage
              src={item.image}
              alt={item.imageAlt}
              fallbackTitle={item.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[#A6482E] font-medium mb-0.5">
              {item.originLabel} · {item.caffeineLabel}
            </p>
            <h3
              id="customizer-title"
              className="font-serif text-2xl sm:text-[28px] leading-tight font-semibold text-[#1E1612]"
            >
              {item.name}
            </h3>
            <p className="text-sm text-[#5E4E43] mt-1">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#5E4E43] hover:text-[#1E1612] hover:bg-[#EFE8DC] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable customization controls */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto flex flex-col">
          <div className="p-5 sm:p-6 space-y-6 flex-1">
            <p className="text-sm text-[#5E4E43] leading-relaxed">{item.description}</p>

            {isFood ? (
              item.servedChilled ? (
                <div className="p-4 rounded-lg bg-[#EFE8DC] border border-[#DCD2C2] text-sm text-[#5E4E43]">
                  <span className="font-semibold text-[#1E1612]">Prepared Chilled: </span>
                  Packed fresh from our patisserie case at pickup.
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">Preparation</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PASTRY_WARMING_OPTIONS.map((option) => {
                      const active = (customization.warming ?? 'warmed') === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setCustomization((prev) => ({ ...prev, warming: option.id }))
                          }
                          className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EFE8DC] border-[#A6482E] text-[#1E1612]'
                              : 'bg-[#FAF7F2] border-[#DCD2C2] text-[#5E4E43] hover:border-[#B48341]'
                          }`}
                        >
                          <div className="text-sm font-semibold text-[#1E1612]">{option.label}</div>
                          <div className="text-xs text-[#5E4E43] mt-0.5">{option.detail}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )
            ) : (
              <>
                {/* Cup Size */}
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">Serving Size</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {availableSizes.map((size) => {
                      const active = customization.size === size.id;
                      const disabledForIced =
                        size.id === 'dallah' && customization.temperature === 'iced';
                      return (
                        <button
                          key={size.id}
                          type="button"
                          disabled={disabledForIced}
                          onClick={() =>
                            setCustomization((prev) => ({ ...prev, size: size.id }))
                          }
                          className={`p-3 rounded-lg border text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            active
                              ? 'bg-[#EFE8DC] border-[#A6482E]'
                              : 'bg-[#FAF7F2] border-[#DCD2C2] hover:border-[#B48341]'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#1E1612]">
                              {size.label}
                            </span>
                            <span className="font-mono tabular-nums text-xs text-[#5E4E43]">
                              {size.priceDelta === 0
                                ? 'Included'
                                : `+${formatCurrency(size.priceDelta)}`}
                            </span>
                          </div>
                          <div className="text-xs text-[#5E4E43] mt-0.5">{size.detail}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Temperature */}
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">Temperature</p>
                  <div className="inline-flex items-center gap-1 p-1 bg-[#EFE8DC] border border-[#DCD2C2] rounded-lg">
                    <button
                      type="button"
                      onClick={() =>
                        setCustomization((prev) => ({ ...prev, temperature: 'hot' }))
                      }
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[40px] ${
                        customization.temperature === 'hot'
                          ? 'bg-[#FAF7F2] text-[#1E1612] shadow-xs'
                          : 'text-[#5E4E43] hover:text-[#1E1612]'
                      }`}
                    >
                      Hot
                    </button>
                    <button
                      type="button"
                      disabled={!item.icedAvailable}
                      onClick={() =>
                        setCustomization((prev) => ({
                          ...prev,
                          temperature: 'iced',
                          size: prev.size === 'dallah' ? '16oz' : prev.size,
                        }))
                      }
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[40px] disabled:opacity-45 disabled:cursor-not-allowed ${
                        customization.temperature === 'iced'
                          ? 'bg-[#FAF7F2] text-[#1E1612] shadow-xs'
                          : 'text-[#5E4E43] hover:text-[#1E1612]'
                      }`}
                    >
                      {item.icedAvailable ? 'Iced' : 'Hot Only'}
                    </button>
                  </div>
                </div>

                {/* Spice Level */}
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">
                    Spice Level (Cardamom, Ginger & Warm Spices)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {SPICE_LEVELS.map((level) => {
                      const active = customization.spice === level.id;
                      return (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() =>
                            setCustomization((prev) => ({ ...prev, spice: level.id }))
                          }
                          className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EFE8DC] border-[#A6482E]'
                              : 'bg-[#FAF7F2] border-[#DCD2C2] hover:border-[#B48341]'
                          }`}
                        >
                          <div className="text-sm font-semibold text-[#1E1612]">{level.label}</div>
                          <div className="text-xs text-[#5E4E43] mt-0.5">{level.detail}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sweetness */}
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">Sweetness</p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {SWEETNESS_LEVELS.map((sweet) => {
                      const active = customization.sweetness === sweet.id;
                      return (
                        <button
                          key={sweet.id}
                          type="button"
                          onClick={() =>
                            setCustomization((prev) => ({ ...prev, sweetness: sweet.id }))
                          }
                          className={`px-3 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer min-h-[42px] ${
                            active
                              ? 'bg-[#EFE8DC] border-[#A6482E] text-[#1E1612]'
                              : 'bg-[#FAF7F2] border-[#DCD2C2] text-[#5E4E43] hover:border-[#B48341]'
                          }`}
                        >
                          {sweet.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Milk Selection */}
                <div>
                  <p className="text-sm font-semibold text-[#1E1612] mb-2.5">Milk or Cream</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {MILK_OPTIONS.map((milk) => {
                      const active = customization.milk === milk.id;
                      return (
                        <button
                          key={milk.id}
                          type="button"
                          onClick={() =>
                            setCustomization((prev) => ({ ...prev, milk: milk.id }))
                          }
                          className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EFE8DC] border-[#A6482E]'
                              : 'bg-[#FAF7F2] border-[#DCD2C2] hover:border-[#B48341]'
                          }`}
                        >
                          <div className="text-sm font-medium text-[#1E1612]">{milk.label}</div>
                          <div className="font-mono tabular-nums text-xs text-[#5E4E43] mt-0.5">
                            {milk.priceDelta === 0
                              ? 'Included'
                              : `+${formatCurrency(milk.priceDelta)}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Optional Note */}
            <div>
              <label
                htmlFor="customizer-note"
                className="block text-sm font-semibold text-[#1E1612] mb-2"
              >
                Barista Note (Optional)
              </label>
              <input
                id="customizer-note"
                type="text"
                maxLength={100}
                value={customization.note}
                onChange={(e) =>
                  setCustomization((prev) => ({ ...prev, note: e.target.value }))
                }
                placeholder="Extra hot, cardamom on the side, light ice..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#DCD2C2] rounded-lg text-[#1E1612] placeholder:text-[#5E4E43]/60 focus:border-[#A6482E] focus:outline-none"
              />
            </div>
          </div>

          {/* Sticky Contiguous Purchase Footer */}
          <div className="p-5 sm:p-6 border-t border-[#DCD2C2] bg-[#F6F1E9] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-3">
              <span className="text-sm font-medium text-[#5E4E43]">Quantity</span>
              <div className="inline-flex items-center border border-[#DCD2C2] bg-[#FAF7F2] rounded-lg">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 inline-flex items-center justify-center text-[#1E1612] hover:bg-[#EFE8DC] rounded-l-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono tabular-nums text-sm font-medium text-[#1E1612]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                  className="w-10 h-10 inline-flex items-center justify-center text-[#1E1612] hover:bg-[#EFE8DC] rounded-r-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Add to Order</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{formatCurrency(totalPrice)}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
