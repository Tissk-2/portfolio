import { gsap } from "gsap";
import { onPage, onScroll, prefersReducedMotion, setBackground } from "@/engine";

// Lightweight GPU-friendly Broadcast Signal Field on obsidian ground (#0A0B0E).
// Zero fbm loops: smooth raster sweep, cobalt monitor glow, fine anti-banding grain.
const BROADCAST_SIGNAL_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform vec2 uMouse;
uniform vec2 uResolution;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  float aspect = max(uResolution.x, 1.0) / max(uResolution.y, 1.0);
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * aspect, uv.y);

  vec3 base = vec3(0.039, 0.043, 0.055);       // #0A0B0E obsidian ground
  vec3 cobalt = vec3(0.11, 0.24, 0.68);        // broadcast cobalt ambient light
  vec3 slate = vec3(0.09, 0.11, 0.16);         // deep steel wash

  // Slow drifting monitor key light + pointer nudge.
  vec2 beacon = vec2(
    (0.68 - uScroll * 0.35 + sin(uTime * 0.18) * 0.06) * aspect,
    0.72 - uScroll * 0.32 + cos(uTime * 0.14) * 0.05
  );
  vec2 mPos = vec2(uMouse.x * aspect, uMouse.y);
  beacon = mix(beacon, mPos, 0.24);

  float glow = exp(-dot(p - beacon, p - beacon) * 2.1);
  vec3 col = base + cobalt * glow * 0.24;

  // Subtle horizontal broadcast sync sweep (slow, calm, alive at rest).
  float sweepY = fract(-uTime * 0.055);
  float sweep = smoothstep(0.16, 0.0, abs(uv.y - sweepY)) * 0.06;
  col += slate * sweep;

  // Whisper-faint calibrated raster lines (never distracting under text).
  float lines = 0.5 + 0.5 * sin(uv.y * max(uResolution.y, 320.0) * 0.85);
  col -= lines * 0.008;

  // Gentle scroll-velocity sheen.
  float vel = min(abs(uVelocity) * 0.004, 0.04);
  col += cobalt * vel * smoothstep(0.5, 0.0, abs(uv.y - 0.5));

  // Fine anti-banding film grain.
  col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.016;

  gl_FragColor = vec4(col, 1.0);
}`;

let clockStarted = false;
let lastClockSec = -1;
const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function tickClock() {
  const nowSec = Math.floor(Date.now() / 1000);
  if (nowSec === lastClockSec) return;
  lastClockSec = nowSec;
  const text = `${formatter.format(new Date())} WIB`;
  document.querySelectorAll<HTMLElement>("[data-wib-clock]").forEach((el) => {
    el.textContent = text;
  });
}

let frameScrollLast = 0;

export function startBroadcast() {
  setBackground(BROADCAST_SIGNAL_FRAG);

  if (!clockStarted) {
    clockStarted = true;
    tickClock();
    gsap.ticker.add(tickClock);
  }

  onScroll(({ y, progress }) => {
    const rail = document.querySelector<HTMLElement>("[data-cue-progress]");
    if (rail) {
      rail.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }
    if (Math.abs(y - frameScrollLast) > 4) {
      document.documentElement.classList.toggle(
        "frame-scrolled",
        y > 48,
      );
      frameScrollLast = y;
    }
  });

  // Also ensure the sticky-header scrolled state resets cleanly on every route.
  onPage(() => {
    tickClock();
    document.documentElement.classList.remove("frame-scrolled");
    frameScrollLast = 0;
    const rail = document.querySelector<HTMLElement>("[data-cue-progress]");
    if (rail) rail.style.transform = "scaleX(0)";

    if (prefersReducedMotion()) return;
    const heroCue = document.querySelector<HTMLElement>("[data-hero-pulse]");
    if (!heroCue) return;
    const tween = gsap.to(heroCue, {
      opacity: 0.45,
      duration: 1.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      tween.kill();
    };
  });
}
