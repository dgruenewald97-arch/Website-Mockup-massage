import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SectionShell } from "./SectionShell";

export function Closing() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const targets = revealRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!section || !targets?.length) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    tl.fromTo(
      targets,
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 },
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <SectionShell
      id="closing"
      base="bg-closing-base"
      type="text-closing-type"
      sectionRef={sectionRef}
    >
      <div ref={revealRef} className="px-6 md:px-12">
        <p data-reveal className="mb-4 font-body text-label uppercase tracking-[0.2em] text-closing-accent invisible">
          Kontakt
        </p>
        <h2 data-reveal className="mb-10 font-display text-display uppercase leading-[1.02] invisible">
          Jetzt Termin
          <br />
          vereinbaren.
        </h2>

        <div data-reveal className="mb-12 invisible">
          <a
            href="mailto:hallo@grund-massage.de"
            className="inline-block bg-closing-accent px-8 py-4 font-body text-body-lg font-semibold uppercase tracking-wide text-ink transition-transform duration-300 hover:scale-[1.03]"
          >
            Termin anfragen
          </a>
        </div>

        <div data-reveal className="flex flex-col gap-1 font-body text-body-lg text-closing-type/80 invisible">
          <a href="tel:+4930123456" className="hover:text-closing-accent">
            +49 30 123 456
          </a>
          <a href="mailto:hallo@grund-massage.de" className="hover:text-closing-accent">
            hallo@grund-massage.de
          </a>
          <span>Musterstraße 12, 10115 Berlin</span>
        </div>
      </div>

      <footer className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-3 border-t border-closing-type/10 px-6 py-6 font-body text-label uppercase tracking-[0.15em] text-closing-type/50 md:flex-row md:items-center md:px-12">
        <span>© 2026 GRUND — Massage &amp; Körperarbeit</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-closing-type">
            Impressum
          </a>
          <a href="#" className="hover:text-closing-type">
            Datenschutz
          </a>
        </div>
      </footer>
    </SectionShell>
  );
}
