import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Dentysta | Stomatolog Toruń - Klinika Dentistica",
  description:
    "Dentistica - Klinika dentystyczna w Toruniu. Implanty zębów, ortodoncja, stomatologia estetyczna, leczenie kanałowe. Zadzwoń i umów się na wizytę!",
  keywords: [
    "dentysta Toruń",
    "stomatolog Toruń",
    "implanty zębów",
    "ortodoncja",
    "stomatologia estetyczna",
    "leczenie kanałowe",
    "korony i mosty",
    "Dentistica",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
