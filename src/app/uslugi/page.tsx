"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  Sparkles,
  Smile,
  Stethoscope,
  Microscope,
  Scissors,
  Baby,
  Scan,
  Crown,
} from "lucide-react";

const services = [
  {
    icon: Microscope,
    title: "Leczenie kanałowe",
    description:
      "Leczenie endodontyczne z użyciem mikroskopu zabiegowego i najnowszych technologii. Ratujemy zęby, które wydają się nie do uratowania, zapewniając precyzyjne i skuteczne leczenie kanałowe.",
    features: ["Mikroskop zabiegowy", "Leczenie kanałowe", "Reendo", "Dewitalizacja"],
    gradient: "from-teal-500 to-cyan-400",
  },
  {
    icon: Stethoscope,
    title: "Implanty zębów",
    description:
      "Nowoczesne implanty przywracające pełną funkcjonalność i estetykę uśmiechu. Zęby stałe w jeden dzień dzięki metodzie All-on-4. Kompleksowe leczenie implantoprotetyczne w jednym miejscu.",
    features: ["Implanty jednodniowe", "All-on-4", "Augmentacja kości", "Sinus lift"],
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    icon: Crown,
    title: "Korony i mosty",
    description:
      "Uzupełnienie braków zębowych koronami i mostami najwyższej jakości. Stosujemy materiały od najbardziej uznanych producentów, zapewniając naturalny wygląd i trwałość.",
    features: ["Korony pełnoceramiczne", "Mosty porcelanowe", "Korony na implantach", "Wkłady koronowe"],
    gradient: "from-blue-400 to-indigo-400",
  },
  {
    icon: Scan,
    title: "Protezy zębów",
    description:
      "Nowoczesne rozwiązania protetyczne dostosowane do indywidualnych potrzeb. Protezy szkieletowe, akrylowe i elastyczne przywracające komfort i estetykę.",
    features: ["Protezy szkieletowe", "Protezy akrylowe", "Protezy elastyczne", "Protezy na implantach"],
    gradient: "from-cyan-400 to-sky-400",
  },
  {
    icon: Scissors,
    title: "Chirurgia stomatologiczna",
    description:
      "Zabiegi chirurgiczne przeprowadzane z najwyższą precyzją. Nasi chirurdzy specjalizują się w ekstrakcjach, resekcjach i zabiegach przyzębia.",
    features: ["Ekstrakcje", "Resekcja wierzchołka", "Chirurgia przyzębia", "Zęby mądrości"],
    gradient: "from-rose-400 to-pink-400",
  },
  {
    icon: Sparkles,
    title: "Stomatologia estetyczna",
    description:
      "Spełniamy marzenia o pięknym uśmiechu. Licówki porcelanowe, wybielanie, bonding kompozytowy i cyfrowe projektowanie uśmiechu z dbałością o każdy detal.",
    features: ["Licówki porcelanowe", "Wybielanie", "Bonding kompozytowy", "Cyfrowy projekt uśmiechu"],
    gradient: "from-amber-400 to-orange-400",
  },
  {
    icon: Smile,
    title: "Ortodoncja",
    description:
      "Kompleksowe leczenie ortodontyczne dla dzieci i dorosłych. Niewidoczne nakładki ortodontyczne, aparaty stałe i cyfrowe planowanie leczenia pod okiem specjalisty.",
    features: ["Nakładki przezroczyste", "Aparaty stałe", "Aparaty ceramiczne", "Retencja"],
    gradient: "from-violet-400 to-purple-400",
  },
  {
    icon: Baby,
    title: "Stomatologia zachowawcza",
    description:
      "Kompleksowa opieka nad zdrowiem jamy ustnej. Profilaktyka, leczenie próchnicy, wypełnienia estetyczne i przeglądy dla całej rodziny.",
    features: ["Wypełnienia estetyczne", "Leczenie próchnicy", "Profilaktyka", "Przeglądy"],
    gradient: "from-green-400 to-emerald-400",
  },
];

export default function UslugiPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Nasze usługi</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Kompleksowa opieka stomatologiczna na najwyższym poziomie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={mounted ? { opacity: 0, y: 20 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.4 }}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className={`h-3 bg-gradient-to-r ${service.gradient}`} />
                <div className="p-8">
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} text-white`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="inline-flex px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground mb-6">
              Nie wiesz, jakiej usługi potrzebujesz? Umów się na konsultację!
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-base font-semibold transition-all"
            >
              Umów konsultację
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
