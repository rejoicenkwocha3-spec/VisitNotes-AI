import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "VisitNotes AI | Ambient AI assistant that writes clinical notes",
  description: "VisitNotes AI turns clinical conversations into structured, review-ready notes.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
