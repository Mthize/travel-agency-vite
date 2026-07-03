import { motion } from 'framer-motion';
import { Destination } from '../data/destinations';

type ReservationFormProps = {
  destination?: Pick<Destination, 'title' | 'price' | 'image'>;
  onClose: () => void;
};

export default function ReservationForm({ destination, onClose }: ReservationFormProps) {
  const displayInfo = destination || {
    title: 'Plan Your Journey',
    price: 'Tailored Experience',
    image: 'https://images.unsplash.com/photo-1476900543704-4312b78632f8?q=80&w=2670&auto=format&fit=crop',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-2xl"
      >
        <div className="relative h-40 w-full">
          <img src={displayInfo.image} alt={displayInfo.title} className="h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
            type="button"
          >
            x
          </button>
          <div className="absolute bottom-4 left-6">
            <h3 className="font-serif text-3xl text-white">{displayInfo.title}</h3>
            <p className="font-mono text-sm uppercase tracking-widest text-brand-gold">{displayInfo.price}</p>
          </div>
        </div>

        <div className="space-y-6 p-8">
          <div className="grid grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/60">First Name</span>
              <input className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-brand-gold focus:outline-none" placeholder="John" />
            </label>
            <label className="space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/60">Last Name</span>
              <input className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-brand-gold focus:outline-none" placeholder="Doe" />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="block text-xs uppercase tracking-widest text-white/60">Email Address</span>
            <input className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-brand-gold focus:outline-none" placeholder="john@example.com" type="email" />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/60">Guests</span>
              <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white transition-colors focus:border-brand-gold focus:outline-none">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3-4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/60">Dates</span>
              <input className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white/80 transition-colors focus:border-brand-gold focus:outline-none" type="date" />
            </label>
          </div>

          <div className="pt-4">
            <button className="w-full rounded-lg bg-brand-gold py-4 font-sans font-bold uppercase tracking-widest text-black transition-colors duration-300 hover:bg-white" type="button">
              Confirm Reservation
            </button>
            <p className="mt-3 text-center text-[10px] uppercase tracking-wider text-white/40">
              Our concierge will contact you within 24 hours.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
