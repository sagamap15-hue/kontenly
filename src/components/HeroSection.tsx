import { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, CalendarCheck2, Eye, Sparkles } from 'lucide-react';
import heroPhoneImg from '../assets/kontenly-hero-phone.png';
import { CTA_URL } from '../data/kontenlyData';
import { HeroSkyBackdrop } from './SkyDecorations';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 18 });

  const phoneX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const phoneY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const phoneRotate = useTransform(smoothX, [-1, 1], [-2.5, 2.5]);
  const stickerLeftX = useTransform(smoothX, [-1, 1], [16, -16]);
  const stickerLeftY = useTransform(smoothY, [-1, 1], [14, -14]);
  const stickerRightX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const stickerRightY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const cloudX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const cloudY = useTransform(smoothY, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      const nx = Math.max(-1, Math.min(1, event.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 30));
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', handleDeviceOrientation);
  }, [pointerX, pointerY, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF2] via-white to-white nb-grid-bg border-b-[2.5px] border-[#111111]"
    >
      {/* Animated Sky: Drifting Clouds, Gliding Birds, and Sunburst */}
      <HeroSkyBackdrop parallaxX={cloudX} parallaxY={cloudY} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <p className="text-sm sm:text-base font-extrabold tracking-tight text-[#1A1F1C] mb-3">
              Kontenly · Perencana &amp; Pemantau Konten Media Sosial
            </p>

            <h1 className="text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#111111] text-balance max-w-2xl mx-auto lg:mx-0">
              Semua jadwal konten,{' '}
              <motion.span
                initial={prefersReducedMotion ? false : { rotate: -3, scale: 0.96 }}
                animate={{ rotate: -1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block bg-[#FFE17B] px-2.5 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
              >
                rapi di satu tempat.
              </motion.span>
            </h1>

            <p className="mt-5 text-base sm:text-lg lg:text-xl font-medium text-[#1A1F1C]/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Rencanakan, jadwalkan, dan pantau performa konten Instagram &amp; TikTok tanpa ribet.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#111111] hover:bg-[#1A1F1C] text-[#FFE17B] font-extrabold text-base sm:text-lg px-7 py-4 min-h-[52px] rounded-2xl whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <span>Coba Kontenly</span>
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              </a>

              <a
                href="#pratinjau"
                className="inline-flex items-center justify-center px-5 py-3.5 min-h-[48px] rounded-2xl font-bold text-sm sm:text-base text-[#111111] bg-[#B8C5C0]/75 hover:bg-[#B8C5C0] border-2 border-[#111111] transition-colors whitespace-nowrap"
              >
                Lihat Tampilan Aplikasi
              </a>
            </div>

            <p className="mt-5 text-xs sm:text-sm font-medium text-[#1A1F1C]/75">
              Untuk kreator · UMKM &amp; brand · organisasi · panitia event · tim humas
            </p>
          </motion.div>

          {/* Right Floating Cutout Phone Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-4 pb-6 lg:py-0">
            {/* Animated Yellow Accent Backdrop */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { rotate: [3, 5, 3], scale: [1, 1.02, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[270px] h-[310px] sm:w-[320px] sm:h-[360px] rounded-[40px] bg-[#FFE17B] border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111]"
            />

            {/* Floating Sticker Top-Left */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: stickerLeftX, y: stickerLeftY }}
              animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 absolute -top-2 left-2 xl:-left-4 z-20 bg-white px-3.5 py-2.5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] -rotate-3"
            >
              <CalendarCheck2 className="w-4 h-4 text-[#111111] stroke-[2.5]" />
              <span className="text-xs font-extrabold text-[#111111] whitespace-nowrap">
                IG &amp; TikTok Terjadwal
              </span>
            </motion.div>

            {/* Floating Sticker Bottom-Right */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: stickerRightX, y: stickerRightY }}
              animate={prefersReducedMotion ? undefined : { y: [5, -6, 5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-2 absolute bottom-2 right-0 sm:right-2 xl:-right-4 z-20 bg-[#1A1F1C] text-[#FFE17B] px-3.5 py-2.5 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] rotate-2"
            >
              <Eye className="w-4 h-4 stroke-[2.5]" />
              <span className="text-xs font-extrabold whitespace-nowrap tabular-nums">
                17.310 views minggu ini
              </span>
            </motion.div>

            {/* Floating Sticker Middle-Left */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4], rotate: [-6, -2, -6] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-1.5 absolute top-14 -left-1 sm:left-0 z-20 bg-[#B8C5C0] text-[#111111] px-3 py-2 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
            >
              <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="text-xs font-extrabold whitespace-nowrap">Siap Post</span>
            </motion.div>

            {/* Floating Transparent Cutout Phone */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: phoneX, y: phoneY, rotate: phoneRotate }
              }
              animate={prefersReducedMotion ? undefined : { y: [-8, 8, -8] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-[260px] sm:w-[300px] lg:w-[325px] select-none"
            >
              <img
                src={heroPhoneImg}
                alt="Mockup 3D aplikasi Kontenly menampilkan layar Dashboard Overview"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-auto block drop-shadow-[0_18px_22px_rgba(17,17,17,0.28)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
