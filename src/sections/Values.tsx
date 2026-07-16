import { SectionShell } from "./SectionShell";

export function Values() {
  return (
    <SectionShell id="values" base="bg-values-base" type="text-values-type">
      <div className="px-6 md:px-12">
        <h2 className="font-display text-h1 uppercase text-values-type">
          Haltung
        </h2>
      </div>
    </SectionShell>
  );
}
