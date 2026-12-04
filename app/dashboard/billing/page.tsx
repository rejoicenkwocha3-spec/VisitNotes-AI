"use client";
import { PLANS } from "@/lib/supabase";
export default function Billing() {
  return (<div className="mx-auto max-w-5xl"><h1 className="h-display text-4xl">Billing</h1>
    <p className="mt-2 text-ink/60">You are on the free trial. Payments are processed securely by Selar. After you pay, your plan is activated by our team once the payment is verified; a redirect alone does not unlock a plan.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{PLANS.map(p => <div key={p.id} className="rounded-2xl bg-white p-6 shadow-sm"><div className="font-medium">{p.name}</div><div className="mt-2 text-4xl font-medium">${p.price}<span className="text-base text-ink/50">/mo</span></div><p className="mt-1 text-sm text-ink/60">{p.notes}</p><a href={p.url} target="_blank" rel="noreferrer" className="btn btn-teal mt-5 w-full justify-center">Upgrade</a></div>)}</div></div>);
}
