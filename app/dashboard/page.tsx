"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "./layout";
import { listNotes, type Note } from "@/lib/notes";
export default function Notes() {
  const user = useUser(); const [notes, setNotes] = useState<Note[] | null>(null); const [err, setErr] = useState("");
  useEffect(() => { listNotes(user.id).then(setNotes).catch(e => setErr(e.message)); }, [user.id]);
  const month = (notes || []).filter(n => new Date(n.created_at).getMonth() === new Date().getMonth()).length;
  return (<div className="mx-auto max-w-5xl">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="h-display text-4xl">Your notes</h1><p className="mt-1 text-ink/60">{month} generated this month</p></div>
      <Link href="/dashboard/new" className="btn btn-teal">New note</Link></div>
    {err && <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">{err}</p>}
    {notes === null && !err && <p className="mt-10 text-ink/60">Loading...</p>}
    {notes?.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-white p-12 text-center"><p className="text-lg">No notes yet.</p><Link href="/dashboard/new" className="btn btn-teal mt-5">Create your first note</Link></div>}
    <ul className="mt-8 space-y-3">{notes?.map(n => <li key={n.id}><Link href={`/dashboard/notes/${n.id}`} className="flex items-center justify-between rounded-xl bg-white p-5 shadow-sm hover:shadow-md"><div><div className="font-medium">{n.title}</div><div className="text-sm text-ink/60">{n.template} · {new Date(n.created_at).toLocaleString()}</div></div><span className="text-link">Open ›</span></Link></li>)}</ul>
  </div>);
}
