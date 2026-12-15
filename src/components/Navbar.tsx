import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_URL } from '../data/kontenlyData';
import { KontenlyLogoMark } from './KontenlyLogoMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-b-[2.5px] border-[#111111] shadow-[0_4px_0px_#111111]'
          : 'bg-white border-b-[2px] border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-lg"
        >
          <KontenlyLogoMark />
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111]">
            Kontenly
          </span>
        </a>

        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nb-btn inline-flex items-center justify-center gap-1.5 bg-[#FFE17B] hover:bg-[#ffd64f] text-[#111111] font-extrabold text-sm sm:text-base px-4 sm:px-5 py-2.5 min-h-[44px] rounded-xl whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <span>Coba Kontenly</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
        </a>
      </div>

      {/* Scroll progress indicator */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="h-[3px] bg-[#FFE17B] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      )}
    </header>
  );
}
