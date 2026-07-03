import BentoGrid from '../components/BentoGrid';
import HeroCanvas from '../components/HeroCanvas';
import PricingSection from '../components/PricingSection';
import { useRef } from 'react';

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <main className="w-full bg-[#0c0c0c]">
      <div ref={containerRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <HeroCanvas scrollTrackRef={containerRef} />
        </div>
      </div>

      <div className="relative z-10 bg-[#0c0c0c]">
        <PricingSection />
        <BentoGrid />
      </div>
    </main>
  );
}
