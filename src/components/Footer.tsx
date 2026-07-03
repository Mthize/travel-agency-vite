import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-black px-6 pb-10 pt-32 text-white md:px-12">
      <div className="mx-auto max-w-[1920px]">
        <div className="mb-40 grid grid-cols-2 gap-12 md:grid-cols-4">
          <div>
            <h4 className="mb-8 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Services</h4>
            <ul className="space-y-4 font-sans text-sm text-white/80">
              <li><Link to="/private-jets" className="transition-colors hover:text-white">Private Jets</Link></li>
              <li><Link to="/villas" className="transition-colors hover:text-white">Villa Stays</Link></li>
              <li><Link to="/experiences" className="transition-colors hover:text-white">Experiences</Link></li>
              <li><Link to="/concierge" className="transition-colors hover:text-white">Concierge</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-8 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Get in Touch</h4>
            <ul className="space-y-4 font-sans text-sm text-white/80">
              <li>Contact</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-8 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Connect</h4>
            <ul className="space-y-4 font-sans text-sm text-white/80">
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>Twitter</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-8 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Pay Safely</h4>
            <div className="flex gap-2">
              {['VISA', 'MC', 'AMEX', 'PAYPAL'].map((badge) => (
                <div className="rounded-sm bg-white px-2 py-1 text-[10px] font-bold text-black" key={badge}>{badge}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full overflow-hidden border-t border-white/10 pt-10">
          <h1 className="select-none text-center font-serif text-[clamp(4rem,18vw,20rem)] leading-none tracking-normal text-white opacity-90">
            PalmView
          </h1>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between font-sans text-[10px] uppercase tracking-widest text-white/40 md:flex-row">
          <p>© 2026 PalmView</p>
          <div className="mt-4 flex gap-8 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
