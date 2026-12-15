import { motion, useReducedMotion, type MotionValue } from 'motion/react';

interface NeoCloudProps {
  className?: string;
  fill?: string;
  shadowColor?: string;
}

export function NeoCloud({
  className = 'w-28 h-auto',
  fill = '#FFFFFF',
  shadowColor = '#111111',
}: NeoCloudProps) {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Hard offset shadow */}
      <path
        d="M36 78H146C160.359 78 172 66.3594 172 52C172 38.758 162.103 27.829 149.286 26.204C144.69 13.84 132.78 5 118.8 5C105.786 5 94.595 12.668 89.406 23.751C85.442 21.372 80.804 20 75.85 20C61.297 20 49.5 31.797 49.5 46.35C49.5 47.089 49.53 47.821 49.59 48.545C46.462 47.147 42.999 46.35 39.35 46.35C25.902 46.35 15 57.252 15 70.7C15 74.736 15.983 78 36 78Z"
        fill={shadowColor}
        transform="translate(5 5)"
      />
      {/* Main cloud body */}
      <path
        d="M36 78H146C160.359 78 172 66.3594 172 52C172 38.758 162.103 27.829 149.286 26.204C144.69 13.84 132.78 5 118.8 5C105.786 5 94.595 12.668 89.406 23.751C85.442 21.372 80.804 20 75.85 20C61.297 20 49.5 31.797 49.5 46.35C49.5 47.089 49.53 47.821 49.59 48.545C46.462 47.147 42.999 46.35 39.35 46.35C25.902 46.35 15 57.252 15 70.7C15 74.736 15.983 78 36 78Z"
        fill={fill}
        stroke="#111111"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Inner sage contour accent */}
      <path
        d="M38 69H144"
        stroke="#B8C5C0"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface FlappingBirdProps {
  className?: string;
  flapDuration?: number;
  delay?: number;
  strokeColor?: string;
}

export function FlappingBird({
  className = 'w-10 h-6',
  flapDuration = 0.9,
  delay = 0,
  strokeColor = '#111111',
}: FlappingBirdProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scaleY: [1, 0.55, 1, 1.15, 1],
              y: [0, -3, 0, 2, 0],
            }
      }
      transition={{
        duration: flapDuration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <path
        d="M4 22C12 9 24 9 32 21C40 9 52 9 60 22"
        stroke={strokeColor}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="22" r="3" fill="#FFE17B" stroke={strokeColor} strokeWidth="2" />
    </motion.svg>
  );
}

interface HeroSkyBackdropProps {
  parallaxX?: MotionValue<number>;
  parallaxY?: MotionValue<number>;
}

export function HeroSkyBackdrop({ parallaxX, parallaxY }: HeroSkyBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Playful Neo-Brutalist Sunburst Top-Right */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:block absolute -top-12 right-[6%] lg:right-[34%] w-28 h-28 opacity-90"
      >
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <circle
            cx="60"
            cy="60"
            r="30"
            fill="#FFE17B"
            stroke="#111111"
            strokeWidth="3.5"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="10"
              x2="60"
              y2="22"
              stroke="#111111"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* Cloud 1: Top-Left Drifting */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [-14, 18, -14], y: [0, -7, 0] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-2 sm:top-10 sm:left-8 opacity-95"
      >
        <NeoCloud className="w-24 sm:w-32 lg:w-36 h-auto" />
      </motion.div>

      {/* Cloud 2: Upper-Right behind phone */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [16, -20, 16], y: [0, 8, 0] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-10 right-4 lg:right-10 opacity-95"
      >
        <NeoCloud className="w-28 lg:w-36 h-auto" fill="#FFFFFF" />
      </motion.div>

      {/* Cloud 3: Soft Sage Cloud Mid-Left */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [-10, 14, -10], y: [4, -4, 4] }
        }
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:block absolute bottom-10 left-[44%] opacity-90"
      >
        <NeoCloud className="w-28 h-auto" fill="#E8EFEC" />
      </motion.div>

      {/* Cloud 4: Mobile Bottom-Right gentle drift */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [8, -10, 8], y: [0, -5, 0] }
        }
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="sm:hidden absolute top-[46%] -right-4 opacity-85"
      >
        <NeoCloud className="w-24 h-auto" />
      </motion.div>

      {/* Gliding Flock of Birds (Horizontal cruise + wing flap) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: ['-10%', '110%'], y: [0, -18, 6, -12, 0] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute top-16 sm:top-20 left-0 w-full"
      >
        <div className="inline-flex items-center gap-4">
          <FlappingBird className="w-9 sm:w-11 h-auto" flapDuration={0.75} />
          <FlappingBird className="w-7 sm:w-8 h-auto -mt-4" flapDuration={0.9} delay={0.25} />
          <FlappingBird className="w-6 sm:w-7 h-auto mt-2" flapDuration={0.82} delay={0.45} />
        </div>
      </motion.div>

      {/* Second Higher Bird Pair (Opposite gentle glide) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: ['105%', '-15%'], y: [0, 12, -8, 6, 0] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'linear', delay: 4 }}
        className="hidden sm:block absolute bottom-20 left-0 w-full"
      >
        <div className="inline-flex items-center gap-3">
          <FlappingBird className="w-8 h-auto" flapDuration={0.85} delay={0.1} />
          <FlappingBird className="w-6 h-auto -mt-3" flapDuration={0.95} delay={0.35} />
        </div>
      </motion.div>
    </div>
  );
}
