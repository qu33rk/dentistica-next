"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Stethoscope,
  Smile,
  Microscope,
  Crown,
  Scissors,
} from "lucide-react";

const services = [
  {
    icon: Microscope,
    title: "Leczenie kanałowe",
    description:
      "Leczenie endodontyczne z użyciem mikroskopu i najnowszych technologii. Ratujemy zęby, które wydają się nie do uratowania.",
    image: "from-teal-500 to-cyan-400",
    href: "/uslugi",
  },
  {
    icon: Stethoscope,
    title: "Implanty zębów",
    description:
      "Nowoczesne implanty przywracające pełną funkcjonalność i estetykę uśmiechu. Zęby stałe w jeden dzień — to możliwe!",
    image: "from-emerald-500 to-teal-400",
    href: "/uslugi",
  },
  {
    icon: Crown,
    title: "Korony i mosty",
    description:
      "Uzupełnienie braków zębowych koronami i mostami najwyższej jakości, wyglądającymi naturalnie.",
    image: "from-blue-400 to-indigo-400",
    href: "/uslugi",
  },
  {
    icon: Smile,
    title: "Ortodoncja",
    description:
      "Kompleksowe leczenie ortodontyczne. Niewidoczne nakładki, aparaty stałe i cyfrowe projektowanie uśmiechu.",
    image: "from-violet-400 to-purple-400",
    href: "/uslugi",
  },
  {
    icon: Sparkles,
    title: "Stomatologia estetyczna",
    description:
      "Licówki porcelanowe, wybielanie, bonding kompozytowy. Spełniamy marzenia o pięknym uśmiechu.",
    image: "from-amber-400 to-orange-400",
    href: "/uslugi",
  },
  {
    icon: Scissors,
    title: "Chirurgia stomatologiczna",
    description:
      "Zabiegi chirurgiczne przeprowadzane z najwyższą precyzją. Ekstrakcje, resekcje i zabiegi przyzębia.",
    image: "from-rose-400 to-pink-400",
    href: "/uslugi",
  },
];

export function ServicesSection() {
  return (
    <section className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            W czym możemy Ci pomóc?
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
            Nasze specjalizacje
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Zespół ekspertów w wąskich dziedzinach stomatologii —
            kompleksowe leczenie w jednym miejscu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link href={service.href} className="group block h-full">
                <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 h-full">
                  {/* Gradient header */}
                  <div
                    className={`h-44 bg-gradient-to-br ${service.image} flex items-center justify-center relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                    <service.icon className="h-14 w-14 text-white/90 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Dowiedz się więcej
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
