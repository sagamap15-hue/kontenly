import { motion, useReducedMotion } from 'motion/react';
import { BarChart3, CalendarDays, Check, Kanban } from 'lucide-react';
import { FEATURES, type FeatureItem } from '../data/kontenlyData';
import { FlappingBird, FloatingHeart, FloatingSpark, NeoCloud } from './SkyDecorations';

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const iconProps = { className: 'w-7 h-7 text-[#111111] stroke-[2.2]', 'aria-hidden': true as const };
  switch (name) {
    case 'calendar':
      return <CalendarDays {...iconProps} />;
    case 'layers':
      return <Kanban {...iconProps} />;
    case 'barChart':
      return <BarChart3 {...iconProps} />;
  }
}

export function FeaturesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="fitur"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#B8C5C0]/30 border-y-[2.5px] border-[#111111]"
    >
      {/* Ambient Drifting Cloud & Gliding Bird */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [-12, 16, -12], y: [0, -6, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block pointer-events-none absolute top-8 right-10 opacity-85"
      >
        <NeoCloud className="w-28 h-auto" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: ['105%', '-12%'], y: [0, -10, 6, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex items-center gap-3 pointer-events-none absolute top-14 left-0 w-full opacity-75"
      >
        <FlappingBird className="w-8 h-auto" flapDuration={0.85} />
        <FlappingBird className="w-6 h-auto -mt-3" flapDuration={0.95} delay={0.3} />
      </motion.div>

      <FloatingSpark
        className="hidden md:block pointer-events-none absolute bottom-10 left-8 w-6 h-6"
        duration={4.8}
      />
      <FloatingHeart
        className="hidden md:block pointer-events-none absolute bottom-12 right-12 w-8 h-8"
        fill="#FF8FAB"
        duration={3.1}
        delay={0.4}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-extrabold tracking-tight text-[#1A1F1C]/75 mb-2">
            Tiga Fitur Utama
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] text-balance">
            Semua yang dibutuhin tim media,{' '}
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0], rotate: [0.8, -0.8, 0.8] }}
              transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block bg-[#FFE17B] px-2.5 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              tanpa fitur ribet.
            </motion.span>
          </h2>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {FEATURES.map((feature, idx) => (
            <motion.article
              key={feature.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -8,
                      rotate: idx % 2 === 0 ? -0.6 : 0.6,
                      transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                    }
              }
              className="rounded-3xl border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[10px_10px_0px_#111111] transition-shadow p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: feature.bgColor }}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -3, 0] }
                    }
                    transition={{
                      duration: 3 + idx * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-14 h-14 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center"
                  >
                    <FeatureIcon name={feature.iconName} />
                  </motion.div>
                  <span className="text-2xl font-extrabold tracking-tight text-[#111111]/40 tabular-nums">
                    {feature.number}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight text-[#111111]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base font-medium text-[#111111]/85 leading-relaxed">
                  {feature.summary}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t-2 border-[#111111]/15 space-y-2.5">
                {feature.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-semibold text-[#111111]"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-[#111111] text-[#FFE17B] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
