import { gsap } from "gsap";
import { ease, isMobile, isTouch, prefersReducedMotion } from "./env";

let format = (p: number) => String(Math.round(p)).padStart(3, "0");
export const setLoaderFormat = (fn: (p: number) => string) => {
  format = fn;
};

let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (
  fn: (root: HTMLElement) => gsap.core.Timeline,
) => {
  exit = fn;
};

const MIN = 0.25;
const MAX = 0.55;

function criticalAssets(): Promise<unknown>[] {
  const imgs = [
    ...document.querySelectorAll<HTMLImageElement>(
      "img[data-critical], [data-intro] img, [data-gl-instant] img",
    ),
  ];
  return [
    document.fonts.ready,
    ...imgs.map((img) =>
      img.complete ? Promise.resolve() : img.decode().catch(() => {}),
    ),
  ];
}

const wait = (s: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, s * 1000));

function markLoaded() {
  try {
    sessionStorage.setItem("ad_loaded", "1");
  } catch {
    // Storage unavailable (private mode / restricted sandbox).
  }
}

function alreadyLoaded() {
  try {
    return sessionStorage.getItem("ad_loaded") === "1";
  } catch {
    return false;
  }
}

function finish(root: HTMLElement) {
  markLoaded();
  root.hidden = true;
  document.documentElement.classList.add("is-loaded", "no-loader");
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById("loader");
  if (!root) return;

  if (
    window.location.pathname !== "/" ||
    isTouch() ||
    isMobile() ||
    document.documentElement.classList.contains("no-loader") ||
    alreadyLoaded()
  ) {
    return finish(root);
  }

  if (prefersReducedMotion()) {
    await Promise.race([document.fonts.ready, wait(0.15)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.12 });
    return finish(root);
  }

  const count = root.querySelector<HTMLElement>("[data-loader-count]");
  const bar = root.querySelector<HTMLElement>("[data-loader-bar]");
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };

  tasks.forEach((task) => {
    task.then(() => {
      done += 1;
      target.v = (done / tasks.length) * 100;
    });
  });

  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const timeCap = Math.min(100, (elapsed / MIN) * 100);
      const goal = elapsed >= MAX ? 100 : Math.min(target.v, timeCap);
      if (elapsed >= MAX) {
        shown.v = 100;
      } else {
        const dt = gsap.ticker.deltaRatio();
        const k = 1 - Math.pow(0.7, dt);
        shown.v += (goal - shown.v) * k;
        if (goal === 100 && shown.v > 98.5) shown.v = 100;
      }
      if (count) count.textContent = format(shown.v);
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`;
      if (shown.v >= 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  if (exit) {
    const tl = exit(root);
    tl.duration(0.26);
    await tl;
    return finish(root);
  }

  await gsap
    .timeline()
    .to(root.querySelectorAll("[data-loader-out]"), {
      yPercent: -110,
      duration: 0.45,
      ease: ease.inOut,
      stagger: 0.04,
    })
    .to(
      root,
      { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, ease: ease.inOut },
      "-=0.22",
    );

  finish(root);
}
