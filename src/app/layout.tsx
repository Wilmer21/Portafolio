import type { Metadata } from "next";
import "./globals.css";

const title = "Wilmer Olarte | Ingeniero de Software Full Stack";
const description =
  "Portafolio de Wilmer Olarte, Ingeniero de Software Full Stack en Bogotá: React, Next.js, Node.js, .NET, microservicios y desarrollo seguro.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Wilmer Olarte",
    "portafolio",
    "ingeniero de software",
    "full stack",
    "react",
    "nextjs",
    "node.js",
    ".net",
    "microservicios",
    "Bogotá",
  ],
  authors: [{ name: "Wilmer Estick Olarte Melo" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
