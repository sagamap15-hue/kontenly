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
      className={`relative mx-auto w-[270px] sm:w-[300px] rounded-[40px] bg-[#1A1F1C] p-[10px] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] select-none ${className}`}
    >
      {/* Dynamic Island / Speaker notch */}
      <div
        aria-hidden="true"
        className="absolute top-[18px] left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2 w-[88px] h-[22px] rounded-full bg-[#111111]"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#2B332F]" />
        <span className="w-8 h-1.5 rounded-full bg-[#2B332F]" />
      </div>

      {/* Screen viewport */}
      <div className="relative w-full aspect-[360/760] rounded-[30px] overflow-hidden bg-white border-[2px] border-[#111111]">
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
    </div>
  );
}
