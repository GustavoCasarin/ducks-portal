import AcessoApresentacao from "@/components/AcessoApresentacao";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ducks BJJ | A Jornada do Guerreiro",
  description:
    "Portal do aluno Ducks Jiu-Jitsu: acompanhe a evolução técnica e comportamental da jornada do guerreiro.",
  applicationName: "Ducks BJJ Portal",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased"><AcessoApresentacao>{children}</AcessoApresentacao></body>
    </html>
  );
}
