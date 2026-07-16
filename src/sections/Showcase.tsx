import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionShell } from "./SectionShell";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import {
  AromaMark,
  CranioMark,
  CuppingMark,
  FasciaMark,
  MassageMark,
} from "../graphics/ShowcaseMarks";

const SERVICES = [
  {
    name: "Klassische Massage",
    desc: "Gezielter Druck, spürbare Lösung — für den ganzen Körper.",
    Mark: MassageMark,
  },
  {
    name: "Cranio-Sacral-Therapie",
    desc: "Sanfte Impulse entlang der Wirbelsäule, für tiefe Ruhe.",
    Mark: CranioMark,
  },
  {
    name: "Faszientherapie",
    desc: "Verklebtes Gewebe lösen, Beweglichkeit zurückgewinnen.",
    Mark: FasciaMark,
  },
  {
    name: "Schröpfen",
    desc: "Unterdruck gegen tief sitzende Verspannung.",
    Mark: CuppingMark,
  },
  {
    name: "Aromaölmassage",
    desc: "Berührung und Duft im Zusammenspiel.",
    Mark: AromaMark,
  },
];

export function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rows = rowsRef.current?.querySelectorAll<HTMLElement>("[data-row]");
    const panels = panelsRef.current?.querySelectorAll<HTMLElement>("[data-panel]");
    if (!section || !rows?.length || !panels?.length) return;

    const setActive = (idx: number) => {
      rows.forEach((row, i) => {
        row.style.opacity = i === idx ? "1" : "0.3";
        row.style.color = i === idx ? "var(--color-showcase-accent)" : "";
      });
      panels.forEach((panel, i) => {
        panel.style.opacity = i === idx ? "1" : "0";
      });
    };

    setActive(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${(SERVICES.length - 1) * 100}%`,
      scrub: 0.6,
      pin: true,
      onUpdate: (self) => {
        const idx = Math.min(SERVICES.length - 1, Math.floor(self.progress * SERVICES.length));
        setActive(idx);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <SectionShell
      id="showcase"
      base="bg-showcase-base"
      type="text-showcase-type"
      sectionRef={sectionRef}
    >
      <div className="grid grid-cols-1 gap-10 px-6 md:grid-cols-2 md:gap-16 md:px-12">
        <div ref={rowsRef}>
          <p className="mb-6 font-body text-label uppercase tracking-[0.2em] text-showcase-type/60">
            Leistungen
          </p>
          {SERVICES.map((service, i) => (
            <div
              key={service.name}
              data-row
              className="border-b border-showcase-type/10 py-4 transition-[opacity,color] duration-300 first:pt-0"
            >
              <span className="mr-4 font-body text-label text-showcase-type/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-h2 uppercase">{service.name}</span>
            </div>
          ))}
        </div>

        <div ref={panelsRef} className="relative hidden min-h-[340px] md:block">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              data-panel
              className="absolute inset-0 flex flex-col justify-center gap-6 opacity-0 transition-opacity duration-500"
            >
              <div className="relative w-48">
                <ImagePlaceholder
                  label={`Foto: ${service.name}`}
                  tone="showcase"
                  className="aspect-[4/5]"
                />
                <div className="absolute -bottom-4 -right-4 flex h-16 w-16 items-center justify-center rounded-full bg-showcase-base p-3 text-showcase-accent ring-1 ring-showcase-type/15">
                  <service.Mark />
                </div>
              </div>
              <p className="max-w-sm text-body-lg text-showcase-type/85">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
