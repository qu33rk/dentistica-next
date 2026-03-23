"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Users,
  Building2,
  Gem,
  GraduationCap,
  UserCheck,
  Phone,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Bezbolesne leczenie",
    description:
      "Ważnym zagadnieniem, na które kładziemy wyjątkowy nacisk, jest wyeliminowanie bólu w trakcie leczenia stomatologicznego. Aby zapewnić spokój ducha i brak lęku przed zabiegami, wykorzystujemy nowoczesne formy znieczulenia, o których przekonało się wielu zadowolonych Pacjentów!",
  },
  {
    icon: Users,
    title: "Kompleksowe podejście",
    description:
      "Każdy z ekspertów kliniki Dentistica jest dobrze zaznajomiony z różnymi działami stomatologii. Skupienie na wąskich dziedzinach pozwala gruntownie zaplanować leczenie oraz wyeliminować przyczynę problemów obejmujących całe uzębienie, a nie tylko pojedyncze objawy.",
  },
  {
    icon: Building2,
    title: "Wszystkie badania w jednym miejscu",
    description:
      "W trosce o wygodę naszych Pacjentów, wyposażyliśmy klinikę w prywatne centrum diagnostyczne, a w nim sprzęt konieczny do oceny stanu jamy ustnej. Niezbędną diagnostykę wykonujemy na miejscu, oszczędzając Twój cenny czas.",
  },
  {
    icon: Gem,
    title: "Materiały najwyższej jakości",
    description:
      "Zaopatrujemy się u najbardziej uznanych producentów, chcąc zapewnić Twojemu uśmiechowi nieprzeciętną wytrzymałość, funkcjonalność i prezencję, którymi olśnisz swoich bliskich.",
  },
  {
    icon: GraduationCap,
    title: "Wykwalifikowana kadra",
    description:
      "Każdy z naszych lekarzy specjalizuje się w konkretnej dziedzinie, a ich głód wiedzy sprawia, że bez ustanku dążą do podnoszenia swych kwalifikacji. W połączeniu z pracą zespołową pozwala to na osiągnięcie przewidywanych rezultatów.",
  },
  {
    icon: UserCheck,
    title: "Indywidualne podejście",
    description:
      "Każdy z Pacjentów może liczyć na indywidualne traktowanie oraz przebieg leczenia ściśle dopasowany do jego oczekiwań i specyfiki problemów. Proponowane rozwiązania są w pełni adekwatne do kłopotów, z jakimi się boryka.",
  },
];

export default function DlaczegoMyPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Dlaczego my?</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Jesteśmy placówką, w której każdy dzień przynosi kolejne spełnione marzenia.
              Kierujemy się najwyższymi standardami i nieprzeciętnymi umiejętnościami.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nasze atuty
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Jakie korzyści płyną z wyboru naszego gabinetu?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center bg-card rounded-2xl p-12 border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Umów się na wizytę
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <span>Koszt konsultacji: <strong className="text-foreground">200 zł</strong></span>
              <span>Lekarz zweryfikuje stan Twojego uzębienia</span>
              <span>Poznasz plan i koszty leczenia</span>
            </div>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              W Klinice Dentistica cenimy sobie dobro Pacjentów, bez wytchnienia
              poszukując nowych rozwiązań mogących zagwarantować im bezkonkurencyjne leczenie.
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
                className="inline-flex items-center gap-2 border border-border text-foreground hover:bg-secondary rounded-full px-8 py-4 text-base font-medium transition-all"
              >
                Zadzwoń: +48 530 016 530
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team intro */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#0d4f4f] to-[#1a8a8a] flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-7xl font-bold mb-2">14</div>
                  <div className="text-white/70 text-lg">Lekarzy ekspertów</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Nasz zespół
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
                Zespół ekspertów w wąskich dziedzinach stomatologii
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Leczeniem w Dentistica zajmuje się zespół ekspertów oddający się wąskim
                dziedzinom stomatologii w tym: implantologii, ortodoncji, protetyce czy
                chirurgii stomatologicznej. Współpraca lekarzy umożliwia przeprowadzenie
                kompleksowego leczenia Pacjenta w jednym miejscu.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Dodatkowo zastosowanie cyfrowej diagnostyki 3D (tomograf komputerowy)
                oraz nowoczesnego mikroskopu sprawia, że możemy spełniać marzenia Pacjentów
                o pięknym i zdrowym uśmiechu, a całe leczenie staje się przewidywalne.
              </p>
              <Link
                href="/o-nas"
                className="mt-8 inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Poznaj naszych ekspertów
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
