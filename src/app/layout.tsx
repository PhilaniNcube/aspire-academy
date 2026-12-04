import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Aspire to Be Beyond Ambitions Academy | Equipping mankind for an everlasting future",
  description:
    "Aspire to Be Beyond Ambitions Academy (ATBA) supports academic development, Second Chance Matric learners, career guidance, and community skills in Nkandla, Joe Slovo West.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      className={`${playfair.variable} ${jakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
