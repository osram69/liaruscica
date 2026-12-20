import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { photos } from "@/content/photos";
import "./globals.css";

const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const display = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://liaruscica.it";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lia Ruscica – Danza spagnola: classico spagnolo e flamenco",
  description:
    "Lia Ruscica, insegnante e coreografa di classico spagnolo e flamenco. Insegna alla Peparini Academy. Stage, coreografie, giurie e collaborazioni.",
  openGraph: {
    title: "Lia Ruscica – Danza spagnola: classico spagnolo e flamenco",
    description: "Insegnante e coreografa di classico spagnolo e flamenco. Insegna alla Peparini Academy.",
    locale: "it_IT",
    type: "website",
    images: photos.hero ? [{ url: photos.hero.src, width: photos.hero.width, height: photos.hero.height, alt: photos.hero.alt }] : [],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
