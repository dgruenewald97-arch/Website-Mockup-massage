import type { PropsWithChildren, Ref } from "react";

type SectionShellProps = PropsWithChildren<{
  id: string;
  base: string;
  type: string;
  className?: string;
  sectionRef?: Ref<HTMLElement>;
}>;

/**
 * Gemeinsames Gerüst für jede Full-Bleed-Section: volle Viewport-Höhe,
 * eigene Farbwelt über Tailwind-Klassen (keine Hex-Werte inline).
 */
export function SectionShell({
  id,
  base,
  type,
  className = "",
  sectionRef,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative flex h-screen w-full flex-col justify-center overflow-hidden ${base} ${type} ${className}`}
    >
      {children}
    </section>
  );
}
