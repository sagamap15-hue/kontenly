import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { APP_SCREENS } from '../data/kontenlyData';
import { CountUpNumber } from './CountUpNumber';
import { PhoneMockup } from './PhoneMockup';
import { FlappingBird, FloatingHeart, FloatingSpark, NeoCloud } from './SkyDecorations';

export function InteractiveShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  const activeScreen = APP_SCREENS[activeIndex];

  const selectIndex = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + APP_SCREENS.length) % APP_SCREENS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % APP_SCREENS.length);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) {
      handleNext();
    } else if (info.offset.x > 45) {
      handlePrev();
    }
  };

  return (
    <section
      id="pratinjau"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#1A1F1C] text-white border-y-[2.5px] border-[#111111]"
    >
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: ['-5%', '105%'], y: [0, -10, 4, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex items-center gap-3 pointer-events-none absolute top-7 left-0 w-full opacity-45"
      >
        <FlappingBird className="w-8 h-auto" strokeColor="#FFE17B" flapDuration={0.9} />
        <FlappingBird className="w-6 h-auto -mt-3" strokeColor="#B8C5C0" flapDuration={1.05} delay={0.3} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [14, -14, 14], y: [0, -6, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block pointer-events-none absolute bottom-8 left-8 opacity-20"
      >
        <NeoCloud className="w-32 h-auto" fill="#B8C5C0" shadowColor="#000000" />
      </motion.div>

      <FloatingSpark
        className="hidden md:block pointer-events-none absolute bottom-12 right-12 w-7 h-7"
        duration={4.2}
      />
      <FloatingHeart
        className="hidden md:block pointer-events-none absolute top-12 right-10 w-8 h-8"
        fill="#FF8FAB"
        duration={3.1}
      />
      <FloatingHeart
        className="hidden lg:block pointer-events-none absolute bottom-14 left-12 w-6 h-6"
        fill="#FFB3C6"
        duration={2.7}
        delay={0.6}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold tracking-wide text-[#FFE17B] mb-2">
              Intip Isi Aplikasinya
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white text-balance">
              Lima layar utama,{' '}
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -2.5, 0], rotate: [-0.8, 0.8, -0.8] }
                }
                transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block text-[#FFE17B] underline decoration-[#FF8FAB] decoration-[3px] underline-offset-4"
              >
                gampang dipakai di HP.
              </motion.span>
            </h2>
          </div>

          {/* Animated Count-up Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="rounded-2xl bg-[#FFE17B] text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] px-4 py-3">
              <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                <CountUpNumber target={17310} />
              </div>
              <p className="text-xs font-bold text-[#111111]/85 mt-0.5">total views</p>
            </div>
            <div className="rounded-2xl bg-[#B8C5C0] text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] px-4 py-3">
              <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                <CountUpNumber target={1532} />
              </div>
              <p className="text-xs font-bold text-[#111111]/85 mt-0.5">total likes</p>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl bg-white text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] px-4 py-3">
              <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                <CountUpNumber target={12} />
              </div>
              <p className="text-xs font-bold text-[#111111]/85 mt-0.5">total konten</p>
            </div>
          </div>
        </div>

        {/* Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="Pilih tampilan layar Kontenly"
          className="mt-10 flex flex-wrap items-center gap-2.5 sm:gap-3"
        >
          {APP_SCREENS.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectIndex(idx)}
                className={`px-4 sm:px-5 py-2.5 min-h-[44px] rounded-xl font-extrabold text-sm sm:text-base border-2 border-[#111111] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE17B] ${
                  isActive
                    ? 'bg-[#FFE17B] text-[#111111] shadow-[4px_4px_0px_#111111] -translate-y-0.5'
                    : 'bg-white/10 text-white hover:bg-white/20 border-white/25'
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Phone Frame with Swipe/Slide */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative flex items-center justify-center w-full">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Layar sebelumnya"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE17B] transition-colors mr-3 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>

              <motion.div
                drag={prefersReducedMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing touch-pan-y"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeScreen.id}
                    custom={direction}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, x: direction > 0 ? 28 : -28 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, x: direction > 0 ? -28 : 28 }
                    }
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <PhoneMockup
                      imageSrc={activeScreen.image}
                      alt={`Tangkapan layar ${activeScreen.label} di aplikasi Kontenly`}
                      label={activeScreen.label}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Layar berikutnya"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE17B] transition-colors ml-3 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Mobile Prev/Next Controls */}
            <div className="mt-5 flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Layar sebelumnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <span className="text-sm font-bold text-[#B8C5C0] tabular-nums px-2">
                {activeIndex + 1} / {APP_SCREENS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Layar berikutnya"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Screen Explanation Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white text-[#111111] border-[3px] border-[#111111] shadow-[8px_8px_0px_#FFE17B] p-6 sm:p-8 lg:p-10"
              >
                <p className="text-sm font-extrabold text-[#1A1F1C]/70 tabular-nums">
                  Layar 0{activeIndex + 1} · {activeScreen.label}
                </p>

                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                  {activeScreen.title}
                </h3>

                <p className="mt-4 text-base sm:text-lg font-medium text-[#1A1F1C]/85 leading-relaxed">
                  {activeScreen.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeScreen.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base font-semibold text-[#111111]"
                    >
                      <span className="mt-0.5 w-6 h-6 rounded-lg bg-[#FFE17B] border-2 border-[#111111] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 pt-5 border-t-2 border-[#111111]/10 text-xs sm:text-sm font-bold text-[#1A1F1C]/70">
                  Tip: Klik tab di atas atau geser layar HP untuk berpindah menu.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
