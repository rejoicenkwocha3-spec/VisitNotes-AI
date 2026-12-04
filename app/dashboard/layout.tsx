"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { Logo } from "@/components/Logo";

const Ctx = createContext<User | null>(null);
export const useUser = () => useContext(Ctx)!;
const NAV: [string, string][] = [["Notes", "/dashboard"], ["New note", "/dashboard/new"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];

export default function DashLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter(); const path = usePathname();
  const [user, setUser] = useState<User | null>(null); const [ready, setReady] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (!data.session) router.replace("/login"); else { setUser(data.session.user); setReady(true); } });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => { if (!s) router.replace("/login"); else setUser(s.user); });
    return () => sub.subscription.unsubscribe();
  }, [router]);
  if (!ready || !user) return <div className="grid min-h-screen place-items-center text-ink/60">Loading your workspace...</div>;
  return (
    <Ctx.Provider value={user}>
      <div className="min-h-screen bg-[#f4f8f6] lg:grid lg:grid-cols-[250px_1fr]">
        <aside className="border-b bg-white p-4 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-6">
          <Link href="/"><Logo /></Link>
          <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-10 lg:flex-col">
            {NAV.map(([n, h]) => <Link key={h} href={h} className={`whitespace-nowrap rounded-lg px-4 py-2.5 font-medium ${path === h ? "bg-mint text-forest" : "text-ink/70 hover:bg-mint/40"}`}>{n}</Link>)}
          </nav>
          <div className="mt-6 hidden border-t pt-4 text-sm lg:block">
            <div className="truncate text-ink/60">{user.email}</div>
            <button onClick={async () => { await supabase.auth.signOut(); router.replace("/"); }} className="mt-2 font-medium text-link">Sign out</button>
          </div>
        </aside>
        <main className="p-5 md:p-10">{children}
          <button onClick={async () => { await supabase.auth.signOut(); router.replace("/"); }} className="mt-10 font-medium text-link lg:hidden">Sign out</button></main>
      </div>
    </Ctx.Provider>
  );
}
