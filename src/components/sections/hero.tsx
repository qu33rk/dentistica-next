"use client";

import Link from "next/link";
import { Phone, ChevronDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071f1f] via-[#0a3d3d] to-[#0d4f4f]" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      {/* Decorative glows */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-teal-400/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.02] blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Twój najlepszy dentysta
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300">
            w Toruniu
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 mx-auto max-w-2xl text-lg sm:text-xl text-white/60 leading-relaxed font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          Kompleksowo rozpoznajemy i leczymy wszystkie problemy z uzębieniem.
          Działamy w oparciu o najnowsze technologie, w tym cyfrowe
          projektowanie uśmiechu, zapewniając komfort i satysfakcjonujące rezultaty.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <Link
            href="/kontakt"
            className="group inline-flex items-center gap-2.5 bg-white text-[#0a3d3d] hover:bg-emerald-50 rounded-full px-9 py-4 text-base font-semibold transition-all shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-emerald-900/20 hover:-translate-y-0.5"
          >
            <Phone className="h-5 w-5" />
            Umów się na wizytę
          </Link>
          <Link
            href="/dlaczego-my"
            className="inline-flex items-center gap-2.5 border border-white/20 text-white/90 hover:text-white hover:bg-white/10 hover:border-white/30 rounded-full px-9 py-4 text-base font-medium transition-all"
          >
            <Sparkles className="h-4 w-4" />
            Dlaczego my?
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-24 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        >
          {[
            { value: "7 500+", label: "Zadowolonych Pacjentów" },
            { value: "14", label: "Lekarzy specjalistów" },
            { value: "8", label: "Specjalizacji" },
          ].map((stat, index) => (
            <div key={stat.label} className="relative text-center">
              {index > 0 && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-10 bg-white/10" />
              )}
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight whitespace-nowrap">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm text-white/40 font-light">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <ChevronDown className="h-5 w-5 text-white/30" />
      </motion.div>
    </section>
  );
}
