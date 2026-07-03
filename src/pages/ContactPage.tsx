import { ChangeEvent, FormEvent, useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.alert('Thank you for your message. We will be in touch shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0c0c0c] pb-20 pt-32 text-white">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-brand-gold/5 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-20 px-6 lg:grid-cols-2">
        <div className="mt-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="mb-6 font-sans text-sm uppercase tracking-[0.3em] text-brand-gold">Contact Us</p>
            <h1 className="mb-8 font-serif text-6xl leading-tight md:text-8xl">
              Let's start the <br /> conversation.
            </h1>
            <p className="mb-12 max-w-md font-sans text-lg leading-relaxed text-white/60">
              Whether you are planning a sabbatical, a honeymoon, or a corporate retreat, our experts are ready to craft
              your perfect itinerary.
            </p>

            <div className="space-y-8 font-sans">
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-white">Email</h3>
                <p className="text-xl font-light text-white/80">concierge@palmview.com</p>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-white">Phone</h3>
                <p className="text-xl font-light text-white/80">+1 (212) 555-0199</p>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-white">Office</h3>
                <p className="text-xl font-light text-white/80">
                  444 Madison Avenue
                  <br />
                  New York, NY 10022
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="space-y-2">
                <span className="block text-xs uppercase tracking-widest text-white/50">Name</span>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-b border-white/20 bg-transparent py-3 text-white transition-colors focus:border-brand-gold focus:outline-none"
                  placeholder="John Doe"
                />
              </label>
              <label className="space-y-2">
                <span className="block text-xs uppercase tracking-widest text-white/50">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-b border-white/20 bg-transparent py-3 text-white transition-colors focus:border-brand-gold focus:outline-none"
                  placeholder="john@example.com"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/50">Subject</span>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full appearance-none border-b border-white/20 bg-transparent py-3 text-white transition-colors focus:border-brand-gold focus:outline-none"
              >
                <option value="" className="bg-black text-white/50">
                  Select a topic
                </option>
                <option value="plan" className="bg-black text-white">
                  Plan a Trip
                </option>
                <option value="media" className="bg-black text-white">
                  Media Inquiry
                </option>
                <option value="other" className="bg-black text-white">
                  Other
                </option>
              </select>
            </label>

            <label className="block space-y-2">
              <span className="block text-xs uppercase tracking-widest text-white/50">Message</span>
              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-white transition-colors focus:border-brand-gold focus:outline-none"
                placeholder="Tell us about your dream trip..."
              />
            </label>

            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-white py-4 font-sans font-bold uppercase tracking-widest text-black transition-colors hover:bg-brand-gold"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
