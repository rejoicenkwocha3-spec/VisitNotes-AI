import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";
import { PageHero } from "@/components/PageHero";
import { PLANS } from "@/lib/supabase";
const FAQ: [string, string][] = [
  ["How do I pay?", "Each plan links to a secure Selar checkout. Prices are in USD per month."],
  ["When does my plan activate?", "Your plan is activated once we verify your payment. A redirect from the checkout alone does not unlock anything."],
  ["Can I switch plans?", "Yes. Choose another plan at any time from the Billing page."],
  ["Is the AI output final?", "No. Every note is a draft that you review, edit and sign."],
];
export default function Pricing() {
  return (<PublicShell>
    <PageHero title="Simple pricing for every practice" sub="Start free, then pick the plan that matches your visit volume." />
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
      {PLANS.map(p => (<div key={p.id} className={`flex flex-col rounded-3xl p-8 ${p.featured ? "bg-forest text-white shadow-2xl" : "border border-ink/10 bg-white"}`}>
        <div className="font-medium">{p.name}{p.featured && <span className="ml-2 rounded-full bg-leaf px-3 py-0.5 text-xs text-forest">Popular</span>}</div>
        <div className="mt-4 text-6xl font-medium tracking-tight">${p.price}<span className="text-lg opacity-60">/mo</span></div>
        <div className="mt-1 opacity-70">{p.notes}</div>
        <ul className="mt-8 flex-1 space-y-3">{p.features.map(f => <li key={f} className="flex gap-3"><span className="text-leaf">✓</span>{f}</li>)}</ul>
        <a href={p.url} target="_blank" rel="noreferrer" className={`btn mt-8 justify-center ${p.featured ? "btn-white" : "btn-teal"}`}>Choose {p.name}</a>
      </div>))}
    </section>
    <section className="mx-auto max-w-3xl px-5 pb-24"><h2 className="h-display text-4xl">Questions</h2>
      <div className="mt-8 divide-y">{FAQ.map(([q, a]) => <div key={q} className="py-5"><div className="font-medium">{q}</div><p className="mt-1 text-ink/70">{a}</p></div>)}</div>
      <p className="mt-10">Want to try first? <Link href="/signup" className="font-medium text-link">Create a free account</Link></p></section>
  </PublicShell>);
}
