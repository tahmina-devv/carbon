import { useState } from 'react';
import { Trees } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-primary via-dark-surface-container to-carbon-grey text-on-primary flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Trees className="w-8 h-8 text-accent mb-2" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide text-on-primary/90 max-w-xs">{alt}</span>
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
