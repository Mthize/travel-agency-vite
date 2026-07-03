import { RefObject, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCanvasVideo } from '../hooks/useCanvasVideo';

gsap.registerPlugin(ScrollTrigger);

type HeroCanvasProps = {
  scrollTrackRef: RefObject<HTMLDivElement | null>;
};

const FRAME_COUNT = 900;

export default function HeroCanvas({ scrollTrackRef }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textRef1 = useRef<HTMLHeadingElement | null>(null);
  const textRef2 = useRef<HTMLHeadingElement | null>(null);
  const textRef3 = useRef<HTMLHeadingElement | null>(null);
  const { drawFrame, isLoading, progress } = useCanvasVideo(canvasRef, FRAME_COUNT);

  useEffect(() => {
    if (isLoading || !scrollTrackRef.current) return undefined;

    drawFrame(0);

    const handleResize = () => {
      const scrollTrigger = ScrollTrigger.getById('hero-scroll');
      if (scrollTrigger) {
        drawFrame(scrollTrigger.progress * (FRAME_COUNT - 1));
      }
    };

    window.addEventListener('resize', handleResize);

    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'hero-scroll',
        trigger: scrollTrackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0,
        onUpdate: (self) => {
          const frameIndex = Math.floor(self.progress * (FRAME_COUNT - 1));
          drawFrame(frameIndex);
        },
      },
    });

    tl.fromTo(
      textRef1.current,
      { opacity: 0, scale: 0.9, y: 50 },
      { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.1 },
      0,
    );
    tl.to(textRef1.current, { opacity: 0, scale: 1.1, y: -50, ease: 'power2.in', duration: 0.05 }, 0.2);
    tl.fromTo(
      textRef2.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, ease: 'power2.out', duration: 0.1 },
      0.3,
    );
    tl.to(textRef2.current, { opacity: 0, x: -50, ease: 'power2.in', duration: 0.05 }, 0.55);
    tl.fromTo(
      textRef3.current,
      { opacity: 0, scale: 0.9, y: 50 },
      { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.1 },
      0.65,
    );

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getById('hero-scroll')?.kill();
      tl.kill();
    };
  }, [drawFrame, isLoading, scrollTrackRef]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
        <h1 className="mb-4 font-serif text-2xl tracking-widest">LOADING EXPERIENCE</h1>
        <div className="h-0.5 w-64 overflow-hidden bg-white/20">
          <div className="h-full bg-white transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-black">
      <canvas ref={canvasRef} className="block h-full w-full object-cover contrast-[1.05] saturate-[1.05]" />
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute inset-0 flex items-center justify-center">
          <h1
            ref={textRef1}
            className="text-center font-serif text-[clamp(4rem,10vw,8rem)] leading-[0.9] text-white opacity-0 drop-shadow-2xl"
          >
            EXPLORE
            <br />
            PARADISE
          </h1>
        </div>

        <div className="absolute inset-0 flex items-end justify-start pb-32 pl-10 md:pl-20">
          <div>
            <h1
              ref={textRef2}
              className="text-left font-serif text-[clamp(3rem,6vw,5rem)] leading-none text-white opacity-0 drop-shadow-2xl"
            >
              We have
              <br />
              financing
              <br />
              plans.
            </h1>
            <Link to="/contact">
              <button className="pointer-events-auto mt-6 rounded-full border border-white/20 bg-white/10 px-8 py-3 font-sans text-xs uppercase tracking-widest text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-brand-gold/20">
                Contact Us
              </button>
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h1
            ref={textRef3}
            className="text-center font-serif text-[clamp(3rem,8vw,7rem)] leading-none text-white opacity-0 drop-shadow-2xl"
          >
            YOU DESERVE IT
          </h1>
        </div>
      </div>
    </div>
  );
}
