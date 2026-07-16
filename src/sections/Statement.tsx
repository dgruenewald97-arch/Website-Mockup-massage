import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { SectionShell } from "./SectionShell";

const STATEMENT = "Verspannung hat einen Grund. Wir suchen ihn — nicht nur das Symptom.";

function normalize(word: string) {
  return word.replace(/[.,—–]/g, "").toLowerCase();
}

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsWrapRef = useRef<HTMLHeadingElement>(null);
  const words = useMemo(() => STATEMENT.split(" "), []);

  useEffect(() => {
    const section = sectionRef.current;
    const wordEls = wordsWrapRef.current?.querySelectorAll<HTMLElement>("[data-word]");
    if (!section || !wordEls?.length) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 0.6,
        pin: true,
      },
    });

    tl.to(wordEls, { opacity: 1, stagger: 0.5, ease: "none" });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <SectionShell
      id="statement"
      base="bg-statement-base"
      type="text-statement-type"
      // ScrollTrigger braucht das Section-DOM-Element als Trigger/Pin-Ziel
      sectionRef={sectionRef}
    >
      <div className="px-6 md:px-12">
        <h2 ref={wordsWrapRef} className="font-display text-h1 uppercase">
          {words.map((word, i) => (
            <span
              key={i}
              data-word
              className={`mr-[0.28em] inline-block opacity-[0.15] ${
                normalize(word) === "grund" ? "text-statement-accent" : ""
              }`}
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </SectionShell>
  );
}
