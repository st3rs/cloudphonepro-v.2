import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CloudPhonePro — Compare & Find the Best Cloud Phone",
  description:
    "Stop guessing. Compare cloud phone providers, read expert reviews, and find the best cloud phone for gaming, automation, multi-account management, and more.",
  keywords: [
    "cloud phone",
    "virtual android",
    "cloud phone comparison",
    "best cloud phone",
    "LDCloud",
    "Redfinger",
    "VMOS Cloud",
    "UgPhone",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
