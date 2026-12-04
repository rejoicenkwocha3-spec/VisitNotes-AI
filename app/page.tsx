import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { Workflows } from "@/components/Workflows";
import { Arrow } from "@/components/SiteHeader";

const SPECIALTIES = ["Primary care", "Cardiology", "Pediatrics", "Psychiatry", "Orthopedics", "Dermatology"];
const EXPORTS = ["Copy to any EHR", "SOAP", "H&P", "Progress note", "Referral letter", "Discharge summary", "Plain-text export", "REST API (roadmap)"];
const STATS: [string, string][] = [["< 30 sec", "from transcript to draft note"], ["4 templates", "SOAP, H&P, progress, consult"], ["100%", "clinician review before use"], ["24/7", "available when your patients are"]];
const STEPS: [string, string][] = [
  ["Capture", "Paste the visit transcript or dictate it. Add context such as specialty and visit type."],
  ["Draft", "VisitNotes AI structures the conversation into your chosen template with headings, orders and plan."],
  ["Review", "Edit anything, confirm suggested codes, then copy the note to your record in one click."],
];
const CARDS: [string, string][] = [
  ["Specialty depth", "Templates and phrasing tuned for primary care, cardiology, pediatrics, psychiatry, and more."],
  ["Continuous improvement", "Notes are generated with a current frontier model, so quality improves as models do."],
  ["Clinician in control", "Every note is a draft. Nothing is final until you read, edit and sign it yourself."],
];

export default function Home() {
  return (
    <PublicShell banner={
<Link href="/signup" className="block bg-forest text-center text-white py-3 text-sm md:text-base hover:bg-forest2">
        <b className="mr-3 font-serif tracking-wide">NEW</b> Try VisitNotes AI free: your first notes are on us <span className="ml-2">→</span>
      </Link>
}>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5d8b7a] via-[#2c5b50] to-forest text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #cfe8dc 0, transparent 45%), radial-gradient(circle at 85% 35%, #f3d9cc 0, transparent 40%)" }} />
        <div className="relative mx-auto max-w-[1100px] px-5 pt-20 md:pt-28 text-center">
          <h1 className="h-display text-5xl sm:text-6xl md:text-[5.6rem] fade-in">Better documentation.<br /><span className="text-mint2">Stronger revenue integrity.</span></h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg md:text-xl text-white/85">Capture the clinical conversation and support compliant coding. All while making every moment of care feel more human.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/signup" className="btn btn-white">Get started <Arrow /></Link>
            <Link href="/login" className="btn btn-ghost">Sign in</Link>
          </div>
          <div className="mx-auto mt-16 max-w-3xl rounded-t-2xl bg-white/95 p-5 text-left text-ink shadow-2xl">
            <div className="flex items-center gap-2 text-xs text-ink/50"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-leaf" /> <span className="ml-3">Visit note · Draft</span></div>
            <div className="mt-4 grid gap-3 md:grid-cols-2 text-sm">
              <p className="rounded-lg bg-[#f2f8f6] p-4"><b>Subjective</b><br />Reports 3 days of cough and low-grade fever. No chest pain.</p>
              <p className="rounded-lg bg-[#f2f8f6] p-4"><b>Plan</b><br />Chest X-ray today. Start antibiotics. Recheck in one week.</p>
            </div>
          </div>
        </div>
        <div className="relative bg-forest pb-16 pt-10 text-center">
          <p className="mb-8 text-white/70">Built for every kind of clinic</p>
          <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-center gap-x-12 gap-y-5 px-5 text-xl md:text-2xl font-medium text-white/90">
            {SPECIALTIES.map(s => <span key={s}>{s}</span>)}
          </div>
        </div>
        <div className="h-8 rounded-t-[2rem] bg-white" />
      </section>

      {/* STATS */}
      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 md:px-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map(([a, b]) => (<div key={a} className="border-t-2 border-ink/10 pt-5"><div className="h-display text-4xl md:text-5xl">{a}</div><p className="mt-2 text-ink/70">{b}</p></div>))}
      </section>

      <Workflows />

      {/* HOW IT WORKS */}
      <section id="how" className="bg-mint/50 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <h2 className="h-display text-5xl md:text-6xl max-w-3xl">Three steps from conversation to chart</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (<div key={t} className="rounded-2xl bg-white p-8 shadow-sm"><div className="mb-8 text-6xl font-light text-leaf">0{i + 1}</div><h3 className="text-2xl font-medium">{t}</h3><p className="mt-3 leading-relaxed text-ink/75">{d}</p></div>))}
          </div>
        </div>
      </section>

      {/* CONNECT */}
      <section className="bg-forest text-white py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="h-display text-5xl md:text-6xl">Enterprise-grade clinical <br /><span className="text-mint2">AI. Ready to connect.</span></h2>
            <p className="mt-8 max-w-2xl text-xl leading-snug text-white/85">Clinical AI, structured templates, specialty depth and continuous model improvement, all in one platform. Start in minutes by copying notes into any EHR, with an API on the roadmap for deeper embedding.</p>
            <Link href="/contact" className="btn btn-white mt-10">Talk to our team <Arrow /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {EXPORTS.map((e, i) => (<div key={e} className={`flex h-32 items-center justify-center rounded-xl bg-forest2 px-4 text-center text-lg font-medium ${i % 2 ? "translate-y-6" : ""}`}>{e}</div>))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-[1400px] px-5 md:px-8 py-20 md:py-28">
        <h2 className="h-display text-5xl md:text-6xl max-w-3xl">Why clinicians choose VisitNotes AI</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-[1.1fr_1fr_1fr]">
          <div className="rounded-3xl bg-mint p-10 flex flex-col justify-between min-h-[320px]">
            <h3 className="h-display text-4xl md:text-5xl text-forest">Less typing. More time with patients.</h3>
            <Link href="/signup" className="btn btn-white mt-8 self-start">Start free <Arrow /></Link>
          </div>
          {CARDS.slice(0, 2).map(([t, d]) => (<div key={t} className="border-t border-leaf/50 pt-8"><h3 className="text-3xl font-medium tracking-tight">{t}</h3><p className="mt-4 text-lg leading-relaxed text-ink/70">{d}</p><Link href="/product" className="mt-6 inline-block font-medium text-link underline underline-offset-4">Read more ›</Link></div>))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-mint/60 py-24 text-center">
        <div className="relative mx-auto max-w-3xl px-5">
          <h2 className="h-display text-5xl md:text-7xl text-forest">Smarter clinical workflows. Elevated care.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">Embedded in your day, trusted by your judgment, and built to make every patient interaction feel more human.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn btn-teal">Get started <Arrow /></Link><Link href="/login" className="btn border border-ink/20">Sign in</Link></div>
        </div>
      </section>

      {/* SECURITY */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-8 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="h-display text-5xl md:text-6xl text-ink/90">Secure by design.<br />Built to earn trust.</h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">Your data is stored in an encrypted Postgres database with row-level security, so each user can only ever read their own notes. Transport is encrypted end to end.</p>
          <div className="mt-12 flex items-center gap-3 text-3xl font-bold"><span className="grid h-12 w-12 place-items-center rounded-lg bg-ink text-white">+</span> Privacy first</div>
          <p className="mt-4 max-w-xl font-medium">We are working toward formal healthcare compliance programs. See our security page for exactly what is in place today.</p>
          <Link href="/security" className="mt-6 inline-block font-medium text-link underline underline-offset-4">Read about security ›</Link>
        </div>
        <div className="grid min-h-[420px] place-items-center rounded-2xl bg-gradient-to-br from-[#5c8e96] to-[#05505a] p-8">
          <div className="grid grid-cols-3 gap-3">{Array.from({ length: 9 }).map((_, i) => <div key={i} className={`h-24 w-24 rounded-lg ${i % 3 === 1 ? "bg-white/30" : "bg-white/10"}`} />)}</div>
        </div>
      </section>
    </PublicShell>
  );
}
