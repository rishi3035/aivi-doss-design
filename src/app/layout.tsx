import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIVI Operations Cloud | Search Intelligence Evolved",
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
      <body className={`${inter.variable} font-sans antialiased bg-[#050608] text-white selection:bg-[#2563eb] selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
