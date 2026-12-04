"use client";
import { useState } from "react";
import { PublicShell } from "@/components/PublicShell";
import { PageHero } from "@/components/PageHero";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (<PublicShell><PageHero title="Talk to our team" sub="Questions about plans, rollout or the API? Tell us about your practice." />
    <form className="mx-auto max-w-xl space-y-4 px-5 py-16" onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); location.href = `mailto:dabprogrammm@gmail.com?subject=${encodeURIComponent("VisitNotes AI enquiry from " + f.get("name"))}&body=${encodeURIComponent(String(f.get("msg")) + "\n\nReply to: " + f.get("email"))}`; setSent(true); }}>
      <input name="name" className="field" placeholder="Your name" required /><input name="email" type="email" className="field" placeholder="Email" required /><textarea name="msg" className="field min-h-[160px]" placeholder="How can we help?" required />
      <button className="btn btn-teal">Send message</button>{sent && <p className="text-sm text-ink/60">Your email app should open with the message ready to send.</p>}</form></PublicShell>);
}
