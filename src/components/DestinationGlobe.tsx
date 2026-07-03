export default function DestinationGlobe() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-black">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-75"
        src="/media/globe-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(12,12,12,0.86)_72%)]" />
      <div className="section-shell relative z-10 flex min-h-screen items-center justify-center py-24 text-center">
        <div>
          <p className="eyebrow mb-6">Global access</p>
          <h2 className="font-serif text-5xl leading-tight text-white sm:text-7xl lg:text-8xl">
            Explore beautiful places
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/72 sm:text-base">
            From overwater penthouses to after-hours temples, every itinerary is built around privacy, timing, and
            access.
          </p>
        </div>
      </div>
    </section>
  );
}
