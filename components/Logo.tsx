export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size * 1.3} height={size} viewBox="0 0 130 100" aria-hidden>
      <rect x="2" y="30" width="34" height="9" rx="4.5" fill="#5fcf94" />
      <rect x="14" y="52" width="30" height="9" rx="4.5" fill="#5fcf94" />
      <path d="M58 14h42l16 16v50a8 8 0 0 1-8 8H66a8 8 0 0 1-8-8V22a8 8 0 0 1 0-8z" fill="none" />
      <path d="M62 10h38l22 22v50c0 5-4 8-8 8H66c-5 0-8-4-8-8V18c0-5 3-8 4-8z" fill="#fff" stroke="#0b2e2a" strokeWidth="9" strokeLinejoin="round" transform="skewX(-6) translate(8 0)" />
      <path d="M96 10l26 24h-18c-5 0-8-3-8-8z" fill="#5fcf94" transform="skewX(-6) translate(8 0)" />
      <rect x="70" y="42" width="38" height="7" rx="3.5" fill="#0b2e2a" />
      <rect x="70" y="58" width="30" height="7" rx="3.5" fill="#0b2e2a" />
      <rect x="70" y="74" width="22" height="7" rx="3.5" fill="#0b2e2a" />
    </svg>
  );
}
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={30} />
      <span className={`text-[1.65rem] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>VisitNotes<span className="text-leaf"> AI</span></span>
    </span>
  );
}
