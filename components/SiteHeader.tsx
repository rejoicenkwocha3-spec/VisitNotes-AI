"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { supabase } from "@/lib/supabase";

const MENUS: { label: string; items: [string, string, string][] }[] = [
  { label: "Solutions", items: [
    ["Ambient documentation", "/product#ambient", "Turn visit conversations into finished notes"],
    ["Dictation", "/product#dictation", "Speak or paste, get clean structured text"],
    ["Coding support", "/product#coding", "Suggested ICD-10 and E/M codes to review"],
    ["Patient instructions", "/product#instructions", "Plain-language after-visit summaries"] ] },
  { label: "Integration", items: [
    ["Copy & export", "/product#export", "One-click copy into any EHR field"],
    ["API roadmap", "/product#api", "Embed VisitNotes AI in your own product"] ] },
  { label: "AI", items: [
    ["How it works", "/product#how", "From transcript to note in seconds"],
    ["Security & privacy", "/security", "How we handle sensitive data"] ] },
  { label: "Company", items: [
    ["About", "/about", "Why we are building VisitNotes AI"],
    ["Contact", "/contact", "Talk to our team"] ] },
];

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setAuthed(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-8">
        <Link href="/"><Logo /></Link>
        <nav className="hidden lg:flex items-center gap-8 text-[1.05rem]" onMouseLeave={() => setOpen(null)}>
          {MENUS.slice(0, 1).map(m => <Dropdown key={m.label} m={m} open={open} setOpen={setOpen} />)}
          <Link href="/pricing" className="hover:text-link">Pricing</Link>
          {MENUS.slice(1).map(m => <Dropdown key={m.label} m={m} open={open} setOpen={setOpen} />)}
        </nav>
        <div className="hidden lg:flex items-center gap-5">
          {authed ? (
            <Link href="/dashboard" className="btn btn-teal">Open dashboard</Link>
          ) : (<>
            <Link href="/login" className="text-[1.05rem] hover:text-link">Sign in</Link>
            <Link href="/signup" className="btn btn-teal">Get started <Arrow /></Link>
          </>)}
        </div>
        <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setMobile(!mobile)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={mobile ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
        </button>
      </div>
      {mobile && (
        <div className="lg:hidden border-t bg-white px-5 pb-6 pt-3 space-y-1 max-h-[80vh] overflow-auto">
          {MENUS.map(m => (
            <details key={m.label} className="border-b py-2"><summary className="py-2 font-medium">{m.label}</summary>
              {m.items.map(i => <Link key={i[0]} href={i[1]} onClick={() => setMobile(false)} className="block py-2 pl-3 text-ink/80">{i[0]}</Link>)}
            </details>))}
          <Link href="/pricing" className="block py-3 border-b font-medium" onClick={() => setMobile(false)}>Pricing</Link>
          <div className="flex gap-3 pt-4">
            {authed ? <Link href="/dashboard" className="btn btn-teal flex-1 justify-center">Open dashboard</Link> : <>
              <Link href="/login" className="btn flex-1 justify-center border border-ink/20">Sign in</Link>
              <Link href="/signup" className="btn btn-teal flex-1 justify-center">Get started</Link></>}
          </div>
        </div>
      )}
    </header>
  );
}
function Dropdown({ m, open, setOpen }: { m: (typeof MENUS)[number]; open: string | null; setOpen: (s: string | null) => void }) {
  return (
    <div className="relative" onMouseEnter={() => setOpen(m.label)}>
      <button className="flex items-center gap-1 hover:text-link" onClick={() => setOpen(open === m.label ? null : m.label)}>
        {m.label}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open === m.label && (
        <div className="absolute left-0 top-full pt-4 w-[340px]">
          <div className="rounded-xl border border-black/5 bg-white p-2 shadow-xl fade-in">
            {m.items.map(i => (
              <Link key={i[0]} href={i[1]} onClick={() => setOpen(null)} className="block rounded-lg px-4 py-3 hover:bg-mint/50">
                <div className="font-medium">{i[0]}</div><div className="text-sm text-ink/60">{i[2]}</div>
              </Link>))}
          </div>
        </div>)}
    </div>
  );
}
export function Arrow() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>; }
