import { z } from 'zod';

export const reservationSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  destination: z.string().min(2, 'Choose a destination'),
  dates: z.string().min(2, 'Add preferred travel dates'),
  guests: z.string().min(1, 'Add guest count'),
  notes: z.string().optional(),
});

export type ReservationFormData = z.infer<typeof reservationSchema>;
