import { gsap } from "gsap";
import { onPage, onScroll, prefersReducedMotion, setBackground } from "@/engine";

// Lightweight GPU-friendly Broadcast Signal Field supporting dark (#0A0B0E) and daylight (#F8F8F5) themes.
// Zero fbm loops: smooth raster sweep, cobalt monitor glow, fine anti-banding grain.
const BROADCAST_SIGNAL_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uScroll;
uniform float uVelocity;
uniform float uTheme;
uniform vec2 uMouse;
uniform vec2 uResolution;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  float aspect = max(uResolution.x, 1.0) / max(uResolution.y, 1.0);
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Slow drifting monitor key light + pointer nudge.
  vec2 beacon = vec2(
    (0.68 - uScroll * 0.35 + sin(uTime * 0.18) * 0.06) * aspect,
    0.72 - uScroll * 0.32 + cos(uTime * 0.14) * 0.05
  );
  vec2 mPos = vec2(uMouse.x * aspect, uMouse.y);
  beacon = mix(beacon, mPos, 0.24);

  float glow = exp(-dot(p - beacon, p - beacon) * 2.1);
  float sweepY = fract(-uTime * 0.055);
  float sweep = smoothstep(0.16, 0.0, abs(uv.y - sweepY));
  float lines = 0.5 + 0.5 * sin(uv.y * max(uResolution.y, 320.0) * 0.85);
  float vel = min(abs(uVelocity) * 0.004, 0.04);
  float grain = hash(uv * uResolution + fract(uTime)) - 0.5;

  // Dark control room (#0A0B0E)
  vec3 darkBase = vec3(0.039, 0.043, 0.055);
  vec3 darkCobalt = vec3(0.11, 0.24, 0.68);
  vec3 darkSlate = vec3(0.09, 0.11, 0.16);
  vec3 darkCol = darkBase + darkCobalt * glow * 0.24;
  darkCol += darkSlate * sweep * 0.06;
  darkCol -= lines * 0.008;
  darkCol += darkCobalt * vel * smoothstep(0.5, 0.0, abs(uv.y - 0.5));
  darkCol += grain * 0.016;

  // Daylight white studio (#F8F8F5)
  vec3 lightBase = vec3(0.973, 0.973, 0.961);
  vec3 lightMist = vec3(0.84, 0.89, 0.99);
  vec3 lightSweep = vec3(0.91, 0.93, 0.97);
  vec3 lightCol = mix(lightBase, lightMist, glow * 0.42);
  lightCol = mix(lightCol, lightSweep, sweep * 0.22);
  lightCol -= lines * 0.007;
  lightCol = mix(lightCol, lightMist, vel * 3.0 * smoothstep(0.5, 0.0, abs(uv.y - 0.5)));
  lightCol += grain * 0.012;

  gl_FragColor = vec4(mix(darkCol, lightCol, uTheme), 1.0);
}`;

let clockStarted = false;
let themeListenerBound = false;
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

function currentThemeValue() {
  return document.documentElement.dataset.theme === "light" ? 1 : 0;
}

let frameScrollLast = 0;

export function startBroadcast() {
  const bgProgram = setBackground(BROADCAST_SIGNAL_FRAG, {
    uTheme: { value: currentThemeValue() },
  });

  if (!themeListenerBound) {
    themeListenerBound = true;
    const syncTheme = () => {
      if (!bgProgram) return;
      const target = currentThemeValue();
      if (prefersReducedMotion()) {
        bgProgram.uniforms.uTheme.value = target;
      } else {
        gsap.to(bgProgram.uniforms.uTheme, {
          value: target,
          duration: 0.45,
          ease: "power2.out",
          overwrite: true,
        });
      }
    };
    window.addEventListener("ad:themechange", syncTheme);
    window.addEventListener("storage", (e) => {
      if (e.key === "ad_theme") syncTheme();
    });
  }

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
    if (bgProgram) {
      bgProgram.uniforms.uTheme.value = currentThemeValue();
    }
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
