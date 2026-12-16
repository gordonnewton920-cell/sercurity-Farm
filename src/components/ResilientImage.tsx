import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B132B] text-[#F8FAFC] p-6 text-center ${className}`}
      >
        <Shield className="w-8 h-8 text-[#D4AF37] mb-3 stroke-[1.5]" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">
          {fallbackTitle || alt}
        </p>
        <p className="text-xs text-[#94A3B8] mt-1">Vanguard Security Operations</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
