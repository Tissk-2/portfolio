import { gsap } from "gsap";
import { isTouch, prefersReducedMotion } from "./env";
import { onScroll } from "./scroll";

export function initMagnetic(root: ParentNode = document) {
  if (isTouch() || prefersReducedMotion()) return;
  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || "0.24");
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
  });
}

let follower: HTMLElement | null = null;

export function initCursor() {
  if (follower || isTouch() || prefersReducedMotion()) return;
  follower = document.getElementById("cursor");
  if (!follower) return;
  const label = follower.querySelector<HTMLElement>("[data-cursor-label]");
  const x = gsap.quickTo(follower, "x", { duration: 0.35, ease: "power3.out" });
  const y = gsap.quickTo(follower, "y", { duration: 0.35, ease: "power3.out" });
  let hasPointer = false;
  let lastX = 0;
  let lastY = 0;

  const setCursorTarget = (el: Element | null) => {
    const target = el?.closest<HTMLElement>("[data-cursor]");
    const text = target?.dataset.cursor || "";
    follower?.classList.toggle("is-active", Boolean(text));
    if (label && label.textContent !== text) {
      label.textContent = text;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      hasPointer = true;
      lastX = e.clientX;
      lastY = e.clientY;
      x(lastX);
      y(lastY);
      setCursorTarget(e.target as Element | null);
    },
    { passive: true },
  );

  onScroll(() => {
    if (!hasPointer || !follower?.classList.contains("is-active")) return;
    setCursorTarget(document.elementFromPoint(lastX, lastY));
  });

  document.addEventListener("pointerleave", () => {
    follower?.classList.remove("is-active");
  });

  window.addEventListener("blur", () => {
    follower?.classList.remove("is-active");
  });

  follower.classList.add("is-ready");
}
