import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AppHeader from '@/components/AppHeader';
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Architecture Analyzer",
  description: "Analisador de arquitetura de software",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" data-bs-theme="auto">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AppHeader />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
