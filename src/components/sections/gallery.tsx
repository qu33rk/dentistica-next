"use client";

import { motion } from "framer-motion";

const galleryItems = [
  { gradient: "from-[#0d4f4f] to-[#1a7a7a]", label: "Recepcja" },
  { gradient: "from-[#1a6b6b] to-[#2a9a9a]", label: "Gabinet zabiegowy" },
  { gradient: "from-[#0a3d3d] to-[#0d5f5f]", label: "Sala diagnostyczna" },
  { gradient: "from-[#15605f] to-[#1a8a8a]", label: "Poczekalnia" },
  { gradient: "from-[#0d4f4f] to-[#2aa0a0]", label: "Sterylizacja" },
  { gradient: "from-[#0a4545] to-[#1b7070]", label: "Gabinet konsultacyjny" },
];

export function GallerySection() {
  return (
    <section className="py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Galeria
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
            Poznaj naszą klinikę
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Nowoczesne wnętrza zaprojektowane z myślą o Twoim komforcie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div
                className={`bg-gradient-to-br ${item.gradient} ${
                  index === 0 ? "aspect-square" : "aspect-[4/3]"
                } transition-transform duration-700 group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-medium text-base">
                    {item.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
