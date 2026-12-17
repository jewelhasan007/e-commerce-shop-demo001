import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEAE4] via-[#E5E2DA] to-[#DCD8CE] text-[#5C5954] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-60"
        >
          <rect
            x="4"
            y="6"
            width="28"
            height="24"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M4 24L12 16L19 22L24 17L32 24"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#171615]">
          {fallbackLabel || 'Maison Roche'}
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
