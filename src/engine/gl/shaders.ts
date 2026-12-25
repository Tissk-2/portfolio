// Broadcast Desk shaders: velocity-reactive bend + scan-lock reveal with cobalt edge.
export const vertex = /* glsl */ `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uVelocity;
uniform float uHover;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float arc = sin(uv.x * 3.14159265);
  p.y += arc * uVelocity * 0.045;
  p.z += arc * uHover * 0.035;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const common = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uPlane;
uniform float uTime;
uniform float uHover;
uniform float uVelocity;
uniform float uReveal;
uniform vec2 uMouse;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}
`;

export const imageFragment = /* glsl */ `
${common}
uniform sampler2D tMap;
uniform vec2 uImage;

vec2 cover(vec2 uv) {
  float planeAspect = max(uPlane.x, 1.0) / max(uPlane.y, 1.0);
  float imageAspect = max(uImage.x, 1.0) / max(uImage.y, 1.0);
  vec2 ratio = vec2(min(planeAspect / imageAspect, 1.0), min(imageAspect / planeAspect, 1.0));
  return uv * ratio + vec2((1.0 - ratio.x) * 0.5, 1.0 - ratio.y);
}

void main() {
  vec2 uv = vUv;
  // Subtle pointer-tracked zoom on hover; clean sharp frame at rest.
  vec2 centered = uv - 0.5;
  uv = 0.5 + centered * (1.0 - uHover * 0.045);
  vec2 dir = (uv - uMouse) * uHover;
  uv += dir * 0.022 * smoothstep(0.55, 0.0, length(vUv - uMouse));

  // Horizontal scan-lock offset during transition reveal or fast scroll.
  float lockGap = 1.0 - smoothstep(0.75, 1.0, uReveal);
  float raster = sin(vUv.y * 140.0 + uTime * 2.5) * 0.0022 * lockGap;
  uv.x += raster;

  float shift = min(abs(uVelocity) * 0.0009, 0.0035) + uHover * 0.0014 + lockGap * 0.008;
  vec2 t = clamp(cover(uv), 0.001, 0.999);
  float r = texture2D(tMap, clamp(t + vec2(shift, 0.0), 0.001, 0.999)).r;
  float g = texture2D(tMap, t).g;
  float b = texture2D(tMap, clamp(t - vec2(shift, 0.0), 0.001, 0.999)).b;
  vec3 col = vec3(r, g, b);

  // Subtle scan-line shimmer only while hovered or mid-reveal.
  float scan = 1.0 - (0.016 * uHover + 0.025 * lockGap) * (0.5 + 0.5 * sin(vUv.y * max(uPlane.y, 100.0) * 0.55));
  col *= scan;

  // Broadcast vertical shutter lock reveal with thin cobalt tally leading edge.
  float edge = uReveal * 1.12 - 0.06;
  float mask = smoothstep(edge, edge - 0.04, 1.0 - vUv.y);
  float beam = smoothstep(0.03, 0.0, abs((1.0 - vUv.y) - edge)) * lockGap;
  col += vec3(0.18, 0.35, 1.0) * beam * 0.75;

  gl_FragColor = vec4(col, 1.0) * mask;
}`;

export const proceduralFragment = /* glsl */ `
${common}
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uSeed;
void main() {
  vec2 uv = vUv;
  vec2 p = uv * vec2(max(uPlane.x, 1.0) / max(uPlane.y, 1.0), 1.0) * 1.5 + uSeed * 6.3;
  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 m = (uMouse - 0.5) * uHover * 0.5;
  float f = fbm(p + 2.2 * q + m + vec2(uVelocity * 0.015, 0.0));
  vec3 col = mix(uC1, uC2, smoothstep(0.22, 0.72, f));
  col = mix(col, uC3, smoothstep(0.58, 0.96, length(q) * f * 1.3));
  col += (hash(uv * uPlane + fract(uTime)) - 0.5) * 0.035;
  float mask = smoothstep(uReveal * 1.08, uReveal * 1.08 - 0.06, 1.0 - uv.y);
  gl_FragColor = vec4(col, 1.0) * mask;
}`;
