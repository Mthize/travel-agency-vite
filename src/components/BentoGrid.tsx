import { motion } from 'framer-motion';
import { BentoCard, bentoCards } from '../data/travelData';

function Card({ card, index }: { card: BentoCard; index: number }) {
  const isLarge = card.size === 'large';
  const isWide = card.size === 'wide';
  const isPenthouse = card.id === 'penthouse';
  let spanClasses = 'col-span-1 aspect-square md:row-span-1';

  if (isLarge) {
    spanClasses = 'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto';
  } else if (isWide) {
    spanClasses = 'aspect-[2/1] md:col-span-2 md:row-span-1';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative overflow-hidden rounded-3xl bg-neutral-900 ${spanClasses} ${
        isPenthouse ? 'border border-travel-gold/20 shadow-[0_0_30px_-5px_rgba(212,175,55,0.3)]' : ''
      }`}
    >
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 ${
            isPenthouse ? 'opacity-80' : ''
          }`}
        >
          <source src={card.videoPath} type="video/mp4" />
        </video>
        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            isPenthouse ? 'from-black/80 via-black/40 to-transparent' : 'from-black/60 via-black/20 to-transparent'
          } opacity-60 transition-opacity duration-700 ease-in-out group-hover:opacity-40`}
        />
      </div>

      <div className="absolute inset-0 z-10 m-4 rounded-2xl border border-white/10 bg-white/5 opacity-0 backdrop-blur-[2px] transition-opacity duration-700 ease-in-out group-hover:opacity-100" />

      <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 transition-transform duration-700 ease-[0.25,0.1,0.25,1.0] group-hover:-translate-y-2 md:p-8">
        <div className="flex items-start justify-between">
          <span
            className={`inline-block rounded-full border px-3 py-1 font-mono text-xs backdrop-blur-md transition-colors duration-500 ${
              isPenthouse
                ? 'border-travel-gold/30 bg-travel-gold/20 text-travel-gold'
                : 'border-white/10 bg-black/30 text-travel-white/80'
            }`}
          >
            {card.stats}
          </span>
          <div
            className={`rounded-full bg-white p-2 text-black opacity-0 transition-opacity delay-100 duration-700 group-hover:opacity-100 ${
              isPenthouse ? 'bg-travel-gold text-black' : ''
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </div>

        {isPenthouse && (
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center opacity-80 transition-opacity duration-700 ease-in-out group-hover:opacity-100">
            <div className="mb-2 h-1 w-12 rounded-full bg-travel-gold/50 shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
            <div className="h-1 w-12 rounded-full bg-travel-gold/30" />
          </div>
        )}

        <div className="translate-y-4 transition-transform duration-700 ease-[0.25,0.1,0.25,1.0] group-hover:translate-y-0">
          <p className="mb-2 font-mono text-xs uppercase tracking-wide text-travel-gold">{card.subtitle}</p>
          <h3 className="mb-2 font-serif text-3xl leading-none text-white md:text-4xl">{card.title}</h3>
          <div className="h-0 overflow-hidden opacity-0 transition-all duration-700 ease-in-out group-hover:h-auto group-hover:opacity-100">
            <p className="mt-2 line-clamp-2 font-sans text-sm text-gray-200">{card.description}</p>
            <button
              className={`mt-4 border-b pb-1 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:border-travel-gold hover:text-travel-gold ${
                isPenthouse ? 'border-travel-gold text-travel-gold' : 'border-travel-gold'
              }`}
              type="button"
            >
              Explore
            </button>
          </div>
        </div>
      </div>

      <div className={`absolute right-0 top-0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${isPenthouse ? 'hidden' : ''}`}>
        <div className="h-20 w-20 rounded-tr-3xl border-r border-t border-white/20" />
      </div>

      {isPenthouse && <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-travel-gold to-transparent opacity-50" />}
    </motion.div>
  );
}

export default function BentoGrid() {
  return (
    <section className="mx-auto max-w-[1920px] bg-[#0c0c0c] px-4 py-20 pb-60">
      <div className="mb-12 px-4 md:mb-20 md:px-12">
        <h2 className="mb-4 font-serif text-4xl text-white md:text-6xl">
          Curated <span className="text-gradient-gold">Destinations</span>
        </h2>
        <div className="h-1 w-24 rounded-full bg-travel-gold" />
      </div>

      <div className="grid auto-rows-[400px] grid-cols-1 gap-6 md:grid-cols-3">
        {bentoCards.map((card, idx) => (
          <Card key={card.id} card={card} index={idx} />
        ))}
      </div>
    </section>
  );
}
