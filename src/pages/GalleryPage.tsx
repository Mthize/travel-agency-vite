import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryData } from '../data/galleryData';

export default function GalleryPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section className="min-h-screen bg-[#0c0c0c] px-4 pb-20 pt-32 text-white md:px-12">
      <div className="mx-auto max-w-[1920px]">
        <div className="mb-20 text-center">
          <h1 className="font-serif text-[12vw] leading-none opacity-90 md:text-[8vw]">Moments.</h1>
          <p className="mt-4 font-sans text-sm uppercase tracking-widest opacity-60 md:text-base">
            Capturing the art of travel
          </p>
        </div>

        <div className="columns-1 gap-8 space-y-8 md:columns-2 lg:columns-3">
          {galleryData.map((item) => (
            <motion.div
              layoutId={`container-${item.id}`}
              key={item.id}
              className="group relative cursor-pointer break-inside-avoid overflow-hidden rounded-2xl"
              onDoubleClick={() => setSelectedId(item.id)}
            >
              <motion.img
                layoutId={`image-${item.id}`}
                src={item.src}
                alt={item.alt}
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-white">Double Click to Expand</p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl md:p-10"
              onClick={() => setSelectedId(null)}
            >
              {galleryData.map((item) => {
                if (item.id !== selectedId) return null;

                return (
                  <motion.div
                    layoutId={`container-${item.id}`}
                    key={item.id}
                    className="relative flex max-h-full w-full max-w-7xl flex-col items-center justify-center"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <motion.img
                      layoutId={`image-${item.id}`}
                      src={item.src}
                      alt={item.alt}
                      className="max-h-[85vh] w-full rounded-lg object-contain shadow-2xl"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-6 text-center"
                    >
                      <h3 className="mb-2 font-serif text-2xl text-white md:text-4xl">{item.caption}</h3>
                      <p className="font-sans text-sm uppercase tracking-widest text-white/50">{item.category}</p>
                    </motion.div>

                    <button
                      onClick={() => setSelectedId(null)}
                      className="absolute -top-12 right-0 text-white/50 transition-colors hover:text-white"
                      type="button"
                    >
                      CLOSE [X]
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
