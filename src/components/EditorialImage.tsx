import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  objectPositionClass?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  objectPositionClass = 'object-center',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EBEEF3] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#172B4D] via-[#223B66] to-[#10203B] text-white/90 p-6 text-center">
          <BookOpen className="w-8 h-8 mb-3 text-[#C6A15B]" strokeWidth={1.5} />
          <span className="font-serif text-lg tracking-wide">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
}
