import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';

const MARQUEE_WORDS = ['Kalender', 'Konten', 'Monitor', 'Laporan'];

interface MarqueeStripProps {
  variant?: 'dark' | 'sage';
}

export function MarqueeStrip({ variant = 'dark' }: MarqueeStripProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === 'dark';

  const bgClass = isDark
    ? 'bg-[#1A1F1C] text-[#FFE17B]'
    : 'bg-[#B8C5C0] text-[#111111]';

  const repeatedItems = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      aria-label="Fitur utama Kontenly: Kalender, Konten, Monitor, Laporan"
      className={`w-full overflow-hidden border-y-[2.5px] border-[#111111] py-3.5 sm:py-4 select-none ${bgClass}`}
    >
      {prefersReducedMotion ? (
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-extrabold text-base sm:text-lg tracking-tight">
          {MARQUEE_WORDS.map((word, idx) => (
            <span key={word} className="inline-flex items-center gap-6">
              <span>{word}</span>
              {idx < MARQUEE_WORDS.length - 1 && (
                <span aria-hidden="true" className="opacity-60">
                  —
                </span>
              )}
            </span>
          ))}
        </div>
      ) : (
        <div className="animate-kontenly-marquee flex items-center">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {repeatedItems.map((word, i) => (
                <div
                  key={`${loopIndex}-${i}`}
                  className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 font-extrabold text-base sm:text-xl tracking-tight whitespace-nowrap"
                >
                  <motion.span
                    animate={{ y: i % 2 === 0 ? [-2, 2, -2] : [2, -2, 2] }}
                    transition={{
                      duration: 2.2,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                  {i % 2 === 0 ? (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.25, 1], rotate: [-8, 8, -8] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <Heart
                        className={`w-4 h-4 stroke-[2.4] ${
                          isDark
                            ? 'fill-[#FF8FAB] text-[#FFE17B]'
                            : 'fill-[#FF8FAB] text-[#111111]'
                        }`}
                      />
                    </motion.span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`inline-block w-2.5 h-2.5 rounded-sm rotate-45 ${
                        isDark ? 'bg-[#FFE17B]' : 'bg-[#111111]'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
