import { AboutSection } from '@/components/landing/about-section';
import { CtaPanel } from '@/components/landing/cta-panel';
import { FeaturesSection } from '@/components/landing/features-section';
import { HeroSection } from '@/components/landing/hero-section';
import { LandingFooter } from '@/components/landing/landing-footer';

export default function Home() {
  return (
    // Clips the tilted stickers and cards so they can't cause sideways scroll.
    <div className="flex flex-1 flex-col overflow-x-clip">
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <CtaPanel />
        </div>
      </main>
      <div className="mx-auto w-full max-w-site px-4 pb-16 sm:px-6">
        <LandingFooter />
      </div>
    </div>
  );
}
