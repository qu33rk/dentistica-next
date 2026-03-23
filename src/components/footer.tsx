import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const quickLinks = [
  { href: "/", label: "Start" },
  { href: "/o-nas", label: "O nas" },
  { href: "/uslugi", label: "Nasze usługi" },
  { href: "/dlaczego-my", label: "Dlaczego my?" },
  { href: "/efekty-leczenia", label: "Efekty leczenia" },
  { href: "/opinie", label: "Opinie" },
  { href: "/kontakt", label: "Kontakt" },
];

const services = [
  "Leczenie kanałowe",
  "Implanty zębów",
  "Korony i mosty",
  "Protezy zębów",
  "Chirurgia stomatologiczna",
  "Stomatologia estetyczna",
  "Ortodoncja",
  "Stomatologia zachowawcza",
];

export function Footer() {
  return (
    <footer className="bg-[#0a3d3d] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <span className="text-lg font-bold text-white">D</span>
              </div>
              <div>
                <span className="text-xl font-bold">Dentistica</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">
                  Centrum Stomatologiczne
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Centrum stomatologiczne w Toruniu, w którym kompleksowo
              rozpoznajemy i leczymy wszystkie problemy z uzębieniem.
              Działamy w oparciu o najnowsze technologie.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-base font-semibold mb-6">Szybkie linki</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-semibold mb-6">Usługi</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/uslugi"
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-white/50 shrink-0" />
                <span className="text-sm text-white/70">
                  ul. Polna 7b/11
                  <br />
                  87-100 Toruń
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-white/50 shrink-0" />
                <a
                  href="tel:+48530016530"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  +48 530 016 530
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-white/50 shrink-0" />
                <a
                  href="mailto:rejestracja@dentistica.com.pl"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  rejestracja@dentistica.com.pl
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-white/50 shrink-0" />
                <div className="text-sm text-white/70">
                  <p>Pon - Pt: 8:00 - 20:00</p>
                  <p>Sob: 8:00 - 14:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Dentistica Katarzyna Pańczyk Sp. z o.o. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex gap-6">
            <Link
              href="/polityka-prywatnosci"
              className="text-sm text-white/50 hover:text-white/70 transition-colors"
            >
              Dane osobowe
            </Link>
            <Link
              href="/regulamin"
              className="text-sm text-white/50 hover:text-white/70 transition-colors"
            >
              Regulamin organizacyjny
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
