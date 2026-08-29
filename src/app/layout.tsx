import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const luxurySerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-luxury-serif",
  display: "swap",
});

const luxurySans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-luxury-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIVI Operations Cloud | Luxury AI Search Intelligence",
  description:
    "Our Sovereign AI Visibility Platform powers AI-native citation dominance for real-world enterprise brands across ChatGPT, Perplexity, Claude & Gemini.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${luxurySans.variable} ${luxurySerif.variable} ${monoFont.variable} font-sans antialiased selection:bg-white selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
