import {
  Camera,
  Mesh,
  Plane,
  Program,
  Renderer,
  Texture,
  Transform,
  Triangle,
  Vec2,
} from "ogl";
import { gsap } from "gsap";
import { isTouch, prefersReducedMotion } from "../env";
import { scrollState } from "../scroll";
import { imageFragment, proceduralFragment, vertex } from "./shaders";

type Item = {
  el: HTMLElement;
  mesh: Mesh;
  program: Program;
  hover: { v: number };
  revealed: boolean;
  scrub: boolean;
  io?: IntersectionObserver;
  off: () => void;
};

let renderer: Renderer | null = null;
let camera: Camera;
let scene: Transform;
let geometry: Plane;
const items: Item[] = [];
const textures = new Map<string, Texture>();
let vw = 0;
let vh = 0;
let time = 0;
let velocity = 0;
let bg: { scene: Transform; program: Program } | null = null;
let contextLost = false;
const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

const hex = (h: string) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export function glSupported() {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion() || isTouch()) return false;
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (conn?.saveData) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl"));
  } catch {
    return false;
  }
}

function resize() {
  if (!renderer) return;
  vw = window.innerWidth;
  vh = window.innerHeight;
  renderer.setSize(vw, vh);
  camera.orthographic({
    left: -vw / 2,
    right: vw / 2,
    top: vh / 2,
    bottom: -vh / 2,
    near: -10,
    far: 10,
  });
}

export function initGL() {
  if (renderer || !glSupported()) return;
  renderer = new Renderer({
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  const gl = renderer.gl;
  gl.canvas.classList.add("gl-canvas");
  gl.canvas.style.width = "100%";
  gl.canvas.style.height = "100%";
  gl.canvas.setAttribute("aria-hidden", "true");
  gl.canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextLost = true;
    document.documentElement.classList.remove("gl-on");
  });
  gl.canvas.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    document.documentElement.classList.add("gl-on");
    resize();
  });
  (document.getElementById("gl") || document.body).appendChild(gl.canvas);
  camera = new Camera(gl, { near: -10, far: 10 });
  camera.position.z = 1;
  scene = new Transform();
  geometry = new Plane(gl, { widthSegments: 20, heightSegments: 20 });
  document.documentElement.classList.add("gl-on");
  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      mouse.tx = vw > 0 ? e.clientX / vw : 0.5;
      mouse.ty = vh > 0 ? 1 - e.clientY / vh : 0.5;
    },
    { passive: true },
  );
  gsap.ticker.add(render);
}

export function setBackground(
  fragment: string,
  uniforms: Record<string, { value: unknown }> = {},
) {
  if (!renderer) return null;
  clearBackground();
  const gl = renderer.gl;
  const program = new Program(gl, {
    vertex: `attribute vec2 uv; attribute vec2 position; varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }`,
    fragment,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new Vec2(vw, vh) },
      uScroll: { value: 0 },
      uScrollY: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new Vec2(0.5, 0.5) },
      ...uniforms,
    },
    depthTest: false,
    depthWrite: false,
  });
  const bgScene = new Transform();
  new Mesh(gl, { geometry: new Triangle(gl), program }).setParent(bgScene);
  bg = { scene: bgScene, program };
  return program;
}

export function clearBackground() {
  bg?.program.remove();
  bg = null;
}

function loadTexture(
  img: HTMLImageElement,
  program: Program,
  el: HTMLElement,
) {
  const src = img.currentSrc || img.src;
  if (!src || !renderer) return;
  const gl = renderer.gl;
  let tex = textures.get(src);
  const apply = (t: Texture) => {
    program.uniforms.tMap.value = t;
    const im = t.image as HTMLImageElement;
    program.uniforms.uImage.value.set(
      im.naturalWidth || 1,
      im.naturalHeight || 1,
    );
    el.classList.add("is-gl-ready");
  };
  if (tex && tex.image) {
    apply(tex);
    return;
  }
  tex = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR });
  textures.set(src, tex);
  const im = new Image();
  im.crossOrigin = "anonymous";
  im.decoding = "async";
  im.onload = () => {
    tex!.image = im;
    apply(tex!);
  };
  im.src = src;
}

function add(el: HTMLElement) {
  if (!renderer) return;
  const gl = renderer.gl;
  const procedural = el.dataset.gl === "procedural";
  const uniforms: Record<string, { value: unknown }> = {
    uPlane: { value: new Vec2(1, 1) },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uVelocity: { value: 0 },
    uReveal: { value: el.hasAttribute("data-gl-instant") ? 1 : 0 },
    uMouse: { value: new Vec2(0.5, 0.5) },
  };
  if (procedural) {
    const [c1, c2, c3] = (
      el.dataset.colors || "#0a0b0e,#1d44db,#2a3140"
    )
      .split(",")
      .map(hex);
    Object.assign(uniforms, {
      uC1: { value: c1 },
      uC2: { value: c2 },
      uC3: { value: c3 },
      uSeed: { value: parseFloat(el.dataset.seed || "1") },
    });
    el.classList.add("is-gl-ready");
  } else {
    const blank = new Texture(gl, {
      image: new Uint8Array([0, 0, 0, 0]),
      width: 1,
      height: 1,
    });
    Object.assign(uniforms, {
      tMap: { value: blank },
      uImage: { value: new Vec2(1, 1) },
    });
  }

  const program = new Program(gl, {
    vertex,
    fragment: procedural ? proceduralFragment : imageFragment,
    uniforms,
    transparent: true,
  });
  const mesh = new Mesh(gl, { geometry, program });
  mesh.setParent(scene);

  const img = el.querySelector("img");
  if (img && !procedural) {
    if (img.complete && img.naturalWidth) loadTexture(img, program, el);
    else {
      img.addEventListener("load", () => loadTexture(img, program, el), {
        once: true,
      });
    }
  }

  const hover = { v: 0 };
  const enter = () =>
    gsap.to(hover, { v: 1, duration: 0.65, ease: "expo.out" });
  const leave = () =>
    gsap.to(hover, { v: 0, duration: 0.65, ease: "expo.out" });
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    program.uniforms.uMouse.value.set(
      (e.clientX - r.left) / r.width,
      1 - (e.clientY - r.top) / r.height,
    );
  };
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  el.addEventListener("pointermove", move);

  const scrub = el.hasAttribute("data-gl-scrub");
  const item: Item = {
    el,
    mesh,
    program,
    hover,
    revealed: el.hasAttribute("data-gl-instant"),
    scrub,
    off: () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointermove", move);
    },
  };

  if (!item.revealed && !scrub) {
    item.io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !item.revealed) {
          item.revealed = true;
          gsap.to(program.uniforms.uReveal, {
            value: 1,
            duration: parseFloat(el.dataset.glDuration || "1.1"),
            ease: "expo.out",
            delay: parseFloat(el.dataset.delay || "0"),
          });
          item.io?.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    item.io.observe(el);
  }
  items.push(item);
}

export function mountGL(root: ParentNode = document) {
  if (!renderer) return;
  root.querySelectorAll<HTMLElement>("[data-gl]").forEach(add);
}

export function unmountGL() {
  while (items.length) {
    const it = items.pop()!;
    it.off();
    it.io?.disconnect();
    it.el.classList.remove("is-gl-ready");
    it.mesh.setParent(null);
    it.program.remove?.();
  }
}

export function hideGL(duration = 0.45) {
  return gsap.to(
    items.map((i) => i.program.uniforms.uReveal),
    { value: 0, duration, ease: "expo.in" },
  );
}

function render(t: number) {
  if (!renderer || contextLost || document.hidden) return;
  time = t;
  const target = Math.max(-40, Math.min(40, scrollState().velocity));
  velocity += (target - velocity) * 0.12;
  let visible = 0;

  for (const it of items) {
    const r = it.el.getBoundingClientRect();
    const ready = it.el.classList.contains("is-gl-ready");
    const onScreen = ready && r.bottom > -80 && r.top < vh + 80 && r.width > 0;
    it.mesh.visible = onScreen;
    if (!onScreen) continue;
    visible += 1;
    it.mesh.scale.set(r.width, r.height, 1);
    it.mesh.position.set(
      r.left + r.width / 2 - vw / 2,
      vh / 2 - (r.top + r.height / 2),
      0,
    );
    const u = it.program.uniforms;
    u.uPlane.value.set(r.width, r.height);
    u.uTime.value = time;
    u.uHover.value = it.hover.v;
    u.uVelocity.value = velocity * 0.04;
    if (it.scrub) {
      u.uReveal.value = Math.min(
        1,
        Math.max(0, (vh - r.top) / (vh * 0.72)),
      );
    }
  }

  mouse.x += (mouse.tx - mouse.x) * 0.08;
  mouse.y += (mouse.ty - mouse.y) * 0.08;

  if (bg) {
    const u = bg.program.uniforms;
    const s = scrollState();
    u.uTime.value = time;
    u.uResolution.value.set(vw, vh);
    u.uScroll.value = s.progress;
    u.uScrollY.value = s.y;
    u.uVelocity.value = velocity;
    u.uMouse.value.set(mouse.x, mouse.y);
    renderer.render({ scene: bg.scene, camera });
    renderer.render({ scene, camera, clear: false });
  } else if (visible || renderer.gl.canvas.dataset.dirty !== "0") {
    renderer.render({ scene, camera });
    renderer.gl.canvas.dataset.dirty = visible ? "1" : "0";
  }
}
