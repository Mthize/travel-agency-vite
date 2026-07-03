import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ReservationFormData, reservationSchema } from '../lib/schema';

type ReservationModalProps = {
  open: boolean;
  onClose: () => void;
};

const inputClass =
  'w-full rounded-none border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-brand-gold';

export default function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: '',
      email: '',
      destination: '',
      dates: '',
      guests: '',
      notes: '',
    },
  });

  const submitReservation = (data: ReservationFormData) => {
    console.info('Reservation inquiry', data);
    setSubmitted(true);
    reset();
  };

  const close = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/70 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm p-5 sm:p-8"
            initial={{ y: 24, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.98, opacity: 0 }}
          >
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow mb-3">Private concierge</p>
                <h2 className="font-serif text-4xl text-white sm:text-5xl">Reserve the extraordinary</h2>
              </div>
              <button className="text-2xl leading-none text-white/70 hover:text-white" type="button" onClick={close}>
                x
              </button>
            </div>

            {submitted ? (
              <div className="border border-brand-gold/40 bg-brand-gold/10 p-6">
                <p className="font-serif text-3xl text-brand-gold">Request received.</p>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  A PalmView advisor will prepare options around your dates, destination, and preferred level of
                  privacy.
                </p>
                <button
                  className="mt-6 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:border-brand-gold"
                  type="button"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            ) : (
              <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit(submitReservation)}>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Name</span>
                  <input className={inputClass} placeholder="Your name" {...register('name')} />
                  {errors.name && <span className="mt-2 block text-xs text-brand-gold">{errors.name.message}</span>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Email</span>
                  <input className={inputClass} placeholder="you@example.com" {...register('email')} />
                  {errors.email && <span className="mt-2 block text-xs text-brand-gold">{errors.email.message}</span>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Destination</span>
                  <input className={inputClass} placeholder="Maldives, Kyoto, Aspen..." {...register('destination')} />
                  {errors.destination && (
                    <span className="mt-2 block text-xs text-brand-gold">{errors.destination.message}</span>
                  )}
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Dates</span>
                  <input className={inputClass} placeholder="Preferred travel window" {...register('dates')} />
                  {errors.dates && <span className="mt-2 block text-xs text-brand-gold">{errors.dates.message}</span>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Guests</span>
                  <input className={inputClass} placeholder="2 adults, 2 children" {...register('guests')} />
                  {errors.guests && <span className="mt-2 block text-xs text-brand-gold">{errors.guests.message}</span>}
                </label>
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/60">Notes</span>
                  <textarea
                    className={`${inputClass} min-h-32 resize-y`}
                    placeholder="Occasion, room preferences, arrival city, privacy needs..."
                    {...register('notes')}
                  />
                </label>
                <button
                  className="md:col-span-2 bg-brand-gold px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-black transition hover:bg-brand-white"
                  type="submit"
                >
                  Send inquiry
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
