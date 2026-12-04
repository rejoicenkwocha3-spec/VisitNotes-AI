import { PublicShell } from "@/components/PublicShell";
import { PageHero } from "@/components/PageHero";
const I: [string, string][] = [["Encrypted in transit", "All traffic uses HTTPS/TLS."], ["Row-level security", "Notes are stored in Postgres with policies so each user can read only their own rows."], ["Server-side AI keys", "AI provider credentials never reach the browser."], ["Clinician review", "Every output is a draft that a human must approve."], ["Compliance roadmap", "We are not yet HIPAA, SOC 2 or ISO certified. Do not enter identifiable patient data until a BAA is in place; use de-identified transcripts."]];
export default function Security() {
  return (<PublicShell><PageHero title="Secure by design. Honest about limits." sub="Here is exactly what protects your data today, and what is still on our roadmap." />
    <div className="mx-auto grid max-w-5xl gap-6 px-5 py-16 md:grid-cols-2">{I.map(([t, d]) => <div key={t} className="rounded-2xl border p-7"><h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-ink/70">{d}</p></div>)}</div></PublicShell>);
}
