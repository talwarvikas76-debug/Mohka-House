import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_AMENITIES, CAFE_INFO, GENERATED_IMAGES } from '../data/mohkaData';
import { ResilientImage } from './ResilientImage';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

function MohkaHouseMarker() {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CAFE_INFO.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={`${CAFE_INFO.name} — ${CAFE_INFO.fullAddress}`}
      >
        <Pin
          background="#A6482E"
          borderColor="#1C1410"
          glyphColor="#FAF7F2"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1E1612] font-sans">
            <p className="font-serif text-lg font-semibold leading-tight text-[#1E1612]">
              {CAFE_INFO.name}
            </p>
            <p className="text-xs text-[#5E4E43] mt-1">
              {CAFE_INFO.addressLine1} ({CAFE_INFO.crossStreet})
            </p>
            <p className="text-xs text-[#5E4E43]">{CAFE_INFO.cityStateZip}</p>
            <p className="text-xs text-[#5E4E43] mt-0.5">{CAFE_INFO.phone}</p>
            <p className="text-xs font-medium text-[#A6482E] mt-1.5">
              {CAFE_INFO.hoursSummary}
            </p>
            <a
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E1612] underline hover:text-[#A6482E] mt-2"
            >
              <span>Directions in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function StoryVisitSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [mapLoadError, setMapLoadError] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const hasValidMapsKey =
    Boolean(MAPS_API_KEY) && MAPS_API_KEY !== 'MY_GOOGLE_MAPS_API_KEY' && !mapLoadError;

  return (
    <div className="bg-[#F6F1E9]">
      {/* Story & Sanaa Murals Section */}
      <section id="story" className="py-20 sm:py-24 border-b border-[#DCD2C2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Mural & Lounge Photograph */}
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCD2C2] bg-[#281D17]">
                <ResilientImage
                  src={GENERATED_IMAGES.sanaaLounge}
                  alt="Warm evening Yemeni coffee house interior inspired by Old Sanaa with hand-painted murals of Sanaa and the Port of Mohka, brass lanterns, and cozy cushions"
                  fallbackTitle="Sanaa & Port of Mohka Murals"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#5E4E43] mt-3">
                Hand-painted murals by Oakland artist {CAFE_INFO.muralArtist} depict the historic
                Port of Mohka on one wall and Old Sanaa across the lounge.
              </p>
            </div>

            {/* Founder & Cultural Story */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A6482E]">
                Our Story · Sanaa to Oakland
              </p>

              <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.1] font-semibold text-[#1E1612]">
                A Living Piece of Old Sanaa in the Dimond District
              </h2>

              <p className="text-[15px] text-[#5E4E43] leading-[1.72]">
                When founder <strong className="text-[#1E1612] font-semibold">{CAFE_INFO.founder}</strong>{' '}
                opened Mohka House in {CAFE_INFO.opened} inside the former <em>Hive, The Place to Bee</em>{' '}
                corner space on MacArthur Boulevard, he set out to share the richness of Sanaa—the
                historic Yemeni capital where he grew up.
              </p>

              <p className="text-[15px] text-[#5E4E43] leading-[1.72]">
                Surrounded by plush seating and expansive murals by local artist{' '}
                <strong className="text-[#1E1612] font-semibold">{CAFE_INFO.muralArtist}</strong>{' '}
                honoring both Sanaa and the historic Port of Mohka, guests gather long past
                sundown—reading, studying, and talking over steaming finjans until 9:30 PM without
                the bustle of a bar.
              </p>

              <div className="pt-5 border-t border-[#DCD2C2] space-y-2">
                <p className="font-serif italic text-xl text-[#1E1612] leading-relaxed">
                  “I wanted people to experience the architecture, warmth, and hospitality of Sanaa
                  right here in Oakland.”
                </p>
                <p className="text-xs text-[#5E4E43]">
                  — {CAFE_INFO.founder}, Founder of Mohka House
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit & Interactive Google Map Section */}
      <section id="visit" className="py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A6482E] mb-2.5">
                Visit Mohka House · Open Late Daily
              </p>
              <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.12] font-semibold text-[#1E1612]">
                Find Us on MacArthur Boulevard
              </h2>
            </div>
            <a
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto min-h-[42px]"
            >
              <Navigation className="w-4 h-4" strokeWidth={1.75} />
              <span>Get Directions</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Location & Hours Details Card */}
            <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#DCD2C2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                {/* Address Block */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#A6482E]">
                    <MapPin className="w-4 h-4" strokeWidth={1.75} />
                    <span>Address</span>
                  </div>
                  <p className="font-serif text-2xl font-semibold text-[#1E1612] leading-snug">
                    {CAFE_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-[#5E4E43]">
                    {CAFE_INFO.crossStreet} · {CAFE_INFO.neighborhood}
                  </p>
                  <p className="text-sm text-[#5E4E43]">{CAFE_INFO.cityStateZip}</p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E1612] bg-[#EFE8DC] hover:bg-[#E4DAC9] border border-[#DCD2C2] rounded-lg transition-colors cursor-pointer min-h-[38px]"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#A6482E]" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                    <a
                      href={CAFE_INFO.shareLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E4E43] hover:text-[#A6482E] underline underline-offset-4 py-2"
                    >
                      <span>View Google Listing</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phone & Guest Rating */}
                <div className="pt-6 border-t border-[#DCD2C2] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#A6482E] mb-1">
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Call the Cafe</span>
                    </div>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="font-mono tabular-nums text-base font-medium text-[#1E1612] hover:text-[#A6482E] transition-colors"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[#5E4E43]">Guest Rating</p>
                    <p className="font-mono tabular-nums text-sm font-medium text-[#1E1612] mt-0.5">
                      {CAFE_INFO.ratingLabel}
                    </p>
                  </div>
                </div>

                {/* Hours Schedule */}
                <div className="pt-6 border-t border-[#DCD2C2] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#A6482E]">
                    <Clock className="w-4 h-4" strokeWidth={1.75} />
                    <span>Hours</span>
                  </div>
                  <dl className="space-y-2 text-sm">
                    {CAFE_INFO.hoursSchedule.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-[#5E4E43]">{entry.days}</dt>
                        <dd className="font-mono tabular-nums font-medium text-[#1E1612] text-right">
                          {entry.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DCD2C2] text-xs text-[#5E4E43] leading-relaxed">
                Located right off Highway 580 near Fruitvale Avenue in the heart of Oakland’s
                Dimond commercial corridor, with neighborhood street parking and AC Transit stops
                steps away.
              </div>
            </div>

            {/* Interactive Google Maps Container (Explicit height prevents CF2 collapse) */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#DCD2C2] bg-[#EFE8DC] min-h-[420px] h-[420px] lg:h-auto relative">
              {hasValidMapsKey ? (
                <div className="w-full h-full min-h-[420px]">
                  <APIProvider
                    apiKey={MAPS_API_KEY}
                    libraries={['marker']}
                    language="en"
                    region="US"
                    onError={() => setMapLoadError(true)}
                  >
                    <GoogleMap
                      mapId="DEMO_MAP_ID"
                      defaultCenter={CAFE_INFO.coordinates}
                      defaultZoom={16}
                      gestureHandling="cooperative"
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      className="w-full h-full min-h-[420px]"
                    >
                      <MohkaHouseMarker />
                    </GoogleMap>
                  </APIProvider>
                </div>
              ) : (
                <div className="w-full h-full min-h-[420px] p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#EFE8DC] to-[#E6DCCB]">
                  <div className="w-12 h-12 rounded-full bg-[#A6482E]/15 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-[#A6482E]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E1612] mb-2">
                    Mohka House · Dimond District
                  </h3>
                  <p className="text-sm text-[#5E4E43] max-w-sm mb-2">
                    {CAFE_INFO.fullAddress} ({CAFE_INFO.crossStreet})
                  </p>
                  <p className="font-mono tabular-nums text-xs text-[#5E4E43] mb-6">
                    {CAFE_INFO.coordinates.lat.toFixed(5)}° N,{' '}
                    {Math.abs(CAFE_INFO.coordinates.lng).toFixed(5)}° W
                  </p>
                  <a
                    href={CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] bg-[#A6482E] hover:bg-[#8A3923] rounded-lg transition-colors"
                  >
                    <span>Open Interactive Map in Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Cafe Amenities & Atmosphere Strip */}
          <div className="mt-10 pt-8 border-t border-[#DCD2C2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAFE_AMENITIES.map((amenity) => (
              <div key={amenity.label} className="space-y-1.5">
                <h3 className="font-serif text-xl font-semibold text-[#1E1612] leading-snug">
                  {amenity.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E4E43] leading-relaxed">
                  {amenity.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
