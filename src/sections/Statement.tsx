import { SectionShell } from "./SectionShell";

export function Statement() {
  return (
    <SectionShell id="statement" base="bg-statement-base" type="text-statement-type">
      <div className="px-6 md:px-12">
        <h2 className="font-display text-h1 uppercase text-statement-type">
          Spannung hat einen Grund.
        </h2>
      </div>
    </SectionShell>
  );
}
