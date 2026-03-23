"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

export function ContactMapSection() {
  return (
    <section className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Kontakt
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
            Skontaktuj się z nami
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Jesteśmy tu, aby pomóc. Skontaktuj się z nami i umów wizytę.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-500">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Telefon</h3>
                <a
                  href="tel:+48530016530"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +48 530 016 530
                </a>
              </div>
              <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-500">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Email</h3>
                <a
                  href="mailto:rejestracja@dentistica.com.pl"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  rejestracja@dentistica.com.pl
                </a>
              </div>
              <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-500">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Adres</h3>
                <p className="text-muted-foreground text-sm">
                  ul. Polna 7b/11
                  <br />
                  87-100 Toruń
                </p>
              </div>
              <div className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-500">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">
                  Godziny otwarcia
                </h3>
                <p className="text-muted-foreground text-sm">
                  Pon - Pt: 8:00 - 20:00
                  <br />
                  Sob: 8:00 - 14:00
                </p>
              </div>
            </div>

            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              Formularz kontaktowy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden border border-border shadow-sm min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2400.0!2d18.6062!3d53.0138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470335a4a6a6a60d%3A0x3b743c25cf80607a!2sDentistica!5e0!3m2!1spl!2spl!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja Dentistica"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
