import { useState } from 'react';
import { Wheat } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'crest' | 'hero' | 'produce';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'produce',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'crest') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`${className} flex items-center justify-center bg-gradient-to-br from-crest-green via-light-tertiary to-light-primary text-light-on-primary select-none`}
        >
          <span className="font-display font-bold tracking-tight text-sm md:text-lg leading-none">
            JS
          </span>
        </div>
      );
    }

    if (fallbackVariant === 'hero') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`${className} bg-gradient-to-br from-light-tertiary via-[#3d2e1e] to-light-primary`}
        />
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container to-light-surface-container-highest text-light-on-surface-variant p-4 text-center`}
      >
        <Wheat className="w-7 h-7 text-wheat-gold" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="font-label text-label-sm text-light-on-surface-variant">
            {fallbackLabel}
          </span>
        ) : null}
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
