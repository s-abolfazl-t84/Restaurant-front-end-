import React, { useState } from 'react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const DishImage: React.FC<DishImageProps> = ({ src, alt, className = 'w-full h-full object-cover' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-primary-soft via-surface-canvas to-surface-subtle flex flex-col items-center justify-center p-2 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-primary text-2xl mb-1" aria-hidden="true">
          restaurant
        </span>
        <span className="font-label text-label-sm text-on-primary-soft line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
