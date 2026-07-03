import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Destination, destinations } from '../data/destinations';
import ReservationForm from '../components/ReservationForm';

export default function TravelPage() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <section className="min-h-screen w-full bg-[#0c0c0c] px-4 pb-20 pt-32 md:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-6 font-serif text-5xl text-white md:text-7xl">
            Plan Your <span className="text-brand-gold">Journey</span>
          </h1>
          <p className="mx-auto max-w-2xl font-sans text-lg text-white/60">
            Explore our curated selection of global sanctuaries.
            <br />
            <span className="mt-2 inline-block text-sm font-bold uppercase tracking-widest text-brand-gold">
              Double Click to Reserve
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-[500px] cursor-pointer overflow-hidden rounded-[40px] border border-white/5 transition-colors hover:border-brand-gold/30"
              onDoubleClick={() => setSelectedDestination(dest)}
            >
              <img src={dest.image} alt={dest.title} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <span className="mb-4 inline-block w-fit rounded-full border border-brand-gold/30 bg-black/20 px-3 py-1 font-mono text-xs text-brand-gold backdrop-blur-md">
                  {dest.location}
                </span>
                <h3 className="mb-2 font-serif text-3xl text-white">{dest.title}</h3>
                <div className="h-0 overflow-hidden transition-all duration-500 group-hover:h-auto">
                  <p className="mb-4 line-clamp-2 text-sm text-white/70">{dest.description}</p>
                  <p className="font-mono text-lg text-brand-gold">
                    {dest.price} <span className="align-middle text-xs text-white/40">/ Package</span>
                  </p>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="rounded-full border border-white/20 bg-black/60 px-6 py-2 backdrop-blur-md">
                  <span className="text-xs font-bold uppercase tracking-widest text-white">Double Click to Reserve</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedDestination && (
          <ReservationForm destination={selectedDestination} onClose={() => setSelectedDestination(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
