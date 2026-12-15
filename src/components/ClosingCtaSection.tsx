import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_URL } from '../data/kontenlyData';
import {
  FlappingBird,
  FloatingHeart,
  FloatingHeartCluster,
  FloatingSpark,
  NeoCloud,
} from './SkyDecorations';

export function ClosingCtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-white">
      {/* Ambient Drifting Clouds, Birds, Hearts & Sparks Framing the CTA */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [-12, 16, -12], y: [0, -6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block pointer-events-none absolute top-6 left-4 lg:left-12 z-10"
      >
        <NeoCloud className="w-24 lg:w-28 h-auto" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [14, -14, 14], y: [0, 6, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block pointer-events-none absolute bottom-6 right-4 lg:right-12 z-10"
      >
        <NeoCloud className="w-24 lg:w-28 h-auto" fill="#E8EFEC" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: ['-10%', '108%'], y: [0, -10, 6, 0] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex items-center gap-3 pointer-events-none absolute top-9 left-0 w-full z-10"
      >
        <FlappingBird className="w-9 h-auto" flapDuration={0.76} />
        <FlappingBird className="w-6 h-auto -mt-3" flapDuration={0.9} delay={0.3} />
      </motion.div>

      <FloatingSpark
        className="hidden md:block pointer-events-none absolute bottom-14 left-16 z-10 w-6 h-6"
        duration={4.3}
      />
      <FloatingSpark
        className="hidden md:block pointer-events-none absolute top-14 right-16 z-10 w-6 h-6"
        fill="#B8C5C0"
        duration={5}
        delay={0.7}
      />

      {/* Cute Floating Hearts framing the CTA */}
      <FloatingHeart
        className="pointer-events-none absolute top-10 right-6 sm:right-24 z-10 w-7 h-7 sm:w-8 sm:h-8"
        fill="#FF8FAB"
        duration={2.9}
      />
      <FloatingHeartCluster className="hidden sm:block pointer-events-none absolute bottom-10 left-8 lg:left-24 z-10" />

      <div className="relative z-0 max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#FFE17B] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] text-balance max-w-2xl mx-auto">
            Siap bikin konten{' '}
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [-1.5, 1.5, -1.5], y: [0, -3, 0] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block bg-white px-3 py-0.5 rounded-2xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              lebih teratur?
            </motion.span>
          </h2>

          <p className="mt-5 text-base sm:text-lg font-semibold text-[#111111]/85 max-w-xl mx-auto leading-relaxed">
            Rapikan jadwal posting Instagram, TikTok, dan Facebook tim kamu sekarang. Langsung buka dan pakai tanpa instalasi.
          </p>

          <div className="mt-8 flex justify-center">
            <motion.a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: [1, 1.03, 1],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="nb-btn inline-flex items-center justify-center gap-2.5 bg-[#111111] hover:bg-[#1A1F1C] text-[#FFE17B] font-extrabold text-base sm:text-lg px-8 py-4 min-h-[56px] rounded-2xl whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>Coba Kontenly Sekarang</span>
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
