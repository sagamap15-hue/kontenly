import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneMockupProps {
  imageSrc: string;
  alt: string;
  label?: string;
  className?: string;
}

export function PhoneMockup({ imageSrc, alt, label, className = '' }: PhoneMockupProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative mx-auto w-[264px] sm:w-[292px] rounded-[38px] bg-[#1A1F1C] px-[10px] pt-[12px] pb-[12px] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] select-none ${className}`}
    >
      {/* Top bezel speaker & camera — kept outside the screen so nothing overlaps UI text */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-2 pb-2"
      >
        <span className="w-2 h-2 rounded-full bg-[#36403B]" />
        <span className="w-12 h-1.5 rounded-full bg-[#36403B]" />
      </div>

      {/* Screen viewport */}
      <div className="relative w-full aspect-[739/1600] rounded-[26px] overflow-hidden bg-white border-[2px] border-[#111111]">
        {!hasError ? (
          <img
            src={imageSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-top block"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-[#FFE17B] text-[#111111] text-center">
            <Smartphone className="w-10 h-10 stroke-[2.2]" />
            <p className="font-extrabold text-lg">{label ?? 'Kontenly'}</p>
            <p className="text-sm font-medium">Tampilan layar aplikasi Kontenly</p>
          </div>
        )}
      </div>

      {/* Home bar indicator in bottom bezel */}
      <div aria-hidden="true" className="flex justify-center pt-2">
        <span className="w-20 h-1 rounded-full bg-[#36403B]" />
      </div>
    </div>
  );
}
