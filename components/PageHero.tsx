export function PageHero({ title, sub }: { title: string; sub: string }) {
  return (<section className="bg-gradient-to-b from-mint/70 to-white px-5 py-20 text-center md:py-28"><h1 className="h-display mx-auto max-w-4xl text-5xl text-forest md:text-7xl">{title}</h1><p className="mx-auto mt-6 max-w-2xl text-lg text-ink/70">{sub}</p></section>);
}
