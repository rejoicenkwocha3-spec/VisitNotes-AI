import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
export function PublicShell({ children, banner }: { children: React.ReactNode; banner?: React.ReactNode }) {
  return (<>{banner}<SiteHeader />{children}<SiteFooter /></>);
}
