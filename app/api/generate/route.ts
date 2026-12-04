import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const Body = z.object({
  transcript: z.string().min(20, "Transcript is too short").max(30000),
  template: z.enum(["SOAP", "H&P", "Progress note", "Consult", "Patient instructions"]),
  specialty: z.string().max(80).optional(),
});

const GUIDE: Record<string, string> = {
  SOAP: "Subjective, Objective, Assessment, Plan",
  "H&P": "Chief Complaint, HPI, PMH, Medications, Allergies, Social/Family History, ROS, Exam, Assessment, Plan",
  "Progress note": "Interval history, Exam/Data, Assessment, Plan",
  Consult: "Reason for consult, HPI, Pertinent history, Exam, Impression, Recommendations",
  "Patient instructions": "a plain-language after-visit summary at about a 6th-grade reading level: What we found, What to do, Medicines, When to call us",
};

export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /i, "");
  if (!token) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data: u, error: ue } = await sb.auth.getUser(token);
  if (ue || !u.user) return NextResponse.json({ error: "Invalid session" }, { status: 401 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI is not configured on this server yet (GEMINI_API_KEY missing)." }, { status: 503 });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  const { transcript, template, specialty } = parsed.data;

  const prompt = `You are a clinical documentation assistant. Convert the visit transcript into a ${template} note with these sections: ${GUIDE[template]}.
Rules: use only facts stated in the transcript; never invent vitals, findings, doses or diagnoses; write "Not documented" for missing sections; use concise clinical language; plain text with section headings in CAPS.${specialty ? ` Specialty: ${specialty}.` : ""}
Respond as JSON: {"title": "short descriptive title", "content": "the note"}.
TRANSCRIPT:\n${transcript}`;

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, responseMimeType: "application/json" } }),
    });
    if (!r.ok) return NextResponse.json({ error: `AI provider error (${r.status})` }, { status: 502 });
    const j = await r.json();
    const out = z.object({ title: z.string(), content: z.string() }).parse(JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}"));
    return NextResponse.json(out);
  } catch {
    return NextResponse.json({ error: "Could not generate the note. Please try again." }, { status: 502 });
  }
}
