"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "../../layout";
import { deleteNote, getNote, type Note } from "@/lib/notes";
export default function NoteView() {
  const { id } = useParams<{ id: string }>(); const user = useUser(); const router = useRouter();
  const [n, setN] = useState<Note | null | undefined>(undefined); const [copied, setCopied] = useState(false);
  useEffect(() => { getNote(user.id, id).then(setN); }, [id, user.id]);
  if (n === undefined) return <p>Loading...</p>;
  if (n === null) return <p>Note not found. <Link className="text-link" href="/dashboard">Back</Link></p>;
  return (<div className="mx-auto max-w-3xl">
    <Link href="/dashboard" className="text-link">‹ All notes</Link>
    <h1 className="h-display mt-3 text-4xl">{n.title}</h1><p className="text-ink/60">{n.template} · {new Date(n.created_at).toLocaleString()}</p>
    <pre className="mt-6 whitespace-pre-wrap rounded-xl bg-white p-6 font-sans leading-relaxed shadow-sm">{n.content}</pre>
    <p className="mt-3 text-sm text-ink/60">AI-drafted. Review and edit before adding to the medical record.</p>
    <div className="mt-5 flex gap-3"><button className="btn btn-teal" onClick={async () => { await navigator.clipboard.writeText(n.content); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Copied" : "Copy note"}</button>
      <button className="btn border border-red-300 text-red-700" onClick={async () => { if (confirm("Delete this note?")) { await deleteNote(user.id, n.id); router.replace("/dashboard"); } }}>Delete</button></div>
  </div>);
}
