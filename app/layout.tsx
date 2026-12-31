import type { Metadata } from "next";
import { Playfair_Display, Jost, Cinzel_Decorative } from "next/font/google"; // Changed fonts
import Analytics from "./components/Analytics";
import JsonLd from "./components/JsonLd";
import PageLoader from "./components/PageLoader";
import { baseUrl, clinicSchema } from "./lib/seo";
import "./globals.css";

// Configure Playfair Display for headings
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

// Configure Jost for body text
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: 'swap',
});

// Configure Cinzel Decorative for brand
const cinzel = Cinzel_Decorative({
  preload: false,
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Skin Story Aesthetic Clinic, Madurai",
  description: "Skin, hair and laser clinic on 80 Feet Road, Anna Nagar, Madurai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body
        className={`${playfair.variable} ${jost.variable} ${cinzel.variable} antialiased bg-[#FFFDF5] text-[#2D2926]`}
      >
        <JsonLd data={clinicSchema} />
        <PageLoader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
