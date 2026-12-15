import { motion, useReducedMotion } from 'motion/react';
import { BarChart3, CalendarDays, Check, Kanban } from 'lucide-react';
import { FEATURES, type FeatureItem } from '../data/kontenlyData';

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
      className="py-16 sm:py-24 bg-[#B8C5C0]/30 border-y-[2.5px] border-[#111111]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
            Semua yang dibutuhin tim media, tanpa fitur ribet.
          </h2>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {FEATURES.map((feature, idx) => (
            <motion.article
              key={feature.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -6,
                      transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                    }
              }
              className="rounded-3xl border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111] hover:shadow-[9px_9px_0px_#111111] transition-shadow p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: feature.bgColor }}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center">
                    <FeatureIcon name={feature.iconName} />
                  </div>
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
