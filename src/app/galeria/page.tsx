"use client";

import { motion } from "framer-motion";

const galleryCategories = [
  {
    title: "Wnętrza kliniki",
    items: [
      { gradient: "from-[#0d4f4f] to-[#1a7a7a]", label: "Recepcja" },
      { gradient: "from-[#1a6b6b] to-[#2a9a9a]", label: "Gabinet zabiegowy 1" },
      { gradient: "from-[#0a3d3d] to-[#0d5f5f]", label: "Sala diagnostyczna" },
      { gradient: "from-[#15605f] to-[#1a8a8a]", label: "Poczekalnia" },
      { gradient: "from-[#0d4f4f] to-[#2aa0a0]", label: "Sterylizacja" },
      { gradient: "from-[#0a4545] to-[#1b7070]", label: "Gabinet konsultacyjny" },
    ],
  },
  {
    title: "Sprzęt i technologie",
    items: [
      { gradient: "from-teal-600 to-cyan-500", label: "Tomograf CBCT" },
      { gradient: "from-emerald-600 to-teal-500", label: "Skaner wewnątrzustny" },
      { gradient: "from-cyan-600 to-blue-500", label: "Mikroskop zabiegowy" },
      { gradient: "from-teal-700 to-emerald-500", label: "Komputerowe znieczulenie" },
    ],
  },
  {
    title: "Realizacje",
    items: [
      { gradient: "from-amber-400 to-orange-400", label: "Licówki porcelanowe — przed i po" },
      { gradient: "from-rose-400 to-pink-400", label: "Implantacja — przed i po" },
      { gradient: "from-violet-400 to-purple-400", label: "Wybielanie — przed i po" },
      { gradient: "from-emerald-400 to-green-400", label: "Korekta zgryzu — przed i po" },
      { gradient: "from-blue-400 to-indigo-400", label: "Most protetyczny — przed i po" },
      { gradient: "from-teal-400 to-cyan-400", label: "Bonding kompozytowy — przed i po" },
    ],
  },
];

export default function GaleriaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#0a3d3d] via-[#0d4f4f] to-[#1a6b6b]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Galeria</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Zobacz nasze wnętrza, sprzęt i efekty naszej pracy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery sections */}
      {galleryCategories.map((category, catIndex) => (
        <section
          key={category.title}
          className={`py-20 ${catIndex % 2 === 0 ? "bg-background" : "bg-secondary"}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="text-2xl sm:text-3xl font-bold text-foreground mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {category.title}
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-xl cursor-pointer"
                >
                  <div
                    className={`bg-gradient-to-br ${item.gradient} aspect-[4/3] transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-white font-medium">{item.label}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
