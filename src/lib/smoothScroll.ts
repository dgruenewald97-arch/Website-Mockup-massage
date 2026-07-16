import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll(): { lenis: Lenis; destroy: () => void } {
  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const destroy = () => {
    gsap.ticker.remove(onTick);
    lenis.destroy();
  };

  return { lenis, destroy };
}

export { gsap, ScrollTrigger };
