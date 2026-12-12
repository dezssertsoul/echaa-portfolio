import type { Metadata } from "next";
// Mengimpor dua font modern dari Google Fonts secara otomatis (tanpa perlu download manual)
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Font utama yang halus dan modern untuk nama, judul, dan paragraf deskripsi
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

// Font monospace modern khusus untuk aksen terminal, tanggal, dan lencana skill
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Reza 'Echaa' Rahmawati | SOC Analyst Portfolio",
  description: "Portfolio of Reza Rahmawati — Aspiring SOC Analyst, Information Systems & AI Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable}`}>
      {/* font-sans akan otomatis memakai Plus Jakarta Sans berkat pengaturan di globals.css */}
      <body className="font-sans antialiased bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}