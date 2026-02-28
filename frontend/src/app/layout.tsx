import type { Metadata } from "next";
import AppHeader from '@/components/AppHeader';
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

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
      <body>
        <AppHeader />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
