import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

type GenericPageProps = {
  title: string;
  subtitle: string;
  image: string;
  sectionTitle?: string;
  paragraphs?: string[];
  detailsHeading?: string;
  details?: string[];
  ctaText?: string;
};

const defaultParagraphs = [
  "At PalmView, we believe that travel is not just about the destination, but the journey itself. Our curated experiences are designed to immerse you in the culture, beauty, and luxury of the world's most sought-after locations.",
  'Whether you are seeking a secluded island retreat, a cultural city expedition, or an adventurous wildlife safari, our team of experts is dedicated to crafting bespoke itineraries that exceed your expectations.',
];

const defaultDetails = ['Curated Itineraries', 'VIP Concierge Service', 'Exclusive Access', '24/7 Support'];

export default function GenericPage({
  title,
  subtitle,
  image,
  sectionTitle = 'Experience the Extraordinary',
  paragraphs = defaultParagraphs,
  detailsHeading = 'Page Highlights',
  details = defaultDetails,
  ctaText,
}: GenericPageProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0c0c0c] px-6 pt-32 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-16 h-[60vh] overflow-hidden rounded-[40px]">
          <img
            src={image || 'https://images.unsplash.com/photo-1570215777329-31846baaa7df?q=80&w=2787&auto=format&fit=crop'}
            alt={title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="text-center">
              <h1 className="mb-4 font-serif text-6xl text-white drop-shadow-2xl md:text-8xl">{title}</h1>
              <p className="font-sans text-xl uppercase tracking-widest opacity-90">{subtitle}</p>
            </div>
          </div>
        </div>

        <div className="mb-32 grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-4xl">{sectionTitle}</h2>
            {paragraphs.map((paragraph, index) => (
              <p
                className={`font-sans text-lg leading-relaxed opacity-70 ${index < paragraphs.length - 1 ? 'mb-6' : ''}`}
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
            {ctaText && (
              <Link
                to="/contact"
                className="mt-8 inline-flex rounded-full bg-white px-7 py-4 font-sans text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-brand-gold"
              >
                {ctaText}
              </Link>
            )}
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
            <h3 className="mb-6 font-sans text-xl font-bold uppercase tracking-wider">{detailsHeading}</h3>
            <ul className="space-y-4 font-sans opacity-80">
              {details.map((item) => (
                <li className="flex items-center gap-4" key={item}>
                  <span className="h-2 w-2 rounded-full bg-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
