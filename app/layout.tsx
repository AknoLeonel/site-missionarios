import type { Metadata } from "next";
import { Barlow_Condensed, Montserrat, Archivo } from "next/font/google";
import "./globals.css";

// Títulos e chamadas de impacto
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
});

// Textos e informações institucionais
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

// Frases emocionais (itálico largo, no lugar da Acumin Pro Wide Italic)
const archivo = Archivo({
  subsets: ["latin"],
  style: ["italic"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "AMDFE Missionários",
  description: "O propósito nos move. Esporte, cultura e ação social no Distrito Federal e Entorno.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="scroll-smooth">
      <body className={`${barlow.variable} ${montserrat.variable} ${archivo.variable} font-sans bg-offwhite text-preto antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
