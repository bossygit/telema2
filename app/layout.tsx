import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/SEO/StructuredData";
import { GSAPProvider } from "@/lib/gsap/provider";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Accompagnement et financement des jeunes entrepreneurs | Fondation TELEMA",
  description: "La Fondation TELEMA accompagne, forme et finance la nouvelle génération d'entrepreneurs au Congo pour bâtir une économie locale résiliente.",
  keywords: ["entrepreneuriat Congo", "financement jeunes Congo", "accompagnement entrepreneurial", "Fondation TELEMA", "incubateur Brazzaville", "formation qualifiante"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.className} bg-white text-gray-600 antialiased selection:bg-telema-green selection:text-white min-h-screen flex flex-col`}>
        <GSAPProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </GSAPProvider>
      </body>
    </html>
  );
}
