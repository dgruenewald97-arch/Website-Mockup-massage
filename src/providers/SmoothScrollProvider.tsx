import { useEffect, type PropsWithChildren } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll } from "../lib/smoothScroll";

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    const { destroy } = initSmoothScroll();

    return () => {
      destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return children;
}
