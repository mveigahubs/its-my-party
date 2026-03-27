import type { Metadata } from "next";
import {
  Bangers,
  Boogaloo,
  Fredoka,
  Nunito,
  Orbitron,
  Pacifico,
  Press_Start_2P,
  Quicksand,
  VT323,
} from "next/font/google";
import "./globals.css";

const boogaloo = Boogaloo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-boogaloo",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
});

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const partyIcon =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🎉</text></svg>`
  );

export const metadata: Metadata = {
  title: "It's My Party",
  description: "Retro 90s/2000s shareable party invitations.",
  icons: {
    icon: partyIcon,
    apple: partyIcon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${boogaloo.variable} ${quicksand.variable} ${fredoka.variable} ${bangers.variable} ${pressStart2P.variable} ${vt323.variable} ${pacifico.variable} ${nunito.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body
        className="min-h-full bg-[#050508] font-[family-name:var(--font-nunito)] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
