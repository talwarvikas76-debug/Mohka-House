import { useState } from 'react';
import { ArrowRight, Flame, Mountain, Sparkles } from 'lucide-react';
import {
  GENERATED_IMAGES,
  HARAZ_ORIGIN_CHAPTERS,
  TRADITIONAL_BREWS,
} from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

interface OriginBrewSectionProps {
  onCustomizeBrewById: (menuItemId: string) => void;
}

const BREW_TO_MENU_ID: Record<string, string> = {
  'brew-mufawar': 'mufawar',
  'brew-jubani': 'jubani',
  'brew-qishr': 'traditional-qishr',
  'brew-adeni': 'adeni-chai',
};

const SPICE_AXES: {
  key: keyof (typeof TRADITIONAL_BREWS)[number]['spiceProfile'];
  label: string;
}[] = [
  { key: 'cardamom', label: 'Green Cardamom' },
  { key: 'ginger', label: 'Warming Ginger' },
  { key: 'cinnamonClove', label: 'Cinnamon & Clove' },
  { key: 'bodyRichness', label: 'Body & Richness' },
];

export function OriginBrewSection({ onCustomizeBrewById }: OriginBrewSectionProps) {
  const [activeChapterId, setActiveChapterId] = useState(HARAZ_ORIGIN_CHAPTERS[0].id);
  const [activeBrewId, setActiveBrewId] = useState(TRADITIONAL_BREWS[0].id);

  const activeChapter =
    HARAZ_ORIGIN_CHAPTERS.find((chapter) => chapter.id === activeChapterId) ??
    HARAZ_ORIGIN_CHAPTERS[0];
  const activeBrew =
    TRADITIONAL_BREWS.find((brew) => brew.id === activeBrewId) ?? TRADITIONAL_BREWS[0];

  return (
    <section
      id="origin"
      className="py-20 sm:py-28 bg-[#1C1410] text-[#F6F1E9] tracking-[0.01em]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Part 1: Haraz Mountain Origin Stepper */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D6AE72] mb-2.5">
                Single-Origin Craft · Mountains of Haraz, Yemen
              </p>
              <h2 className="font-serif text-3xl sm:text-[44px] leading-[1.1] font-semibold text-[#FAF7F2]">
                From High-Altitude Terraces to Your Cup
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#CBBBA8] max-w-md leading-relaxed">
              Explore why Haraz micro-beans yield an earthy, aromatic cup with a distinctly
              chocolatey aftertaste.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Stepper tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {HARAZ_ORIGIN_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterId(chapter.id)}
                    aria-pressed={isActive}
                    className={`p-5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#281D17] border-[#B48341]'
                        : 'bg-[#211813] border-[#362820] hover:border-[#6B5340]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
                      <span className="font-mono tabular-nums text-[#D6AE72]">
                        {chapter.stepNumber}. {chapter.region}
                      </span>
                      <span className="font-mono tabular-nums text-[#CBBBA8]">
                        {chapter.elevation}
                      </span>
                    </div>
                    <div className="font-serif text-2xl font-semibold text-[#FAF7F2]">
                      {chapter.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active chapter editorial panel */}
            <div className="lg:col-span-7 bg-[#281D17] border border-[#3B2C23] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D6AE72] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Mountain className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{activeChapter.region}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeChapter.elevation}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F2] leading-snug mb-4">
                  {activeChapter.headline}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#DED1C1] leading-[1.7] mb-6">
                  {activeChapter.description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#3E2F25] grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div>
                  <p className="text-xs text-[#CBBBA8] mb-1">{activeChapter.keyMetricLabel}</p>
                  <p className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#D6AE72]">
                    {activeChapter.keyMetricValue}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#CBBBA8] leading-relaxed">
                  {activeChapter.sensoryNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Traditional Yemeni Brew Explorer */}
        <div className="pt-16 border-t border-[#362820]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#D6AE72] mb-2">
                Traditional Brewing Guide
              </p>
              <h3 className="font-serif text-3xl sm:text-[38px] leading-[1.12] font-semibold text-[#FAF7F2]">
                Compare Our House Rituals
              </h3>
            </div>

            {/* Brew selector segmented control */}
            <div
              role="tablist"
              aria-label="Traditional Yemeni brews"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#281D17] border border-[#3E2F25] rounded-lg"
            >
              {TRADITIONAL_BREWS.map((brew) => {
                const isActive = brew.id === activeBrew.id;
                return (
                  <button
                    key={brew.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveBrewId(brew.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      isActive
                        ? 'bg-[#A6482E] text-[#FAF7F2]'
                        : 'text-[#CBBBA8] hover:text-[#FAF7F2]'
                    }`}
                  >
                    {brew.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#281D17] border border-[#3B2C23] rounded-2xl p-6 sm:p-8">
            {/* Left: Brew summary + spice meters */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D6AE72] mb-2">
                  <span>{activeBrew.arabicTranslit}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeBrew.roastOrBase}</span>
                </div>

                <h4 className="font-serif text-3xl font-semibold text-[#FAF7F2] mb-3">
                  {activeBrew.name}
                </h4>

                <p className="text-sm sm:text-[15px] text-[#DED1C1] leading-relaxed mb-6">
                  {activeBrew.description}
                </p>

                {/* Tabular Brew Metrics */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#3E2F25] mb-6">
                  <div>
                    <p className="text-xs text-[#CBBBA8] mb-1">Brew Temperature</p>
                    <p className="font-mono tabular-nums text-base font-medium text-[#FAF7F2] inline-flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#D6AE72]" strokeWidth={1.75} />
                      <span>{activeBrew.brewTemp}</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#CBBBA8] mb-1">Preparation Cadence</p>
                    <p className="font-mono tabular-nums text-base font-medium text-[#FAF7F2]">
                      {activeBrew.steepTime}
                    </p>
                  </div>
                </div>

                {/* Spice & Body Intensity Meters */}
                <div className="space-y-3.5">
                  <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#CBBBA8]">
                    Aromatic &amp; Spice Profile
                  </p>
                  {SPICE_AXES.map((axis) => {
                    const value = activeBrew.spiceProfile[axis.key];
                    return (
                      <div key={axis.key} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#EDE3D5]">{axis.label}</span>
                          <span className="font-mono tabular-nums text-[#D6AE72]">{value}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#3A2C23] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#A6482E] to-[#D6AE72] transition-all duration-200"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: 3-step ritual & pairing */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#3E2F25] lg:pl-8 flex flex-col justify-between gap-6">
              <div>
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#3E2F25] mb-6">
                  <ResilientImage
                    src={
                      activeBrew.id === 'brew-adeni'
                        ? GENERATED_IMAGES.adeniChai
                        : activeBrew.id === 'brew-qishr'
                          ? GENERATED_IMAGES.pistachioIced
                          : activeBrew.id === 'brew-jubani'
                            ? GENERATED_IMAGES.heroPour
                            : GENERATED_IMAGES.mufawar
                    }
                    alt={`${activeBrew.name} traditional Yemeni brew`}
                    fallbackTitle={activeBrew.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#D6AE72] mb-3">
                  Three-Step Brewing Ritual
                </p>
                <ol className="space-y-3">
                  {activeBrew.ritualSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-[#DED1C1]">
                      <span className="font-mono tabular-nums text-xs text-[#D6AE72] pt-0.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-5 border-t border-[#3E2F25] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#CBBBA8] inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D6AE72] shrink-0" strokeWidth={1.75} />
                  <span>{activeBrew.pairingRecommendation}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onCustomizeBrewById(BREW_TO_MENU_ID[activeBrew.id] ?? 'mufawar')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                >
                  <span>Order {activeBrew.name}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
