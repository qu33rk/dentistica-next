"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Users, HeartHandshake } from "lucide-react";

const features = [
  "Bezbolesne leczenie — komputerowe znieczulenie",
  "Kompleksowe podejście do Pacjenta",
  "Wszystkie badania w jednym miejscu",
  "Materiały najwyższej jakości",
  "Wykwalifikowana kadra ekspertów",
  "Indywidualne podejście do każdego Pacjenta",
];

export function AboutSection() {
  return (
    <section className="py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0a3d3d] via-[#0d5f5f] to-[#1a8a8a]" />
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.04]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-7xl font-bold mb-3 tracking-tight">7 500+</div>
                  <div className="text-base text-white/50 font-light">Zadowolonych Pacjentów</div>
                </div>
              </div>
            </div>
            {/* Floating cards */}
            <div className="absolute -bottom-5 -right-5 bg-card rounded-2xl p-5 shadow-2xl border border-border">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">14</div>
                  <div className="text-xs text-muted-foreground">Lekarzy ekspertów</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-28 h-28 bg-emerald-500/10 rounded-full blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <HeartHandshake className="h-4 w-4" />
              Dlaczego Dentistica?
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Kompleksowość, troska
              <br />
              i <span className="text-primary">najlepsze efekty</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Centrum stomatologiczne Dentistica to miejsce, w którym kompleksowo
              rozpoznajemy i leczymy wszystkie problemy z uzębieniem. Działamy w oparciu
              o najnowsze i sprawdzone technologie, w tym cyfrowe projektowanie
              uśmiechu i niewidoczne nakładki ortodontyczne.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              W naszym centrum stomatologii w Toruniu z niebywąłą dokładnością
              podchodzimy do każdego rodzaju leczenia. Maksymalny komfort zapewnia
              doświadczony zespół ekspertów oraz technologie, w tym komputerowe
              znieczulenie.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-foreground/80"
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/dlaczego-my"
              className="mt-10 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Dowiedz się więcej
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
