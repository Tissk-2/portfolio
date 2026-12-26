import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./env";
import { initGL, mountGL, unmountGL } from "./gl";
import { initCursor, initMagnetic } from "./interactions";
import { runLoader } from "./loader";
import { initReveals } from "./reveal";
import { initScroll, resetScroll, startScroll, stopScroll } from "./scroll";
import { playEnter, playLeave } from "./transition";

export {
  onScroll,
  scrollState,
  scrollToTarget,
  stopScroll,
  startScroll,
} from "./scroll";
export { setTransition } from "./transition";
export { setLoaderFormat, setLoaderExit } from "./loader";
export {
  hideGL,
  setBackground,
  clearBackground,
  glSupported,
} from "./gl";
export { ease, isTouch, isMobile, prefersReducedMotion } from "./env";

export type PageFn = (page: {
  intro: gsap.core.Timeline;
  path: string;
}) => void | (() => void);

const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
const visited = new Set<string>();
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;

const normPath = (p: string) => p.replace(/\/+$/, "") || "/";

function blurActive() {
  (document.activeElement as HTMLElement | null)?.blur?.();
}

function snapIntro() {
  requestAnimationFrame(() => {
    const nodes = document.querySelectorAll("[data-intro], [data-intro] *");
    gsap.getTweensOf(nodes).forEach((t) => t.progress(1));
  });
}

export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => {
    pageFns.delete(fn);
  };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: window.location.pathname });
    if (typeof c === "function") cleanups.push(c);
  });
}

export function syncFlags() {
  const h = document.documentElement.classList;
  h.add("js", "is-booted");
  h.toggle("motion", !prefersReducedMotion());
  if (document.querySelector(".gl-canvas")) h.add("gl-on");
}

function initPage() {
  syncFlags();
  document.getElementById("cursor")?.classList.remove("is-active");
  ctx = gsap.context(() => {
    intro = initReveals(document);
    initMagnetic(document);
  });
  mountGL(document);
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  initGL();
  initCursor();
  setup?.();
  stopScroll();
  initPage();
  visited.add(normPath(window.location.pathname));
  await runLoader();
  startScroll();
  intro?.play();
}

export async function leave() {
  blurActive();
  stopScroll();
  await playLeave();
}

export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
  unmountGL();
}

export async function enter({
  transition = true,
  scrollTop = true,
}: {
  transition?: boolean;
  scrollTop?: boolean;
} = {}) {
  if (!booted) return;
  blurActive();
  cleanup();
  if (scrollTop) resetScroll();
  const key = normPath(window.location.pathname);
  const seen = visited.has(key);
  visited.add(key);
  initPage();
  intro?.play();
  if (!transition || seen) snapIntro();
  if (transition) await playEnter();
  if (scrollTop) {
    document.getElementById("main")?.focus({ preventScroll: true });
  }
  startScroll();
}
