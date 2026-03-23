"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Start" },
  { href: "/o-nas", label: "O nas" },
  { href: "/uslugi", label: "Nasze usługi" },
  { href: "/dlaczego-my", label: "Dlaczego my?" },
  { href: "/efekty-leczenia", label: "Efekty leczenia" },
  { href: "/opinie", label: "Opinie" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <span className="text-lg font-bold text-primary-foreground">D</span>
            </div>
            <div>
              <span
                className={cn(
                  "text-xl font-bold tracking-tight transition-colors",
                  scrolled ? "text-primary" : "text-white"
                )}
              >
                Dentistica
              </span>
              <span
                className={cn(
                  "block text-[10px] uppercase tracking-[0.2em] transition-colors",
                  scrolled ? "text-muted-foreground" : "text-white/70"
                )}
              >
                Centrum Stomatologiczne
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  scrolled
                    ? "text-foreground/80 hover:text-primary hover:bg-secondary"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/kontakt"
              className="hidden sm:inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-2.5 text-sm font-medium transition-colors"
            >
              <Phone className="h-4 w-4" />
              Umów się na wizytę
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className={cn(
                  "lg:hidden inline-flex items-center justify-center size-10 rounded-lg transition-colors",
                  scrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white hover:bg-white/10"
                )}
              >
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-6">
                <SheetTitle className="sr-only">Menu nawigacji</SheetTitle>
                <div className="flex flex-col gap-2 mt-8">
                  <Link href="/" className="flex items-center gap-3 mb-6" onClick={() => setOpen(false)}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                      <span className="text-lg font-bold text-primary-foreground">D</span>
                    </div>
                    <span className="text-xl font-bold text-primary">Dentistica</span>
                  </Link>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-primary hover:bg-secondary rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/kontakt"
                    onClick={() => setOpen(false)}
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-3 text-sm font-medium transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Umów się na wizytę
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
