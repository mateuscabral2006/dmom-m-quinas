import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "DMOM Máquinas | Termoformadoras e Envasadoras Industriais",
  description:
    "Desde 1986, a DMOM Máquinas projeta e fabrica termoformadoras e envasadoras industriais de alta performance para as indústrias de Alimentos e Bebidas, Cosméticos, Farmacêutica e Química.",
  keywords: [
    "termoformadoras",
    "envasadoras industriais",
    "envasadora rotativa",
    "envasadora linear",
    "máquinas de envase",
    "DMOM Máquinas",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-steel-900 text-slate-100">
        {children}
      </body>
    </html>
  );
}
