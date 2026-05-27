export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 py-8 px-6 text-center">
      <p className="text-slate-500 text-sm font-mono">
        © {year} Tu Nombre — Hecho con{" "}
        <span className="text-red-400">❤️</span> usando{" "}
        <span className="text-primary">Next.js</span> &{" "}
        <span className="text-accent">Tailwind CSS</span>
      </p>
    </footer>
  );
}
