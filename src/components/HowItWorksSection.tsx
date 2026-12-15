import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { STEPS } from '../data/kontenlyData';
import { FlappingBird, FloatingHeart, FloatingSpark, NeoCloud } from './SkyDecorations';

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="cara-kerja" className="relative overflow-hidden py-16 sm:py-24 bg-white">
      {/* Ambient Clouds & Sparks */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [-10, 14, -10], y: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block pointer-events-none absolute top-10 left-6 opacity-85"
      >
        <NeoCloud className="w-24 h-auto" fill="#E8EFEC" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: ['-10%', '108%'], y: [0, -8, 6, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex items-center gap-3 pointer-events-none absolute bottom-10 left-0 w-full opacity-75"
      >
        <FlappingBird className="w-7 h-auto" flapDuration={0.8} />
      </motion.div>

      <FloatingSpark
        className="hidden lg:block pointer-events-none absolute top-14 right-12 w-6 h-6"
        duration={4.2}
      />
      <FloatingHeart
        className="hidden md:block pointer-events-none absolute top-24 right-24 w-7 h-7"
        fill="#FFB3C6"
        duration={3}
        delay={0.5}
      />

      <div ref={containerRef} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-extrabold tracking-tight text-[#1A1F1C]/75 mb-2">
            Alur Kerja Praktis
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] text-balance">
            Cukup{' '}
            <motion.span
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block bg-[#FFE17B] px-2.5 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              3 langkah
            </motion.span>{' '}
            biar konten jalan terus.
          </h2>
        </motion.div>

        <div className="relative mt-12 sm:mt-16">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[16%] right-[16%] h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full h-full bg-[#111111] origin-left"
              style={{
                scaleX: prefersReducedMotion ? 1 : smoothProgress,
              }}
            />
          </div>

          {/* Mobile/Tablet Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-8 bottom-8 left-7 w-1.5 bg-[#E5E7EB] rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full h-full bg-[#111111] origin-top"
              style={{
                scaleY: prefersReducedMotion ? 1 : smoothProgress,
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReducedMotion ? 0 : idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-6 lg:text-center"
              >
                {/* Step Number Badge with bounce */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -4, 0] }
                  }
                  transition={{
                    duration: 2.8,
                    delay: idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFE17B] border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center font-extrabold text-2xl text-[#111111] shrink-0 tabular-nums"
                >
                  {step.number}
                </motion.div>

                {/* Step Card */}
                <motion.div
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -4, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }
                  }
                  className="nb-card flex-1 rounded-2xl bg-white p-6 w-full transition-shadow hover:shadow-[7px_7px_0px_#111111]"
                >
                  <h3 className="text-xl font-extrabold tracking-tight text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-medium text-[#1A1F1C]/80 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
