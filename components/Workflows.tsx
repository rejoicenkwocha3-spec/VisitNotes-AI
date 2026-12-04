"use client";
import Link from "next/link";
import { useState } from "react";
const ITEMS = [
  { id: "ambient", t: "Ambient documentation", d: "VisitNotes AI listens to the visit transcript and drafts a structured note in your template, ready for your review and signature.",
    note: ["S: 54-year-old reports 3 days of productive cough, low-grade fever.", "O: Temp 100.4F, lungs with right basilar crackles.", "A: Likely community-acquired pneumonia.", "P: Chest X-ray, start antibiotics, follow up in 1 week."] },
  { id: "dictation", t: "Dictation", d: "Paste or dictate rough speech. Get clean, correctly structured clinical prose with abbreviations handled and sections in the right order.",
    note: ["Raw: pt here f/u htn bp one thirty eight over ninety meds same", "Clean: Follow-up for hypertension. BP 138/90. Medications unchanged. Continue current regimen."] },
  { id: "coding", t: "Coding support", d: "Get suggested ICD-10 diagnoses and E/M level considerations drawn from what was documented, flagged for your confirmation.",
    note: ["Suggested ICD-10: J18.9 Pneumonia, unspecified organism", "Review: documentation supports moderate MDM", "Missing: smoking status, allergy review"] },
  { id: "instructions", t: "Patient instructions", d: "Generate a plain-language after-visit summary and referral letter from the same encounter, in a reading level patients understand.",
    note: ["What we found: an infection in the lower part of your right lung.", "What to do: take your antibiotic twice daily for 7 days.", "Call us if: fever rises or breathing gets harder."] },
];
export function Workflows() {
  const [a, setA] = useState(0);
  return (
    <section id="workflows" className="mx-auto max-w-[1400px] px-5 md:px-8 py-20 md:py-28 grid gap-12 lg:grid-cols-2">
      <div>
        <h2 className="h-display text-5xl md:text-6xl text-ink/90">Every clinical<br />workflow, covered</h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed">From the first line of the visit to the final note signed, VisitNotes AI supports each step of the documentation journey.</p>
        <div className="mt-14 space-y-1">
          {ITEMS.map((it, i) => (
            <div key={it.id} className={`border-l-4 pl-5 py-3 transition-all ${a === i ? "border-[#8aa5ad]" : "border-transparent"}`}>
              <button onClick={() => setA(i)} className={`text-left text-3xl md:text-4xl font-medium tracking-tight ${a === i ? "text-ink" : "text-ink/40 hover:text-ink/60"}`}>{it.t}</button>
              {a === i && (<div className="fade-in mt-3 max-w-lg"><p className="leading-relaxed">{it.d}</p>
                <Link href="/product" className="mt-3 inline-flex items-center gap-2 font-medium text-link">Learn more <span>›</span></Link></div>)}
            </div>))}
        </div>
      </div>
      <div className="rounded-2xl bg-gradient-to-br from-[#2b6f7a] to-[#06404a] p-6 md:p-10 min-h-[480px] flex items-center">
        <div key={a} className="fade-in w-full rounded-xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-wider text-ink/50"><span>{ITEMS[a].t}</span><span className="rounded-full bg-mint px-3 py-1 text-link">Draft</span></div>
          <div className="space-y-3">{ITEMS[a].note.map(n => <p key={n} className="rounded-lg bg-[#f2f8f6] px-4 py-3 text-[0.95rem] leading-relaxed">{n}</p>)}</div>
          <div className="mt-5 flex gap-2"><span className="h-2 w-1/3 rounded bg-leaf/70" /><span className="h-2 w-1/5 rounded bg-ink/10" /></div>
        </div>
      </div>
    </section>
  );
}
