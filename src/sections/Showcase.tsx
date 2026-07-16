import { SectionShell } from "./SectionShell";

export function Showcase() {
  return (
    <SectionShell id="showcase" base="bg-showcase-base" type="text-showcase-type">
      <div className="px-6 md:px-12">
        <h2 className="font-display text-h1 uppercase text-showcase-type">
          Leistungen
        </h2>
      </div>
    </SectionShell>
  );
}
