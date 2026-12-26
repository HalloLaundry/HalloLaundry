import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jakarta",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "HALLO LAUNDRY | Batam",
  description:
    "HALLO LAUNDRY BATAM • Bersih, Wangi, Rapi. Botania 1, Perumahan Bukit Raya Blok C7 No. 15, Batam.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <svg className="pointer-events-none fixed h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs>
            <filter id="liquidEdge" x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.018"
                numOctaves={2}
                seed={7}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={10}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <div className="liquid-backdrop" aria-hidden="true">
          <div className="liquid-blob blob-a" />
          <div className="liquid-blob blob-b" />
          <div className="liquid-blob blob-c" />
        </div>

        {children}
      </body>
    </html>
  );
}
