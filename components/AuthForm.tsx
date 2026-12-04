"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Sign in to your VisitNotes AI workspace.", cta: "Sign in" },
  signup: { title: "Create your account", sub: "Start documenting visits in minutes.", cta: "Create account" },
  forgot: { title: "Reset your password", sub: "We'll email you a secure reset link.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", cta: "Update password" },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const c = COPY[mode];

  useEffect(() => {
    if (mode === "login" || mode === "signup")
      supabase.auth.getSession().then(({ data }) => { if (data.session) router.replace("/dashboard"); });
  }, [mode, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setOk("");
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    if ((mode === "signup" || mode === "reset") && password.length < 8) return setErr("Password must be at least 8 characters.");
    setBusy(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace("/dashboard");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/dashboard` } });
        if (error) throw error;
        if (data.session) router.replace("/dashboard");
        else setOk("Account created. Check your email to confirm your address, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
        if (error) throw error;
        setOk("If an account exists for that email, a reset link is on its way.");
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setOk("Password updated. Redirecting...");
        setTimeout(() => router.replace("/dashboard"), 800);
      }
    } catch (x: unknown) {
      const m = x instanceof Error ? x.message : "Something went wrong";
      setErr(/invalid login/i.test(m) ? "Incorrect email or password." : m);
    } finally { setBusy(false); }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 md:px-16">
        <Link href="/"><Logo /></Link>
        <div className="m-auto w-full max-w-md py-10">
          <h1 className="h-display text-4xl md:text-5xl">{c.title}</h1>
          <p className="mt-3 text-ink/70">{c.sub}</p>
          <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
            {mode === "signup" && <div><label className="mb-1 block text-sm font-medium">Full name</label><input className="field" value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></div>}
            {mode !== "reset" && <div><label className="mb-1 block text-sm font-medium">Email</label><input className="field" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required /></div>}
            {mode !== "forgot" && <div><div className="mb-1 flex justify-between text-sm"><label className="font-medium">Password</label>{mode === "login" && <Link href="/forgot-password" className="text-link">Forgot?</Link>}</div>
              <input className="field" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></div>}
            {err && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
            {ok && <p role="status" className="rounded-lg bg-mint px-4 py-3 text-sm text-forest">{ok}</p>}
            <button disabled={busy} className="btn btn-teal w-full justify-center disabled:opacity-60">{busy ? "Please wait..." : c.cta}</button>
          </form>
          <p className="mt-6 text-sm text-ink/70">
            {mode === "login" && <>New here? <Link href="/signup" className="font-medium text-link">Get started</Link></>}
            {mode === "signup" && <>Already have an account? <Link href="/login" className="font-medium text-link">Sign in</Link></>}
            {(mode === "forgot" || mode === "reset") && <Link href="/login" className="font-medium text-link">Back to sign in</Link>}
          </p>
        </div>
      </div>
      <div className="hidden bg-gradient-to-br from-forest to-[#1f6a5c] p-16 text-white lg:flex lg:flex-col lg:justify-center">
        <h2 className="h-display text-5xl">Better documentation.<br /><span className="text-mint2">More human care.</span></h2>
        <p className="mt-6 max-w-md text-lg text-white/80">Turn every visit into a structured, review-ready note in under half a minute.</p>
      </div>
    </main>
  );
}
