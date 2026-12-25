import { gsap } from "gsap";
import { isTouch, onScroll, prefersReducedMotion } from "@/engine";

export const idle = { t: 0, x: 0, y: 0 };

let started = false;

export function startIdle() {
  if (started || prefersReducedMotion()) return;
  started = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };

  if (touch) {
    onScroll(({ velocity }) => {
      aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40);
    });
  } else {
    window.addEventListener(
      "pointermove",
      (e) => {
        aim.x = window.innerWidth > 0 ? e.clientX / window.innerWidth - 0.5 : 0;
        aim.y =
          window.innerHeight > 0 ? e.clientY / window.innerHeight - 0.5 : 0;
      },
      { passive: true },
    );
  }

  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t;
    idle.x += (aim.x - idle.x) * k;
    idle.y += (aim.y - idle.y) * k;
  });
}
