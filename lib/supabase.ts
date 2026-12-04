import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
export const PLANS = [
  { id: "starter", name: "Starter", price: 47, notes: "100 notes / month", url: process.env.NEXT_PUBLIC_PAY_STARTER || "https://selar.com/47plan?currency=USD", features: ["Ambient note generation","SOAP, H&P and progress templates","Copy and export","Email support"] },
  { id: "pro", name: "Professional", price: 57, notes: "400 notes / month", featured: true, url: process.env.NEXT_PUBLIC_PAY_PRO || "https://selar.com/57plan?currency=USD", features: ["Everything in Starter","Custom specialty templates","Patient instructions & referral letters","Priority support"] },
  { id: "clinic", name: "Clinic", price: 97, notes: "1,500 notes / month", url: process.env.NEXT_PUBLIC_PAY_CLINIC || "https://selar.com/97plan?currency=USD", features: ["Everything in Professional","Shared team workspace","Usage analytics","Onboarding call"] },
];
