"use client";
import { useState } from "react";
import { useUser } from "../layout";
import { supabase } from "@/lib/supabase";
export default function Settings() {
  const user = useUser(); const [pw, setPw] = useState(""); const [msg, setMsg] = useState("");
  return (<div className="mx-auto max-w-xl"><h1 className="h-display text-4xl">Settings</h1>
    <p className="mt-4"><span className="text-ink/60">Email</span><br />{user.email}</p>
    <form className="mt-8 space-y-3" onSubmit={async e => { e.preventDefault(); const { error } = await supabase.auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password updated."); setPw(""); }}>
      <label className="block text-sm font-medium">New password</label><input className="field" type="password" minLength={8} value={pw} onChange={e => setPw(e.target.value)} required />
      <button className="btn btn-teal">Update password</button>{msg && <p role="status" className="text-sm">{msg}</p>}</form></div>);
}
