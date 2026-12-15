import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_URL } from '../data/kontenlyData';

export function ClosingCtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#FFE17B] border-[3px] border-[#111111] shadow-[8px_8px_0px_#111111] px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] text-balance max-w-2xl mx-auto">
            Siap bikin konten lebih teratur?
          </h2>

          <p className="mt-4 text-base sm:text-lg font-semibold text-[#111111]/85 max-w-xl mx-auto leading-relaxed">
            Rapikan jadwal posting Instagram &amp; TikTok tim kamu sekarang. Langsung buka dan pakai tanpa instalasi.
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
