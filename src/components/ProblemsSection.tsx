import { motion, useReducedMotion } from 'motion/react';
import { BarChart2, CalendarX2, HelpCircle, MessageSquareOff } from 'lucide-react';
import { PROBLEMS, type ProblemItem } from '../data/kontenlyData';

function ProblemIcon({ name }: { name: ProblemItem['iconName'] }) {
  const iconProps = { className: 'w-6 h-6 text-[#111111] stroke-[2.2]', 'aria-hidden': true as const };
  switch (name) {
    case 'message':
      return <MessageSquareOff {...iconProps} />;
    case 'calendar':
      return <CalendarX2 {...iconProps} />;
    case 'help':
      return <HelpCircle {...iconProps} />;
    case 'chart':
      return <BarChart2 {...iconProps} />;
  }
}

export function ProblemsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="masalah" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-extrabold tracking-tight text-[#1A1F1C]/75 mb-2">
            Masalah yang Sering Dialami Pengelola Konten
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] text-balance">
            Masih ngatur konten lewat grup chat?
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium text-[#1A1F1C]/80 leading-relaxed">
            Mulai dari kreator, pengelola brand, panitia event, sampai tim humas sering mencatat ide di chat dan spreadsheet yang terpisah. Akibatnya jadwal posting terlewat, status konten tidak jelas, dan performa konten baru dicek kalau sempat.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROBLEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.09,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }
              }
              className="nb-card rounded-2xl bg-white p-6 flex flex-col justify-between transition-shadow hover:shadow-[7px_7px_0px_#111111]"
            >
              <div>
                <div
                  className="w-12 h-12 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center mb-5"
                  style={{ backgroundColor: item.accent }}
                >
                  <ProblemIcon name={item.iconName} />
                </div>
                <h3 className="text-lg font-extrabold tracking-tight text-[#111111] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] font-medium text-[#1A1F1C]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
