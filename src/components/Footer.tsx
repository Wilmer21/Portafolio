import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 py-8 px-6 text-center">
      <p className="text-slate-400 text-sm font-mono">
        © {year} {profile.fullName} — Hecho con{" "}
        <span className="text-red-400" aria-label="amor" role="img">❤️</span> usando{" "}
        <span className="text-primary">Next.js</span> &{" "}
        <span className="text-accent">Tailwind CSS</span>
      </p>
    </footer>
  );
}
