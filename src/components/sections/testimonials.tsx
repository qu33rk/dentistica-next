"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Anna M.",
    treatment: "Implanty zębów",
    content:
      "Jestem pod wrażeniem profesjonalizmu i podejścia do pacjenta. Leczenie implantologiczne przebiegło bezproblemowo. Polecam z całego serca!",
    rating: 5,
  },
  {
    name: "Joanna D.",
    treatment: "Ortodoncja",
    content:
      "Wspaniały zespół lekarzy. Pani doktor Czołgosz fantastycznie przeprowadziła leczenie ortodontyczne. Efekty przerosały moje oczekiwania.",
    rating: 5,
  },
  {
    name: "Barbara T.",
    treatment: "Stomatologia zachowawcza",
    content:
      "Klinika na najwyższym poziomie. Nowoczesny sprzęt, miła atmosfera i co najważniejsze — bezbolesne zabiegi. Wracam tu już od lat.",
    rating: 5,
  },
];

export function TestimonialsSection() {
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
            Opinie
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
            Sprawdź, jak oceniają nas nasi Pacjenci
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Satysfakcja ponad 7 500 Pacjentów jest naszą największą nagrodą
            i motywacją do ciągłego doskonalenia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="relative bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              <Quote className="h-8 w-8 text-primary/15 mb-5" />
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-8">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary-foreground">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.treatment}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
