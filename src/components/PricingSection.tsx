const cards = [
  {
    title: 'The Ocean Villas',
    price: 'From $1,200 / Night',
    description: 'Overwater sanctuaries with private infinity pools and direct lagoon access.',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=3432&auto=format&fit=crop',
    dark: false,
  },
  {
    title: 'The Beach Residence',
    price: 'From $2,500 / Night',
    description: 'Sprawling beachfront estates surrounded by lush tropical gardens.',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2670&auto=format&fit=crop',
    dark: true,
  },
  {
    title: 'The Royal Estate',
    price: 'Inquire for Pricing',
    description: 'The crown jewel of the island. 5 bedrooms, private chef, and yacht access.',
    image: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=2670&auto=format&fit=crop',
    dark: false,
    accent: true,
  },
];

export default function PricingSection() {
  return (
    <section className="relative z-10 w-full bg-[#0c0c0c] px-4 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-center font-serif text-5xl text-white md:text-7xl">Exclusive Stays</h2>
        <p className="mx-auto mb-20 max-w-2xl text-center font-sans text-lg text-white/60">
          Discover our collection of award-winning private residences, designed for the ultimate escape.
        </p>

        <div className="grid min-h-[80vh] grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`group relative cursor-pointer overflow-hidden rounded-[40px] shadow-2xl transition-all duration-700 hover:scale-[1.02] ${
                card.dark ? 'bg-[#1a1a1a]' : 'bg-white'
              } ${card.accent ? 'border border-brand-gold/30' : ''}`}
            >
              <div className="h-[60%] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </div>

              <div className={`flex h-[40%] flex-col justify-between p-8 ${card.dark ? 'text-white' : 'text-black'}`}>
                <div>
                  <h3 className="mb-3 font-serif text-3xl">{card.title}</h3>
                  <p className={`mb-4 font-sans text-sm tracking-wide opacity-80 ${card.accent ? 'text-brand-gold' : ''}`}>
                    {card.price}
                  </p>
                  <p className="font-sans text-sm leading-relaxed opacity-60">{card.description}</p>
                </div>
                <div className="mt-4 flex justify-end">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                      card.dark
                        ? 'border-white/20 group-hover:bg-white group-hover:text-black'
                        : 'border-black/10 group-hover:bg-black group-hover:text-white'
                    }`}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
