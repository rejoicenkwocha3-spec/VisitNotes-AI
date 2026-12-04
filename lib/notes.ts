import { supabase } from "./supabase";
export type Note = { id: string; title: string; template: string; transcript: string; content: string; created_at: string };
const LS = (uid: string) => `vn_notes_${uid}`;
const local = (uid: string): Note[] => { try { return JSON.parse(localStorage.getItem(LS(uid)) || "[]"); } catch { return []; } };
const tableMissing = (e: { code?: string; message?: string } | null) => !!e && (e.code === "PGRST205" || e.code === "42P01" || /schema cache|does not exist/i.test(e.message || ""));

/** Saves to Supabase; falls back to this browser if the tables haven't been created yet. */
export async function saveNote(uid: string, n: Omit<Note, "id" | "created_at">): Promise<{ note: Note; stored: "cloud" | "device" }> {
  const { data, error } = await supabase.from("notes").insert({ ...n, user_id: uid }).select().single();
  if (!error && data) return { note: data as Note, stored: "cloud" };
  if (!tableMissing(error)) throw new Error(error?.message || "Save failed");
  const note: Note = { ...n, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  localStorage.setItem(LS(uid), JSON.stringify([note, ...local(uid)]));
  return { note, stored: "device" };
}
export async function listNotes(uid: string): Promise<Note[]> {
  const { data, error } = await supabase.from("notes").select("*").order("created_at", { ascending: false });
  const cloud = !error && data ? (data as Note[]) : [];
  if (error && !tableMissing(error)) throw new Error(error.message);
  return [...cloud, ...local(uid)].sort((a, b) => b.created_at.localeCompare(a.created_at));
}
export async function getNote(uid: string, id: string): Promise<Note | null> {
  const l = local(uid).find(n => n.id === id); if (l) return l;
  const { data } = await supabase.from("notes").select("*").eq("id", id).maybeSingle();
  return (data as Note) || null;
}
export async function deleteNote(uid: string, id: string) {
  localStorage.setItem(LS(uid), JSON.stringify(local(uid).filter(n => n.id !== id)));
  await supabase.from("notes").delete().eq("id", id);
}
