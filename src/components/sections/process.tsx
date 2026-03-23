"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  Search,
  ClipboardList,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    title: "Rejestracja",
    description: "Umów wizytę telefonicznie lub online w dogodnym terminie.",
  },
  {
    icon: Search,
    title: "Diagnostyka",
    description: "Pełne badanie z wykorzystaniem nowoczesnego sprzętu.",
  },
  {
    icon: ClipboardList,
    title: "Plan leczenia",
    description: "Indywidualny plan dopasowany do Twoich potrzeb i budżetu.",
  },
  {
    icon: HeartPulse,
    title: "Leczenie",
    description: "Bezbolesne zabiegi z użyciem najnowszych technologii.",
  },
  {
    icon: ShieldCheck,
    title: "Kontrola",
    description: "Regularne wizyty kontrolne dla utrzymania zdrowia jamy ustnej.",
  },
];

export function ProcessSection() {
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
            Jak to działa
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
            Proces leczenia krok po kroku
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Proste i przejrzyste podejście do leczenia stomatologicznego.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6 mx-auto z-10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <step.icon className="h-6 w-6" />
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
