import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SectionShell } from "./SectionShell";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    if (!section || !imageWrap) return;

    // Leichter Parallax: Portrait läuft langsamer als der Scroll,
    // Text bleibt normal im Fluss — eigene Idee, kein Pin nötig.
    const tween = gsap.fromTo(
      imageWrap,
      { y: -48 },
      {
        y: 48,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <SectionShell id="about" base="bg-about-base" type="text-about-type" sectionRef={sectionRef}>
      <div className="grid grid-cols-1 items-center gap-12 px-6 md:grid-cols-[minmax(0,340px)_1fr] md:gap-20 md:px-12">
        <div ref={imageWrapRef} className="mx-auto w-full max-w-[320px] md:mx-0">
          <ImagePlaceholder
            label="Foto: Inhaberin"
            tone="about"
            className="aspect-[3/4]"
          />
        </div>

        <div>
          <p className="mb-4 font-body text-label uppercase tracking-[0.2em] text-about-accent">
            Über mich
          </p>
          <h2 className="mb-6 font-display text-h1 uppercase leading-[1.05] text-about-type">
            Hallo, ich bin
            <br />
            <span className="text-about-accent">[Name einfügen]</span>.
          </h2>
          <p className="max-w-lg text-body-lg text-about-type/85">
            Seit über zehn Jahren arbeite ich mit Körpern, die zu lange nicht gehört
            wurden. GRUND ist der Ort, an dem ich mir Zeit nehme, hinzuspüren — bevor
            ich behandle. Ausgebildet in klassischer Massage, Cranio-Sacral-Therapie
            und Faszienarbeit, glaube ich: Der Körper erzählt, wenn man ihm zuhört.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
