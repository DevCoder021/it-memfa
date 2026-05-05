import SessionProvider from "@/providers/SessionProvider";
import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

// Import optimisé des polices via Next.js (pas de requête externe, chargé localement)
const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IT-MEMFA | Super Admin Dashboard",
  description: "Panneau d'administration Super Admin pour IT-MEMFA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${dmSans.variable} ${syne.variable} bg-[#09090b] text-[rgba(255,255,255,0.88)] antialiased`}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}