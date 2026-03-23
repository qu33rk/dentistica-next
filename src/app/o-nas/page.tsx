"use client";

import { motion } from "framer-motion";
import { CheckCircle, Award, Users, Heart } from "lucide-react";

const team = [
  {
    name: "lek. dent. Marcin Gajkowski",
    role: "Specjalista protetyki stomatologicznej",
    bio: "Implanty, korony i mosty, stomatologia zachowawcza, estetyczna, bonding. Uśmiech odgrywa ogromną rolę w życiu każdego człowieka.",
  },
  {
    name: "lek. dent. Damian Czołgosz",
    role: "Implantologia",
    bio: "Absolwent Akademii Medycznej w Gdańsku. Specjalizuje się w implantoprotetyce oraz mikrochirurgii, wykonuje zabiegi z użyciem mikroskopu.",
  },
  {
    name: "lek. dent. Izabela Czołgosz",
    role: "Specjalista ortodoncji",
    bio: "Ukończyła 3-letni program specjalizacyjny z ortodoncji na Uniwersytecie Aarhus w Danii. Leczenie dzieci i dorosłych.",
  },
  {
    name: "lek. dent. Monika Tomaszewska",
    role: "Implantologia, chirurgia stomatologiczna",
    bio: "Absolwentka Uniwersytetu Medycznego w Poznaniu. Od początku edukacji zafascynowana chirurgią stomatologiczną.",
  },
  {
    name: "lek. dent. Izabela Oder-Dekowska",
    role: "Protezy, korony i mosty",
    bio: "23 lata doświadczenia w stomatologii. Staż w Papieskiej Klinice Gemelli w Rzymie. W zespole Dentistica od 2017 roku.",
  },
  {
    name: "lek. dent. Piotr Sobiechowski",
    role: "Stomatologia zachowawcza",
    bio: "Absolwent Uniwersytetu Medycznego w Łodzi. Pasjonuje się estetyczną odbudową zębów oraz leczeniem endodontycznym.",
  },
  {
    name: "lek. dent. Małgorzata Sowińska",
    role: "Ortodoncja",
    bio: "Absolwentka Uniwersytetu Medycznego w Poznaniu. Ukończyła kurs ortodontyczny na Uniwersytecie w Aarhus w Danii.",
  },
  {
    name: "lek. dent. Agnieszka Biniak",
    role: "Endodoncja, chirurgia, stomatologia estetyczna",
    bio: "Absolwentka Collegium Medicum UJ. Studia podyplomowe z medycyny estetycznej. Kompleksowe podejście do pacjentów.",
  },
  {
    name: "lek. dent. Daria Szewczyk",
    role: "Endodoncja",
    bio: "Absolwentka Uniwersytetu Medycznego w Łodzi. Pracuje w powiększeniu od ponad 7 lat. Podchodzi do Pacjenta holistycznie.",
  },
  {
    name: "lek. dent. Paulina Roszyk",
    role: "Stomatologia zachowawcza i estetyczna",
    bio: "Absolwentka Uniwersytetu Medycznego w Gdańsku. Chęć niesienia pomocy i kontakt z ludźmi to jej najsilniejsza inspiracja.",
  },
  {
    name: "lek. dent. Luiza Bruzdowicz",
    role: "Endodoncja, stomatologia zachowawcza",
    bio: "Absolwentka Uniwersytetu Medycznego w Łodzi. Szczególna uwaga na komfort Pacjenta i bezstresowy przebieg wizyty.",
  },
  {
    name: "lek. dent. Iwona Grzeszek",
    role: "Implanty, korony i mosty, endodoncja",
    bio: "Specjalista stomatologii ogólnej od 2006 roku. Każdy Pacjent jest wyjątkowy oraz stanowi osobną historię.",
  },
  {
    name: "lek. dent. Sebastian Bugajski",
    role: "Implanty, chirurgia, endodoncja",
    bio: "Absolwent Uniwersytetu Medycznego w Łodzi. Specjalizuje się w zabiegach chirurgicznych i leczeniu endodontycznym z mikroskopem.",
  },
  {
    name: "lek. dent. Paulina Osińska-Chybińska",
    role: "Protezy, korony i mosty, endodoncja",
    bio: "Stomatologia zachowawcza, bonding i protetyka. Kompleksowe podejście do leczenia.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Bezbolesne leczenie",
    description: "Wykorzystujemy nowoczesne formy znieczulenia, w tym komputerowe, aby wyeliminować ból i lęk przed zabiegami.",
  },
  {
    icon: Award,
    title: "Kompleksowe podejście",
    description: "Każdy z ekspertów specjalizuje się w wąskiej dziedzinie stomatologii, co pozwala gruntownie zaplanować leczenie.",
  },
  {
    icon: Users,
    title: "Wszystko w jednym miejscu",
    description: "Prywatne centrum diagnostyczne na miejscu — pełna diagnostyka bez konieczności wizyt w innych placówkach.",
  },
];

export default function ONasPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Poznaj naszych ekspertów</h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              Zespół ekspertów oddających się wąskim dziedzinom stomatologii — implantologii, ortodoncji, protetyce i chirurgii.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nasze wartości
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Co nas wyróżnia
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center bg-card rounded-2xl border border-border p-8"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#0d4f4f] to-[#1a8a8a] flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-7xl font-bold mb-2">2009</div>
                  <div className="text-white/70">Rok założenia</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Nasza historia
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
                Ponad 15 lat pasji do stomatologii
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Jesteśmy placówką, w której każdy dzień przynosi kolejne spełnione
              marzenia. W naszym działaniu kierujemy się najwyższymi standardami
              i nieprzeciętnymi umiejętnościami czuwających nad nimi ekspertów.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Do każdego Pacjenta podchodzimy całkowicie indywidualnie. Efektem
              takiego podejścia jest osiąganie trwałych wyników estetycznych
              i funkcjonalnych. Wspomagamy się najnowocześniejszymi technologiami,
              o czym przekonało się już ponad 7 500 Pacjentów.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Prywatne centrum diagnostyczne na miejscu",
                  "Tomograf komputerowy 3D (CBCT)",
                  "Nowoczesny mikroskop zabiegowy",
                  "Komputerowe znieczulenie",
                  "Cyfrowe projektowanie uśmiechu",
                  "Współpraca wielospecjalistycznego zespołu",
                ].map((milestone) => (
                  <li key={milestone} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    {milestone}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Nasz zespół
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Poznaj naszych specjalistów
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-[#0d4f4f] to-[#1a7a7a] flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
