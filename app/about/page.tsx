import { PublicShell } from "@/components/PublicShell";
import { PageHero } from "@/components/PageHero";
export default function About() {
  return (<PublicShell><PageHero title="Care should feel human again" sub="Clinicians spend hours a day on documentation. We are building the assistant that gives that time back." />
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg leading-relaxed text-ink/80"><p>VisitNotes AI started with a simple observation: the best part of medicine is the conversation, and the worst part is typing it up afterwards.</p><p>We turn visit conversations into structured drafts and keep the clinician firmly in charge of what goes into the record.</p></div></PublicShell>);
}
