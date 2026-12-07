import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CAFE_INFO, GENERATED_IMAGES } from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenFeaturedDrink: () => void;
}

const HIGHLIGHTS = [
  { label: 'Single-Origin Terroir', value: 'Mountains of Haraz, Yemen' },
  { label: 'Guest Rating', value: '4.9 / 5 Stars in Oakland' },
  { label: 'Late-Evening Hours', value: 'Open Daily Until 9:30 PM' },
  { label: 'Dimond District', value: '2139 MacArthur Blvd · (510) 479-3217' },
];

export function HeroSection({ onOpenFeaturedDrink }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial narrative column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#A6482E] mb-4">
                {CAFE_INFO.neighborhood} · {CAFE_INFO.addressLine1}, Oakland
              </p>

              <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[60px] leading-[1.06] font-semibold tracking-[-0.01em] text-[#1E1612] mb-6">
                Yemeni Coffee, Spiced Chai &amp; Warm Bakery, Served Into the Evening.
              </h1>

              <p className="text-base sm:text-[17px] text-[#5E4E43] leading-[1.68] max-w-[54ch] mb-8">
                Rooted in the mountain terraces of Haraz and the warmth of Old Sanaa, Mohka House
                serves cardamom-rich Mofawar, Adeni chai, honey-glazed Sabaya, Khaliat Alnahl, and
                baked savory fatayer in Oakland until 9:30 PM daily.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[44px]"
                >
                  <span>Explore Full Menu</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={onOpenFeaturedDrink}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1E1612] bg-[#EFE8DC] hover:bg-[#E4DAC9] border border-[#DCD2C2] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[44px]"
                >
                  <span>Customize Signature Mofawar</span>
                  <ArrowDownRight className="w-4 h-4 text-[#A6482E]" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#DCD2C2] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5E4E43]">
              <span>Founded by {CAFE_INFO.founder}</span>
              <span aria-hidden="true">·</span>
              <span>Opened {CAFE_INFO.opened}</span>
              <span aria-hidden="true">·</span>
              <span>Murals by {CAFE_INFO.muralArtist}</span>
            </div>
          </div>

          {/* Right dominant photographic anchor */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#DCD2C2] bg-[#281D17]">
              <ResilientImage
                src={GENERATED_IMAGES.heroPour}
                alt="Traditional Yemeni spiced coffee poured steaming from a hammered brass dallah pot into a ceramic finjan cup with cardamom pods and Haraz beans"
                fallbackTitle="Traditional Dallah Service"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1410]/85 via-[#1C1410]/40 to-transparent p-6 pt-16">
                <p className="text-xs font-medium tracking-[0.12em] text-[#D6AE72]">
                  Traditional Dallah Service
                </p>
                <p className="font-serif text-xl sm:text-2xl text-[#FAF7F2] mt-1 leading-snug">
                  Earthy, aromatic Haraz coffee finished with freshly cracked green cardamom.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column strip directly below hero split */}
        <div className="mt-10 pt-8 border-t border-[#DCD2C2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-[#5E4E43]">{item.label}</p>
              <p className="font-serif text-xl font-semibold text-[#1E1612] leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
