import type { Metadata } from "next";
import { Playfair_Display, Inter, Cinzel_Decorative } from "next/font/google"; // Changed fonts
import "./globals.css";

// Configure Playfair Display for headings
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

// Configure Inter for body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

// Configure Cinzel Decorative for brand
const cinzel = Cinzel_Decorative({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Skin Story Aesthetic Clinic | Best in Madurai",
  description: "Experience the art of aesthetics at Skin Story Aesthetic Clinic in Madurai. Expert treatments for skin, hair, and laser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} ${cinzel.variable} antialiased bg-[#FFFDF5] text-[#2D2926]`}
      >
        {children}
      </body>
    </html>
  );
}
