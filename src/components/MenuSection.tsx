import { useMemo, useState } from 'react';
import { Coffee, Plus, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  BARISTA_PAIRINGS,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  formatCurrency,
  isFoodCategory,
} from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

type CategoryFilter = 'all' | MenuCategory;

interface MenuSectionProps {
  onSelectItemToCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  onAddPairing: (drink: MenuItem, food: MenuItem) => void;
}

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Full Menu' },
  { id: 'coffee', label: 'Coffee & Espresso' },
  { id: 'tea', label: 'Teas & Warm Drinks' },
  { id: 'yemeni-pastry', label: 'Pastries & Baklava' },
  { id: 'savory', label: 'Fatayer & Quiches' },
  { id: 'dessert', label: 'Cakes & Tarts' },
];

export function MenuSection({
  onSelectItemToCustomize,
  onQuickAdd,
  onAddPairing,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [signatureOnly, setSignatureOnly] = useState(false);
  const [icedOnly, setIcedOnly] = useState(false);
  const [dietaryOnly, setDietaryOnly] = useState(false);
  const [activePairingId, setActivePairingId] = useState(BARISTA_PAIRINGS[0].id);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (signatureOnly && !item.signature) return false;
      if (icedOnly && !item.icedAvailable) return false;
      if (dietaryOnly && !item.dietaryFriendly && item.caffeineLabel !== 'Vegetarian') return false;
      if (query) {
        const haystack = [
          item.name,
          item.subtitle,
          item.description,
          item.originLabel,
          item.caffeineLabel,
          ...item.notes,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, signatureOnly, icedOnly, dietaryOnly]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    signatureOnly ||
    icedOnly ||
    dietaryOnly;

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSignatureOnly(false);
    setIcedOnly(false);
    setDietaryOnly(false);
  };

  const activePairing =
    BARISTA_PAIRINGS.find((p) => p.id === activePairingId) ?? BARISTA_PAIRINGS[0];
  const pairedDrink = MENU_ITEMS.find((i) => i.id === activePairing.drinkId) ?? MENU_ITEMS[0];
  const pairedFood = MENU_ITEMS.find((i) => i.id === activePairing.foodId) ?? MENU_ITEMS[1];
  const pairingTotal = pairedDrink.price + pairedFood.price;

  return (
    <section id="menu" className="py-20 sm:py-24 border-t border-[#DCD2C2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#A6482E] mb-2.5">
              Official Cafe Menu · Oakland Dimond District
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] font-semibold text-[#1E1612]">
              Yemeni Coffee, Baklava, Sabaya &amp; Savory Fatayer
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#5E4E43] max-w-md leading-relaxed">
            Browse all {MENU_ITEMS.length} house offerings—from Mofawar and Adeni Chai to flaky
            Sabaya, Baklava, Balloriya, stuffed fatayer, quiches, and vegan cakes.
          </p>
        </div>

        {/* Barista Pairing Guide (Inspired by guest-praised staff recommendations) */}
        <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-[#EFE8DC] border border-[#DCD2C2]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#DCD2C2]">
            <div className="flex items-center gap-2.5">
              <Coffee className="w-4 h-4 text-[#A6482E] shrink-0" strokeWidth={1.75} />
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#A6482E]">
                Barista Pairing Guide
              </span>
              <span className="text-xs text-[#5E4E43] hidden sm:inline">
                · New to Yemeni coffee? Pick your mood
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Barista pairing moods"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F6F1E9] border border-[#DCD2C2] rounded-lg"
            >
              {BARISTA_PAIRINGS.map((pairing) => {
                const selected = pairing.id === activePairing.id;
                return (
                  <button
                    key={pairing.id}
                    role="tab"
                    aria-selected={selected}
                    type="button"
                    onClick={() => setActivePairingId(pairing.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                      selected
                        ? 'bg-[#1E1612] text-[#FAF7F2]'
                        : 'text-[#5E4E43] hover:text-[#1E1612]'
                    }`}
                  >
                    {pairing.moodLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl font-semibold text-[#1E1612] leading-snug">
                {activePairing.title}
              </h3>
              <p className="text-sm text-[#5E4E43] mt-1 leading-relaxed">
                {activePairing.reason}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectItemToCustomize(pairedDrink)}
                className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1E1612] bg-[#FAF7F2] hover:bg-[#F6F1E9] border border-[#DCD2C2] rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
              >
                Customize {pairedDrink.name}
              </button>
              <button
                type="button"
                onClick={() => onAddPairing(pairedDrink, pairedFood)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                <span>Add Pairing</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{formatCurrency(pairingTotal)}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs + Search + Dietary Filters */}
        <div className="space-y-4 pb-8 mb-10 border-b border-[#DCD2C2]">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Segmented category tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFE8DC] rounded-lg border border-[#DCD2C2]/80"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                const count =
                  tab.id === 'all'
                    ? MENU_ITEMS.length
                    : MENU_ITEMS.filter((item) => item.category === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#FAF7F2] text-[#1E1612] shadow-xs'
                        : 'text-[#5E4E43] hover:text-[#1E1612]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono tabular-nums text-[11px] opacity-65">{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Live menu search */}
            <div className="relative w-full xl:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#5E4E43] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search Mohka House menu"
                placeholder="Search Mofawar, Sabaya, Fatayer..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAF7F2] border border-[#DCD2C2] rounded-lg text-[#1E1612] placeholder:text-[#5E4E43]/65 focus:border-[#A6482E] focus:outline-none min-h-[42px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center text-[#5E4E43] hover:text-[#1E1612] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Attribute toggles & live count */}
          <div className="flex flex-wrap items-center justify-between gap-3">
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
                onClick={() => setDietaryOnly((v) => !v)}
                aria-pressed={dietaryOnly}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  dietaryOnly
                    ? 'bg-[#1E1612] text-[#FAF7F2] border-[#1E1612]'
                    : 'bg-[#FAF7F2] text-[#5E4E43] border-[#DCD2C2] hover:border-[#B48341] hover:text-[#1E1612]'
                }`}
              >
                Vegetarian, Vegan &amp; GF
              </button>
              {hasActiveFilters && (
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

            <p className="text-xs text-[#5E4E43] font-mono tabular-nums">
              Showing {filteredItems.length} of {MENU_ITEMS.length} items
            </p>
          </div>
        </div>

        {/* Uniform 3-Column Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#EFE8DC] border border-[#DCD2C2] rounded-xl p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#1E1612] mb-2">
              No menu items match your current search or filters
            </p>
            <p className="text-sm text-[#5E4E43] mb-6">
              Try clearing a filter to browse all coffees, teas, Yemeni pastries, fatayer, quiches,
              and desserts.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Show Full Menu</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => {
              const isFood = isFoodCategory(item.category);
              return (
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
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5E4E43] mb-1.5">
                      <span className="truncate">
                        {item.originLabel}
                        {item.signature ? ' · House Favorite' : ''}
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

                    {/* Tasting / ingredient notes as unboxed typographic text */}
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
                        <span>{isFood ? 'Options' : 'Customize'}</span>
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
