import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { SectionShell } from "./SectionShell";
import { WireframeKnot } from "../three/WireframeKnot";

const LINES = ["Dein Körper.", "Dein Tempo.", "Dein Raum zum Ankommen."];

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;
    const lines = headlineRef.current.querySelectorAll("[data-line]");

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(
      eyebrowRef.current,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
    )
      .fromTo(
        lines,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.09 },
        "-=0.25",
      )
      .fromTo(
        cueRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.8, ease: "power1.out" },
        "-=0.3",
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <SectionShell id="hero" base="bg-hero-base" type="text-hero-type">
      <div className="absolute inset-0 hidden md:block" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 6], fov: 42 }} dpr={[1, 2]}>
          <WireframeKnot accentVar="--color-hero-accent" position={[1.7, -0.15, 0]} />
        </Canvas>
      </div>

      <div className="relative z-10 px-6 pointer-events-none md:px-12">
        <p
          ref={eyebrowRef}
          className="mb-4 font-body text-label uppercase tracking-[0.2em] text-hero-accent invisible"
        >
          GRUND — Massage &amp; Körperarbeit
        </p>
        <h1 ref={headlineRef} className="font-display text-display uppercase text-hero-type">
          {LINES.map((line) => (
            // pt-[0.14em]: Anton-Umlaute (Ö) ragen über die Zeilenbox hinaus –
            // ohne Kopfraum schneidet die Reveal-Maske sie ab.
            <span key={line} className="block overflow-hidden pt-[0.14em]">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>
      </div>

      <div
        ref={cueRef}
        className="invisible absolute bottom-10 left-6 flex items-center gap-3 md:left-12"
      >
        <span className="h-10 w-px bg-hero-type/40" />
        <span className="font-body text-label uppercase tracking-[0.2em] text-hero-type/70">
          Scroll
        </span>
      </div>
    </SectionShell>
  );
}
