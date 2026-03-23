"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, ScanFace } from "lucide-react";

export function StorySection() {
  return (
    <section className="py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <Zap className="h-4 w-4" />
              Metamorfozy Pacjentów
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Kompleksowe leczenie,
              <br />
              <span className="text-primary">spektakularne efekty</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              W Dentistica przeprowadzamy kompleksowe leczenie implantoprotetyczne,
              które pozwala odzyskać pełną funkcjonalność i estetykę uśmiechu.
              Dzięki metodzie All-on-4 możliwe jest uzyskanie stałych zębów
              na implantach w zaledwie jeden dzień.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Wstydzisz się uśmiechać i chcesz to szybko zmienić? Nasz zespół
              implantologiczny opracuje indywidualny plan leczenia, który
              pozwoli Ci odzyskać pewność siebie i radość z pięknego uśmiechu.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 bg-card rounded-2xl px-5 py-4 border border-border shadow-sm">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <ScanFace className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">All-on-4</div>
                  <div className="text-xs text-muted-foreground">Proteza na implantach</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-card rounded-2xl px-5 py-4 border border-border shadow-sm">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">3D</div>
                  <div className="text-xs text-muted-foreground">Cyfrowa diagnostyka</div>
                </div>
              </div>
            </div>

            <Link
              href="/efekty-leczenia"
              className="mt-8 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7 py-3 text-sm font-medium transition-all"
            >
              Zobacz efekty leczenia
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#0a3d3d] via-[#0d5f5f] to-[#1a8a8a] flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.04]" />
              <div className="relative text-center text-white p-10">
                <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                  <Zap className="h-9 w-9 text-emerald-300" />
                </div>
                <h3 className="text-3xl font-bold mb-3">Piękny uśmiech</h3>
                <p className="text-white/50 text-sm max-w-[220px] mx-auto leading-relaxed">
                  Kompleksowe leczenie implantoprotetyczne w jednym miejscu
                </p>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
