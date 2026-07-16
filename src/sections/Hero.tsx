import { SectionShell } from "./SectionShell";

export function Hero() {
  return (
    <SectionShell id="hero" base="bg-hero-base" type="text-hero-type">
      <div className="px-6 md:px-12">
        <p className="font-body text-label uppercase tracking-[0.2em] text-hero-accent">
          GRUND — Massage &amp; Körperarbeit
        </p>
        <h1 className="font-display text-display uppercase text-hero-type">
          Dein Grund.
        </h1>
      </div>
    </SectionShell>
  );
}
