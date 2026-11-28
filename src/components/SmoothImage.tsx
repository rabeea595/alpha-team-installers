import { useState } from 'react';
import { Hammer } from 'lucide-react';
import { ProjectImageAsset } from '@/src/assets/images';

interface SmoothImageProps {
  asset: ProjectImageAsset;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SmoothImage({ asset, alt, className = '', priority = false }: SmoothImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E6EDF5] text-[#162235] p-6 text-center ${className}`}
      >
        <Hammer className="w-8 h-8 text-[#365E84] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#546375] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
