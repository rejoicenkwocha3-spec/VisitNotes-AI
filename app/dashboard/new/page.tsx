"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "../layout";
import { supabase } from "@/lib/supabase";
import { saveNote } from "@/lib/notes";
const TEMPLATES = ["SOAP", "H&P", "Progress note", "Consult", "Patient instructions"];
export default function NewNote() {
  const user = useUser(); const router = useRouter();
  const [transcript, setT] = useState(""); const [template, setTpl] = useState("SOAP"); const [specialty, setSp] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function go(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const { data } = await supabase.auth.getSession();
      const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify({ transcript, template, specialty: specialty || undefined }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || "Failed");
      const { note } = await saveNote(user.id, { title: j.title, template, transcript, content: j.content });
      router.push(`/dashboard/notes/${note.id}`);
    } catch (x) { setErr(x instanceof Error ? x.message : "Failed"); } finally { setBusy(false); }
  }
  return (<form onSubmit={go} className="mx-auto max-w-3xl space-y-5">
    <h1 className="h-display text-4xl">New note</h1>
    <p className="text-ink/60">Paste or dictate the visit transcript. Do not include information you are not authorised to process.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <div><label className="mb-1 block text-sm font-medium">Template</label><select className="field" value={template} onChange={e => setTpl(e.target.value)}>{TEMPLATES.map(t => <option key={t}>{t}</option>)}</select></div>
      <div><label className="mb-1 block text-sm font-medium">Specialty (optional)</label><input className="field" value={specialty} onChange={e => setSp(e.target.value)} placeholder="e.g. Cardiology" /></div></div>
    <div><label className="mb-1 block text-sm font-medium">Transcript</label><textarea className="field min-h-[320px]" value={transcript} onChange={e => setT(e.target.value)} placeholder="Doctor: What brings you in today? Patient: ..." required /></div>
    {err && <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{err}</p>}
    <button disabled={busy || transcript.length < 20} className="btn btn-teal disabled:opacity-60">{busy ? "Generating note..." : "Generate note"}</button>
  </form>);
}
