import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SpaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SpaImage({ src, alt, className = '', fallbackLabel }: SpaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DCEEFB] via-[#EBF5FC] to-[#CFE7F8] text-[#1E4976] p-6 text-center ${className}`}
      >
        <Sparkles className="w-7 h-7 mb-2 opacity-70" aria-hidden="true" />
        <span className="font-display text-lg font-semibold leading-snug">
          {fallbackLabel || alt}
        </span>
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
