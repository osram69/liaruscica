import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Rufina } from "next/font/google";
import { isIndexable, siteUrl } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const display = Rufina({ variable: "--font-rufina", subsets: ["latin"], weight: ["400", "700"] });

const title = "Lia Ruscica, coreografa e insegnante di danza spagnola";
const description =
  "Stage, coreografie e giurie di classico spagnolo e flamenco. Coreografa di “W Zorro il musical”, insegna alla Peparini Academy.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: "%s | Lia Ruscica" },
  description,
  openGraph: {
    title,
    description,
    siteName: "Lia Ruscica",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/photos/social.jpg", width: 1200, height: 630, alt: "Lia Ruscica in scena, in bianco e nero" }],
  },
  twitter: { card: "summary_large_image" },
  robots: isIndexable() ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-light focus:px-4 focus:py-2 focus:text-stage"
        >
          Vai al contenuto
        </a>
        {children}
      </body>
    </html>
  );
}
