import Link from "next/link";
import { Logo } from "./Logo";
const COLS: [string, [string, string][]][] = [
  ["Solutions", [["Ambient documentation","/product#ambient"],["Dictation","/product#dictation"],["Coding support","/product#coding"],["Patient instructions","/product#instructions"]]],
  ["Product", [["How it works","/product#how"],["Pricing","/pricing"],["Security","/security"],["Sign in","/login"]]],
  ["Company", [["About","/about"],["Contact","/contact"],["Get started","/signup"]]],
];
export function SiteFooter() {
  return (
    <footer className="bg-forest text-white/80">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 py-16 grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div><Logo light /><p className="mt-5 max-w-xs text-white/60">The ambient AI assistant that turns clinical conversations into notes, so clinicians can look at patients, not screens.</p></div>
        {COLS.map(([t, l]) => (<div key={t}><div className="mb-4 font-medium text-white">{t}</div>
          <ul className="space-y-3">{l.map(([n, h]) => <li key={n}><Link href={h} className="hover:text-leaf">{n}</Link></li>)}</ul></div>))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50 px-5">
        © {new Date().getFullYear()} VisitNotes AI. VisitNotes AI drafts documentation for clinician review; it does not provide medical advice.
      </div>
    </footer>
  );
}
