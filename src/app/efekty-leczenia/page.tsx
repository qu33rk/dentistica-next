"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";

const transformations = [
  {
    title: "Licówki porcelanowe",
    description:
      "Kompleksowa korekta kształtu i koloru zębów przednich za pomocą licówek porcelanowych. Efekt trwały, naturalny wygląd i pełna estetyka uśmiechu.",
    tag: "Stomatologia estetyczna",
    beforeGradient: "from-slate-400 to-slate-500",
    afterGradient: "from-amber-400 to-orange-400",
    beforeNote: "Przebarwione, nieregularne zęby",
    afterNote: "Idealne licówki porcelanowe",
  },
  {
    title: "All-on-4 — zęby w 1 dzień",
    description:
      "Pełna rehabilitacja uzębienia na implantach metodą All-on-4. Stałe zęby na 4 implantach w zaledwie jeden dzień. Odzyskaj pewność siebie i radość z jedzenia.",
    tag: "Implantologia",
    beforeGradient: "from-gray-400 to-gray-600",
    afterGradient: "from-emerald-500 to-teal-400",
    beforeNote: "Brak uzębienia lub protezy ruchome",
    afterNote: "Stałe zęby na implantach All-on-4",
  },
  {
    title: "Kompleksowe leczenie implantoprotetyczne",
    description:
      "Odbudowa utraconego uzębienia za pomocą implantów i koron protetycznych. Kompleksowe leczenie planowane cyfrowo z użyciem tomografu 3D.",
    tag: "Implantologia",
    beforeGradient: "from-stone-400 to-stone-600",
    afterGradient: "from-teal-500 to-cyan-400",
    beforeNote: "Braki zębowe, uszkodzone zęby",
    afterNote: "Pełne uzębienie na implantach",
  },
  {
    title: "Korekta zgryzu — ortodoncja",
    description:
      "Leczenie ortodontyczne z użyciem niewidocznych nakładek przezroczystych. Efekty widoczne już po kilku miesiącach, bez metalowych aparatów.",
    tag: "Ortodoncja",
    beforeGradient: "from-zinc-400 to-zinc-600",
    afterGradient: "from-violet-400 to-purple-400",
    beforeNote: "Krzywe, stłoczone zęby",
    afterNote: "Prosty, zadbany uśmiech",
  },
  {
    title: "Wybielanie zębów",
    description:
      "Profesjonalne wybielanie gabinetowe przywracające naturalną biel uśmiechu. Efekt widoczny już po jednej wizycie — zęby jaśniejsze nawet o kilka tonów.",
    tag: "Stomatologia estetyczna",
    beforeGradient: "from-yellow-700 to-amber-800",
    afterGradient: "from-blue-200 to-indigo-200",
    beforeNote: "Przebarwione, żółte zęby",
    afterNote: "Olśniewająco białe zęby",
  },
  {
    title: "Bonding kompozytowy",
    description:
      "Estetyczna odbudowa zębów przednich za pomocą kompozytu w kolorze naturalnych zębów. Szybki i efektowny zabieg bez szlifowania zębów.",
    tag: "Stomatologia estetyczna",
    beforeGradient: "from-neutral-400 to-neutral-600",
    afterGradient: "from-rose-400 to-pink-400",
    beforeNote: "Wyszczerbione, nierówne zęby",
    afterNote: "Idealnie odbudowane zęby",
  },
  {
    title: "Korony pełnoceramiczne",
    description:
      "Odbudowa uszkodzonych lub silnie przebarwionych zębów koronami pełnoceramicznymi, które wyglądają i zachowują się jak naturalne zęby.",
    tag: "Protetyka",
    beforeGradient: "from-gray-500 to-slate-600",
    afterGradient: "from-cyan-400 to-sky-400",
    beforeNote: "Uszkodzone, przebarwione zęby",
    afterNote: "Naturalne korony ceramiczne",
  },
  {
    title: "Mosty protetyczne",
    description:
      "Uzupełnienie braków zębowych mostami o naturalnym wyglądzie i doskonałym dopasowaniu. Trwałe rozwiązanie bez implantów.",
    tag: "Protetyka",
    beforeGradient: "from-slate-500 to-slate-700",
    afterGradient: "from-green-400 to-emerald-400",
    beforeNote: "Braki zębowe",
    afterNote: "Estetyczny most protetyczny",
  },
];

function SliderVisual({
  gradient,
  note,
  isAfter,
}: {
  gradient: string;
  note: string;
  isAfter?: boolean;
}) {
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-3 p-8`}
    >
      <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center text-3xl">
        {isAfter ? "😁" : "😔"}
      </div>
      <p className="text-white/80 text-sm text-center font-medium max-w-[200px] leading-snug">
        {note}
      </p>
    </div>
  );
}

export default function EfektyLeczeniaPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">
              Efekty leczenia
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Przesuń suwak, aby zobaczyć niezwykłe metamorfozy naszych Pacjentów.
              Każda historia to dowód, że piękny uśmiech jest w zasięgu ręki.
            </p>
            <p className="mt-3 text-sm text-white/40">
              ← Przeciągnij suwak, aby porównać efekty przed i po →
            </p>
          </motion.div>
        </div>
      </section>

      {/* Transformations list — one per row */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-20">
          {transformations.map((item, index) => (
            <motion.div
              key={item.title}
              initial={mounted ? { opacity: 0, y: 30 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              {/* Label */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {item.tag}
                </span>
                <span className="text-xs text-muted-foreground">#{index + 1}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Slider */}
                <BeforeAfterSlider
                  beforeLabel="Przed"
                  afterLabel="Po"
                  className="aspect-[4/3] shadow-xl"
                  initialPosition={50}
                  beforeContent={
                    <SliderVisual
                      gradient={item.beforeGradient}
                      note={item.beforeNote}
                      isAfter={false}
                    />
                  }
                  afterContent={
                    <SliderVisual
                      gradient={item.afterGradient}
                      note={item.afterNote}
                      isAfter={true}
                    />
                  }
                />

                {/* Description */}
                <div className="flex flex-col justify-center">
                  <h2 className="text-2xl font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/kontakt"
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-3 text-sm font-medium transition-all"
                    >
                      Umów konsultację
                    </Link>
                    <a
                      href="tel:+48530016530"
                      className="inline-flex items-center justify-center gap-2 border border-border text-foreground hover:bg-secondary rounded-full px-6 py-3 text-sm font-medium transition-all"
                    >
                      +48 530 016 530
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Wstydzisz się uśmiechać i chcesz to szybko zmienić?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Umów się na konsultację, a nasz zespół ekspertów opracuje indywidualny
              plan leczenia dopasowany do Twoich potrzeb.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-base font-semibold transition-all"
              >
                <Phone className="h-5 w-5" />
                Umów konsultację
              </Link>
              <a
                href="tel:+48530016530"
                className="inline-flex items-center gap-2 border border-border text-foreground hover:bg-card rounded-full px-8 py-4 text-base font-medium transition-all"
              >
                Zadzwoń: +48 530 016 530
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
