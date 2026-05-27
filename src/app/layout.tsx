import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi Portafolio | Desarrollador Full Stack",
  description:
    "Portafolio personal de desarrollador web full stack. Proyectos, habilidades y experiencia.",
  keywords: ["portafolio", "desarrollador", "full stack", "react", "nextjs"],
  authors: [{ name: "Tu Nombre" }],
  openGraph: {
    title: "Mi Portafolio | Desarrollador Full Stack",
    description: "Portafolio personal de desarrollador web full stack.",
    type: "website",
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
