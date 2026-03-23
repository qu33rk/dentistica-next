"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

export function CTABannerSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#071f1f] via-[#0a3d3d] to-[#0d4f4f]" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />

      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-teal-400/8 rounded-full blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
            Centrum Stomatologiczne
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300">
              Dentistica
            </span>
          </h2>
          <p className="mt-6 text-lg text-white/50 max-w-lg mx-auto font-light leading-relaxed">
            Jesteśmy placówką, w której każdy dzień przynosi kolejne spełnione
            marzenia. Kompleksowość, troska i dążenie do najlepszych efektów
            są naszą siłą napędową.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2.5 bg-white text-[#0a3d3d] hover:bg-emerald-50 rounded-full px-9 py-4 text-base font-semibold transition-all shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              Umów się na wizytę
            </Link>
            <Link
              href="/o-nas"
              className="inline-flex items-center gap-2.5 border border-white/20 text-white/90 hover:text-white hover:bg-white/10 hover:border-white/30 rounded-full px-9 py-4 text-base font-medium transition-all"
            >
              Dowiedz się więcej
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
