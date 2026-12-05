import { useMemo, useState } from 'react';
import { Plus, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { MENU_ITEMS, MenuCategory, MenuItem, formatCurrency } from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

type CategoryFilter = 'all' | MenuCategory;

interface MenuSectionProps {
  onSelectItemToCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'coffee', label: 'Yemeni Coffee' },
  { id: 'tea', label: 'Spiced Teas' },
  { id: 'pastry', label: 'Pastries & Sweets' },
];

export function MenuSection({ onSelectItemToCustomize, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [signatureOnly, setSignatureOnly] = useState(false);
  const [icedOnly, setIcedOnly] = useState(false);
  const [lowCaffeineOnly, setLowCaffeineOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (signatureOnly && !item.signature) return false;
      if (icedOnly && !item.icedAvailable) return false;
      if (lowCaffeineOnly && !item.lowOrNoCaffeine) return false;
      return true;
    });
  }, [activeCategory, signatureOnly, icedOnly, lowCaffeineOnly]);

  const hasActiveModifiers = signatureOnly || icedOnly || lowCaffeineOnly;

  const resetFilters = () => {
    setActiveCategory('all');
    setSignatureOnly(false);
    setIcedOnly(false);
    setLowCaffeineOnly(false);
  };

  return (
    <section id="menu" className="py-20 sm:py-24 border-t border-[#DCD2C2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A6482E] mb-2.5">
              Haraz Roasts · Spiced Infusions · Warm Pastries
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] font-semibold text-[#1E1612]">
              Crafted to Order in Oakland’s Dimond District
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#5E4E43] max-w-md leading-relaxed">
            Every cup can be tailored for spice intensity, sweetness, milk, or served in a
            traditional shared dallah pot.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#DCD2C2]">
          {/* Segmented category tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFE8DC] rounded-lg border border-[#DCD2C2]/80"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    isActive
                      ? 'bg-[#FAF7F2] text-[#1E1612] shadow-xs'
                      : 'text-[#5E4E43] hover:text-[#1E1612]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Attribute toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSignatureOnly((v) => !v)}
              aria-pressed={signatureOnly}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                signatureOnly
                  ? 'bg-[#1E1612] text-[#FAF7F2] border-[#1E1612]'
                  : 'bg-[#FAF7F2] text-[#5E4E43] border-[#DCD2C2] hover:border-[#B48341] hover:text-[#1E1612]'
              }`}
            >
              House Signatures
            </button>
            <button
              type="button"
              onClick={() => setIcedOnly((v) => !v)}
              aria-pressed={icedOnly}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                icedOnly
                  ? 'bg-[#1E1612] text-[#FAF7F2] border-[#1E1612]'
                  : 'bg-[#FAF7F2] text-[#5E4E43] border-[#DCD2C2] hover:border-[#B48341] hover:text-[#1E1612]'
              }`}
            >
              Iced Available
            </button>
            <button
              type="button"
              onClick={() => setLowCaffeineOnly((v) => !v)}
              aria-pressed={lowCaffeineOnly}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                lowCaffeineOnly
                  ? 'bg-[#1E1612] text-[#FAF7F2] border-[#1E1612]'
                  : 'bg-[#FAF7F2] text-[#5E4E43] border-[#DCD2C2] hover:border-[#B48341] hover:text-[#1E1612]'
              }`}
            >
              Low / No Caffeine
            </button>
            {hasActiveModifiers && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#A6482E] hover:text-[#8A3923] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Uniform 3-Column Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#EFE8DC] border border-[#DCD2C2] rounded-xl p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#1E1612] mb-2">
              No menu items match those combined filters
            </p>
            <p className="text-sm text-[#5E4E43] mb-6">
              Try clearing a filter to browse our full selection of Yemeni coffees, spiced teas, and
              daily pastries.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Show All Menu Items</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-[#FAF7F2] border border-[#DCD2C2] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#B48341]"
              >
                {/* Uniform 4:3 Photography */}
                <button
                  type="button"
                  onClick={() => onSelectItemToCustomize(item)}
                  aria-label={`Customize ${item.name}`}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                {/* Uniform Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Quiet unboxed metadata line (Zero-Pill Discipline) */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5E4E43] mb-1.5">
                    <span className="truncate">
                      {item.originLabel}
                      {item.signature ? ' · House Signature' : ''}
                    </span>
                    <span className="shrink-0 text-[#5E4E43]/85">{item.caffeineLabel}</span>
                  </div>

                  {/* Title + Tabular Price Baseline */}
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-serif text-[22px] leading-snug font-semibold text-[#1E1612]">
                      {item.name}
                    </h3>
                    <span className="font-mono tabular-nums text-[15px] font-medium text-[#1E1612] shrink-0">
                      {formatCurrency(item.price)}
                    </span>
                  </div>

                  <p className="text-sm text-[#5E4E43] leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>

                  {/* Flavor notes as unboxed typographic text */}
                  <p className="text-xs text-[#5E4E43] pb-4 mb-4 border-b border-[#DCD2C2]/80">
                    {item.notes.join(' · ')}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectItemToCustomize(item)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#1E1612] bg-[#EFE8DC] hover:bg-[#E4DAC9] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[40px]"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>{item.category === 'pastry' ? 'Options' : 'Customize'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2} />
                      <span>Quick Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
