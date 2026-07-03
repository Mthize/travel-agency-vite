import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import ReservationForm from './ReservationForm';

type ServicePageProps = {
  title: string;
  subtitle: string;
  heroImage: string;
  description: string;
  features: Array<{ title: string; desc: string }>;
};

export default function ServicePage({ title, subtitle, heroImage, description, features }: ServicePageProps) {
  const [showReserve, setShowReserve] = useState(false);
  const { scrollY } = useScroll();
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="min-h-screen w-full bg-[#0c0c0c] text-white">
      <div className="relative h-[80vh] w-full overflow-hidden">
        <motion.div style={{ y: y2 }} className="absolute inset-0">
          <img src={heroImage} alt={title} className="h-[120%] w-full object-cover opacity-60" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0c0c0c]/20 to-[#0c0c0c]" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-brand-gold"
          >
            {subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 font-serif text-[clamp(3rem,8vw,6rem)] leading-none"
          >
            {title}
          </motion.h1>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            onClick={() => setShowReserve(true)}
            className="rounded-full border border-white/20 bg-white/10 px-8 py-3 font-sans text-xs uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-black"
            type="button"
          >
            Inquire Now
          </motion.button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-24 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-4xl text-white">
              Unrivaled <span className="text-brand-gold">Excellence.</span>
            </h2>
            <p className="font-sans text-lg leading-relaxed text-white/60">{description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <h3 className="mb-2 font-serif text-xl text-white">{feature.title}</h3>
                <p className="font-sans text-xs uppercase tracking-wide text-white/50">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showReserve && (
          <ReservationForm
            destination={{ title, price: 'Service Inquiry', image: heroImage }}
            onClose={() => setShowReserve(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
