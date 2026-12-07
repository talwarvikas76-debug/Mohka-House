import { CAFE_INFO, GENERATED_IMAGES } from '../data/mohkaData';

export function Footer() {
  return (
    <footer className="border-t border-[#DCD2C2] bg-[#EFE8DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <img
            src={GENERATED_IMAGES.logo}
            alt="Mohka House logo"
            referrerPolicy="no-referrer"
            className="w-12 h-12 rounded-full object-cover ring-1 ring-[#B48341]/70 bg-[#1C1410] shrink-0"
          />
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1E1612] leading-tight">
              {CAFE_INFO.name}
            </p>
            <p className="text-xs text-[#5E4E43] mt-1">
              {CAFE_INFO.fullAddress} ·{' '}
              <a href={CAFE_INFO.phoneHref} className="hover:text-[#A6482E] transition-colors">
                {CAFE_INFO.phone}
              </a>{' '}
              · {CAFE_INFO.hoursSummary}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#5E4E43]">
          <a href="#menu" className="hover:text-[#1E1612] transition-colors">
            Menu
          </a>
          <a href="#origin" className="hover:text-[#1E1612] transition-colors">
            Origin &amp; Brew
          </a>
          <a href="#story" className="hover:text-[#1E1612] transition-colors">
            Our Story
          </a>
          <a href="#visit" className="hover:text-[#1E1612] transition-colors">
            Visit
          </a>
          <a
            href={CAFE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#A6482E] transition-colors"
          >
            Google Maps
          </a>
        </nav>

        <p className="text-xs text-[#5E4E43]">
          © {new Date().getFullYear()} {CAFE_INFO.name}, Oakland.
        </p>
      </div>
    </footer>
  );
}
