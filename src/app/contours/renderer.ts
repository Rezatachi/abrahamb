import * as THREE from "three";
import { pointOnSection } from "./shape";

function sections(count: number, samples: number) {
  const positions: number[] = [];
  const edges: number[] = [];
  const indices: number[] = [];
  for (let n = 0; n < count; n++) {
    const t = n / (count - 1);
    const ring = Array.from({ length: samples }, (_, k) =>
      pointOnSection(t, (2 * Math.PI * k) / samples),
    );
    const base = positions.length / 3;
    positions.push(
      ...[0, 1].map(
        (axis) => ring.reduce((sum, p) => sum + p[axis], 0) / samples,
      ),
      t,
    );
    edges.push(0);
    ring.forEach(([x, y], k) => {
      positions.push(x, y, t);
      edges.push(1);
      indices.push(base, base + k + 1, base + ((k + 1) % samples) + 1);
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("rim", new THREE.Float32BufferAttribute(edges, 1));
  geometry.setIndex(indices);
  return geometry;
}

export function mountField(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement!;
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setClearColor(0, 0);
  const small = window.innerWidth < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.35 : 1.75));
  const geometry = sections(small ? 52 : 76, small ? 72 : 112);
  const uniforms = {
    scale: { value: new THREE.Vector2() },
    time: { value: 0 },
    pointer: { value: new THREE.Vector2(3, 3) },
    influence: { value: 0 },
    ink: { value: new THREE.Color() },
    paper: { value: new THREE.Color() },
    wire: { value: 0 },
    pixelRatio: { value: renderer.getPixelRatio() },
    selection: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: `
      attribute float rim;
      uniform vec2 scale, pointer;
      uniform float time, influence, selection;
      varying float edge, band;
      void main(){
        vec2 p = position.xy;
        float t = position.z;
        // Each cross-section turns on its own axis as a wave travels down the sleeve.
        vec2 spine = vec2(-1.26 + 2.06*t, 0.84*(0.42*sin(t*6.283-0.9) + 0.52*t + 0.17));
        float roll = 0.24*sin(time + 4.8*t) + 0.10*sin(0.59*time - 6.0*t);
        float c = cos(roll), s = sin(roll);
        p = spine + mat2(c,s,-s,c)*(p-spine);
        p.y += 0.105*sin(5.6*t + time);
        p.x += 0.065*sin(0.72*time + 4.0*t);
        band = t;
        p.y += selection * 0.10 * sin(5.0*t + p.x);
        vec2 delta = p - pointer;
        p += delta * exp(-4.0*dot(delta,delta)) * influence * 0.30;
        edge = rim;
        gl_Position = vec4(p*scale, 0.7-t*1.4, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 ink, paper;
      uniform float pixelRatio, time, influence, wire;
      varying float edge, band;
      void main(){
        float distanceToRim = (1.0-edge)/max(fwidth(edge),0.00001);
        float stroke = 1.0-smoothstep(0.15, 1.30*pixelRatio, distanceToRim);
        if(wire > 0.5 && distanceToRim > 1.05*pixelRatio) discard;
        float sweep = pow(0.5 + 0.5*cos(band*7.0-time*0.78), 5.0);
        float halo = exp(-0.32*distanceToRim/pixelRatio)*sweep;
        vec3 accent = mix(ink, vec3(0.30,0.63,0.82), sweep*0.63);
        vec3 base = mix(paper, accent, halo*(0.19+0.10*influence));
        gl_FragColor = vec4(mix(base,accent,stroke),1.0);
      }`,
  });
  const scene = new THREE.Scene();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const camera = new THREE.Camera();
  const target = new THREE.Vector2();
  let selected = 0;
  let strength = 0,
    visible = true,
    lost = false,
    frame = 0,
    last = 0;
  const active = () => !document.hidden && visible && !lost;
  const moving = () =>
    active() && document.documentElement.dataset.paused !== "true";
  function draw() {
    if (!active()) return;
    renderer.render(scene, camera);
    if (!canvas.hasAttribute("data-ready")) canvas.dataset.ready = "";
  }
  function tick(stamp: number) {
    frame = 0;
    if (!moving()) return;
    const dt = Math.min((stamp - last) / 1000, 0.08);

    last = stamp;
    uniforms.time.value += dt * 0.61;
    const damping = 1 - Math.exp(-dt * 6);
    uniforms.selection.value += (selected - uniforms.selection.value) * damping;
    uniforms.pointer.value.lerp(target, damping);
    uniforms.influence.value += (strength - uniforms.influence.value) * damping;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    uniforms.wire.value =
      canvas.closest("figure")?.dataset.wire === "true" ? 1 : 0;
    const sample = host.querySelector("svg")!;
    const css = getComputedStyle(sample);
    uniforms.ink.value.set(css.stroke).convertLinearToSRGB();
    uniforms.paper.value.set(css.fill).convertLinearToSRGB();
    draw();
    last = performance.now();
    if (moving()) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const unit = Math.min(width / 3.94, height / 2.28);
    uniforms.scale.value.set((2 * unit) / width, (2 * unit) / height);
    sync();
  }
  function move(e: PointerEvent) {
    if (!moving() || e.pointerType === "touch") return;
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height;
    strength = +(x >= 0 && x <= 1 && y >= 0 && y <= 1);
    target.set(
      (2 * x - 1) / uniforms.scale.value.x,
      (1 - 2 * y) / uniforms.scale.value.y,
    );
  }
  function selectWork() {
    selected = document.querySelector(
      ".work-item:hover, .work-item:focus-within",
    )
      ? 1
      : 0;
  }
  function onLost(e: Event) {
    e.preventDefault();
    lost = true;
    delete canvas.dataset.ready;
    cancelAnimationFrame(frame);
  }
  function onRestore() {
    lost = false;
    resize();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(host);
  const mutations = new MutationObserver(sync);
  mutations.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-paused"],
  });
  const study = canvas.closest("figure");
  if (study)
    mutations.observe(study, {
      attributes: true,
      attributeFilter: ["data-wire"],
    });
  const theme = matchMedia("(prefers-color-scheme: dark)");
  theme.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("focusin", selectWork);
  document.addEventListener("pointerover", selectWork);
  window.addEventListener("pointermove", move, { passive: true });
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestore);
  resize();
  return () => {
    observer.disconnect();
    intersection.disconnect();
    mutations.disconnect();
    theme.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    document.removeEventListener("focusin", selectWork);
    document.removeEventListener("pointerover", selectWork);
    window.removeEventListener("pointermove", move);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", onRestore);
    cancelAnimationFrame(frame);
    renderer.clear();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    delete canvas.dataset.ready;
  };
}
