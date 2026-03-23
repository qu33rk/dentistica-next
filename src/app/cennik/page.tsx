"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Info } from "lucide-react";

const priceCategories = [
  {
    title: "Stomatologia zachowawcza",
    items: [
      { name: "Konsultacja stomatologiczna", price: "200 zł" },
      { name: "Wypełnienie kompozytowe (1 powierzchnia)", price: "250 - 350 zł" },
      { name: "Wypełnienie kompozytowe (2 powierzchnie)", price: "350 - 500 zł" },
      { name: "Leczenie kanałowe (1-kanałowy)", price: "500 - 700 zł" },
      { name: "Leczenie kanałowe (wielokanałowy)", price: "800 - 1200 zł" },
      { name: "Lakowanie bruzd", price: "100 - 150 zł" },
    ],
  },
  {
    title: "Implantologia",
    items: [
      { name: "Konsultacja implantologiczna", price: "200 zł" },
      { name: "Implant (z koroną protetyczną)", price: "4 500 - 6 500 zł" },
      { name: "All-on-4 (jedna szczęka)", price: "od 25 000 zł" },
      { name: "Augmentacja kości", price: "1 500 - 3 000 zł" },
      { name: "Sinus lift (otwarty)", price: "2 500 - 4 000 zł" },
    ],
  },
  {
    title: "Ortodoncja",
    items: [
      { name: "Konsultacja ortodontyczna", price: "200 zł" },
      { name: "Aparat stały (metalowy)", price: "3 000 - 4 500 zł" },
      { name: "Aparat stały (ceramiczny)", price: "4 000 - 6 000 zł" },
      { name: "Nakładki przezroczyste", price: "od 6 000 zł" },
      { name: "Retainer", price: "400 - 800 zł" },
    ],
  },
  {
    title: "Stomatologia estetyczna",
    items: [
      { name: "Wybielanie gabinetowe", price: "1 200 - 1 800 zł" },
      { name: "Wybielanie nakładkowe", price: "800 - 1 200 zł" },
      { name: "Licówka porcelanowa (1 ząb)", price: "2 500 - 4 000 zł" },
      { name: "Bonding kompozytowy (1 ząb)", price: "500 - 1 000 zł" },
    ],
  },
  {
    title: "Protetyka",
    items: [
      { name: "Korona pełnoceramiczna", price: "2 000 - 3 500 zł" },
      { name: "Korona porcelanowa na metalu", price: "1 200 - 1 800 zł" },
      { name: "Most (za punkt)", price: "1 500 - 3 000 zł" },
      { name: "Proteza szkieletowa", price: "2 500 - 4 000 zł" },
      { name: "Proteza akrylowa", price: "1 500 - 2 500 zł" },
    ],
  },
  {
    title: "Diagnostyka",
    items: [
      { name: "Pantomogram", price: "80 zł" },
      { name: "Tomografia CBCT", price: "200 - 350 zł" },
      { name: "RTG punktowe", price: "40 zł" },
      { name: "Skan wewnątrzustny", price: "150 zł" },
    ],
  },
];

export default function CennikPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Cennik</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Przejrzyste ceny naszych usług. Ostateczny koszt leczenia ustalany jest indywidualnie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Info banner */}
      <section className="bg-secondary border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Info className="h-4 w-4 shrink-0 text-primary" />
            <p>
              Podane ceny mają charakter orientacyjny. Dokładna wycena po konsultacji
              i badaniu diagnostycznym. Oferujemy możliwość płatności ratalnej.
            </p>
          </div>
        </div>
      </section>

      {/* Price tables */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {priceCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
                className="bg-card rounded-2xl border border-border overflow-hidden"
              >
                <div className="bg-primary/5 border-b border-border px-6 py-4">
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>
                <div className="divide-y divide-border">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between px-6 py-4 hover:bg-secondary/50 transition-colors"
                    >
                      <span className="text-sm text-foreground/80">{item.name}</span>
                      <span className="text-sm font-semibold text-primary whitespace-nowrap ml-4">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="mt-16 text-center bg-secondary rounded-2xl p-12 border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-foreground">
              Chcesz poznać dokładny koszt leczenia?
            </h3>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Umów się na bezpłatną konsultację, a nasz specjalista przygotuje
              dla Ciebie indywidualną wycenę.
            </p>
            <Link
              href="/kontakt"
              className="mt-6 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-base font-semibold transition-all"
            >
              <Phone className="h-5 w-5" />
              Umów konsultację
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
