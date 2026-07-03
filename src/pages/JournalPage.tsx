import { blogData } from '../data/blogData';
import { motion } from 'framer-motion';

export default function JournalPage() {
  return (
    <section className="min-h-screen bg-[#0c0c0c] px-6 pb-20 pt-32 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-24 border-b border-white/10 py-10">
          <h1 className="mb-6 font-serif text-[clamp(4rem,10vw,8rem)] leading-none">The Journal.</h1>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-xl font-sans text-lg leading-relaxed text-white/60">
              Stories from the road, curations of the finest hotels, and expert advice on traversing the globe in
              style.
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-gold">READ TIME: VARIES</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-20">
          {blogData.map((post) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group grid cursor-pointer grid-cols-1 items-start gap-10 border-b border-white/5 pb-20 last:border-0 md:grid-cols-12"
            >
              <div className="overflow-hidden rounded-xl md:col-span-5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex h-full flex-col justify-between md:col-span-7">
                <div>
                  <div className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-white/40">
                    <span>{post.date}</span>
                    <span className="h-px w-8 bg-white/20" />
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mb-6 font-serif text-3xl leading-tight transition-colors duration-300 group-hover:text-brand-gold md:text-5xl">
                    {post.title}
                  </h2>
                  <p className="mb-8 font-sans text-lg leading-relaxed text-white/60">{post.content.substring(0, 200)}...</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all duration-300 group-hover:gap-4">
                  Read Article <span className="text-brand-gold">-&gt;</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
