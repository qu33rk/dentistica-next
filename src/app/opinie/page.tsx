"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Phone, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Anna M.",
    rating: 5,
    text: "Jestem pod wrażeniem profesjonalizmu i podejścia do pacjenta. Leczenie implantologiczne przebiegło bezproblemowo. Polecam z całego serca!",
    source: "Google",
  },
  {
    name: "Joanna D.",
    rating: 5,
    text: "Wspaniały zespół lekarzy. Pani doktor Czołgosz fantastycznie przeprowadziła leczenie ortodontyczne. Efekty przerosły moje oczekiwania.",
    source: "Facebook",
  },
  {
    name: "Barbara T.",
    rating: 5,
    text: "Klinika na najwyższym poziomie. Nowoczesny sprzęt, miła atmosfera i co najważniejsze — bezbolesne zabiegi. Wracam tu już od lat.",
    source: "ZnanyLekarz",
  },
  {
    name: "Natalia Z.",
    rating: 5,
    text: "Bardzo dziękuję za nowe zęby! Procedura All-on-4 zmieniła moje życie. Mogę wreszcie swobodnie się uśmiechać.",
    source: "Google",
  },
  {
    name: "Anna L.",
    rating: 5,
    text: "Polecam Dentistica każdemu, kto szuka dobrego stomatologa w Toruniu. Profesjonalizm, empatia i piękne efekty leczenia.",
    source: "Facebook",
  },
  {
    name: "Agata G.",
    rating: 5,
    text: "Licówki wykonane w Dentistica wyglądają naturalnie i pięknie. Jestem zachwycona efektem! Cały zespół jest niezwykle pomocny.",
    source: "Google",
  },
  {
    name: "Klaudia L.",
    rating: 5,
    text: "Leczenie kanałowe pod mikroskopem — zero bólu, szybko i sprawnie. Doktor Szewczyk jest świetną specjalistką.",
    source: "ZnanyLekarz",
  },
  {
    name: "Paulina G.",
    rating: 5,
    text: "Moje dziecko chętnie chodzi do dentysty dzięki Dentistica! Wspaniałe podejście do najmłodszych pacjentów.",
    source: "Facebook",
  },
  {
    name: "Anka S.",
    rating: 5,
    text: "Od wielu lat korzystam z usług Dentistica. Zawsze mogę liczyć na rzetelną diagnozę i skuteczne leczenie.",
    source: "Google",
  },
];

export default function OpiniePage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Opinie</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Sprawdź, jak oceniają nas nasi Pacjenci. Ich satysfakcja jest naszą największą nagrodą.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rating summary */}
      <section className="py-12 bg-secondary border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-foreground">5.0</div>
              <div className="flex items-center gap-1 mt-2 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Średnia ocen</div>
            </div>
            <div className="flex gap-6">
              <a
                href="https://www.znanylekarz.pl/placowki/dentistica-2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary transition-colors text-sm"
              >
                ZnanyLekarz <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://g.page/dentistica-implanty-zebow"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary transition-colors text-sm"
              >
                Google Maps <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://fb.com/131213554374417"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary transition-colors text-sm"
              >
                Facebook <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.name + index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {review.name}
                    </div>
                    <div className="text-xs text-muted-foreground">Pacjent</div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {review.source}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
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
              Dołącz do grona zadowolonych Pacjentów
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Przekonaj się, dlaczego ponad 7 500 Pacjentów zaufało
              Centrum Stomatologicznemu Dentistica.
            </p>
            <Link
              href="/kontakt"
              className="mt-8 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-4 text-base font-semibold transition-all"
            >
              <Phone className="h-5 w-5" />
              Umów się na wizytę
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
