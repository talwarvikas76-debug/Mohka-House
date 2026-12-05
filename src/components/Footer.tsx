import { CAFE_INFO } from '../data/mohkaData';

export function Footer() {
  return (
    <footer className="border-t border-[#DCD2C2] bg-[#EFE8DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-[#1E1612]">{CAFE_INFO.name}</p>
          <p className="text-xs text-[#5E4E43] mt-1">
            {CAFE_INFO.fullAddress} · {CAFE_INFO.hoursSummary}
          </p>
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
