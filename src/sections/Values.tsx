import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionShell } from "./SectionShell";

const VALUES = [
  "Zuhören, bevor wir behandeln.",
  "Zeit statt Takt.",
  "Berührung mit Verantwortung.",
  "Der Grund vor dem Symptom.",
];

export function Values() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panels = stackRef.current?.querySelectorAll<HTMLElement>("[data-value]");
    if (!section || !panels?.length) return;

    const setActive = (idx: number) => {
      panels.forEach((panel, i) => {
        const isActive = i === idx;
        panel.style.opacity = isActive ? "1" : "0";
        panel.style.transform = isActive
          ? "translateY(0)"
          : `translateY(${i < idx ? "-3rem" : "3rem"})`;
      });
    };

    setActive(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${(VALUES.length - 1) * 100}%`,
      scrub: 0.6,
      pin: true,
      snap: {
        snapTo: 1 / (VALUES.length - 1),
        duration: 0.4,
        ease: "power1.inOut",
      },
      onUpdate: (self) => {
        const idx = Math.min(VALUES.length - 1, Math.round(self.progress * (VALUES.length - 1)));
        setActive(idx);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <SectionShell
      id="values"
      base="bg-values-base"
      type="text-values-type"
      sectionRef={sectionRef}
    >
      <div className="px-6 md:px-12">
        <p className="mb-8 font-body text-label uppercase tracking-[0.2em] text-values-accent">
          Haltung
        </p>
        <div ref={stackRef} className="relative h-[40vh] md:h-[32vh]">
          {VALUES.map((value, i) => (
            <div
              key={value}
              data-value
              className="absolute inset-x-0 top-0 opacity-0 transition-[opacity,transform] duration-500 ease-out"
            >
              <span className="mb-2 block font-body text-label text-values-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-h1 uppercase leading-[1.05] text-values-type">
                {value}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
