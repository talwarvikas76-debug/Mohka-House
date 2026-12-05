import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#281D17] via-[#3A281E] to-[#1C1410] flex flex-col items-center justify-center p-6 text-center text-[#F6F1E9]"
      >
        <Coffee className="w-7 h-7 text-[#D6AE72] mb-2.5" strokeWidth={1.5} />
        <span className="font-serif text-lg font-semibold tracking-tight">{fallbackTitle}</span>
        <span className="text-xs text-[#D6AE72]/80 mt-1">Mohka House · Oakland</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
