import { SectionShell } from "./SectionShell";

export function Closing() {
  return (
    <SectionShell id="closing" base="bg-closing-base" type="text-closing-type">
      <div className="px-6 md:px-12">
        <h2 className="font-display text-h1 uppercase text-closing-type">
          Jetzt Termin vereinbaren
        </h2>
      </div>
    </SectionShell>
  );
}
