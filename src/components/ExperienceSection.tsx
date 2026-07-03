import { serviceCards } from '../data/travelData';

export default function ExperienceSection({ onReserve }: { onReserve: () => void }) {
  return (
    <section className="border-y border-white/10 bg-[#111111] py-24 sm:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-4">Concierge architecture</p>
          <h2 className="font-serif text-5xl leading-tight text-white sm:text-7xl">
            Every transfer, table, and threshold handled.
          </h2>
          <button
            className="mt-8 border border-brand-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold transition hover:bg-brand-gold hover:text-brand-black"
            type="button"
            onClick={onReserve}
          >
            Start planning
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {serviceCards.map((service, index) => (
            <div className="glass-panel min-h-40 p-6" key={service}>
              <p className="font-mono text-xs text-brand-gold">0{index + 1}</p>
              <p className="mt-8 font-serif text-2xl leading-tight text-white">{service}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
