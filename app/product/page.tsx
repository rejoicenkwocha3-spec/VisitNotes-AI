import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { PageHero } from "@/components/PageHero";
const S: [string, string, string, string[]][] = [
  ["ambient", "Ambient documentation", "Turn the visit conversation into a finished note.", ["Structured SOAP, H&P, progress and consult templates", "Facts only: missing sections are marked, never invented", "Specialty hints shape terminology"]],
  ["dictation", "Dictation", "Rough speech in, clean clinical prose out.", ["Abbreviations and numbers normalised", "Sections ordered correctly", "Edit anything before you copy"]],
  ["coding", "Coding support", "Suggested ICD-10 and E/M considerations to review.", ["Drawn only from documented content", "Gaps flagged for you to resolve", "You always make the final call"]],
  ["instructions", "Patient instructions", "Plain-language summaries patients can follow.", ["About a 6th-grade reading level", "What we found, what to do, when to call", "Generated from the same encounter"]],
  ["export", "Copy & export", "Works with any EHR today.", ["One-click copy", "Notes saved to your private workspace", "Delete any time"]],
  ["api", "API (roadmap)", "Embed VisitNotes AI in your own product.", ["Not yet available", "Contact us to join the early list"]],
];
export default function Product() {
  return (<PublicShell><PageHero title="Everything from visit to signed note" sub="One assistant for documentation, dictation, coding review and patient instructions." />
    <div id="how" />
    {S.map(([id, t, d, b], i) => (<section id={id} key={id} className={`px-5 py-16 ${i % 2 ? "bg-mint/40" : ""}`}><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
      <div><h2 className="h-display text-4xl md:text-5xl">{t}</h2><p className="mt-4 text-lg text-ink/70">{d}</p><ul className="mt-6 space-y-3">{b.map(x => <li key={x} className="flex gap-3"><span className="text-leaf">✓</span>{x}</li>)}</ul></div>
      <div className="h-64 rounded-2xl bg-gradient-to-br from-[#4f8791] to-[#06404a]" /></div></section>))}
    <div className="py-16 text-center"><Link href="/signup" className="btn btn-teal">Get started</Link></div></PublicShell>);
}
