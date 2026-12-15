import { MotionConfig } from 'motion/react';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { InteractiveShowcaseSection } from './components/InteractiveShowcaseSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ProblemsSection } from './components/ProblemsSection';
import { TeamFooterSection } from './components/TeamFooterSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#111111]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <MarqueeStrip variant="dark" />
          <ProblemsSection />
          <FeaturesSection />
          <HowItWorksSection />
          <MarqueeStrip variant="sage" />
          <InteractiveShowcaseSection />
          <ClosingCtaSection />
        </main>
        <TeamFooterSection />
      </div>
    </MotionConfig>
  );
}
