"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SRC = "/illustration/sitting.webp";
const IMG_W = 530;
const IMG_H = 686;
const PAD = 1.3; // the plane is larger than the picture so the blur has room to spread
const MAX_BLUR = 0.06; // in texture UV units

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

// Golden-angle disc blur: 32 taps spread over a disc, reading a mip level that
// matches the radius so a big blur stays smooth. The texture is premultiplied.
const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D map;
  uniform float blur, texW, aspect;
  vec4 tap(vec2 p, float b) {
    vec2 m = step(0.0, p) * step(p, vec2(1.0));
    return texture2D(map, clamp(p, 0.0, 1.0), b) * m.x * m.y;
  }
  void main() {
    vec2 p = (vUv - 0.5) * ${PAD.toFixed(2)} + 0.5;
    if (blur < 0.0006) { gl_FragColor = tap(p, 0.0); return; }
    float bias = log2(1.0 + blur * texW * 0.35);
    vec4 c = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / 32.0) * blur;
      float a = fi * 2.39996;
      c += tap(p + vec2(cos(a), sin(a) * aspect) * r, bias);
    }
    gl_FragColor = c / 32.0;
  }
`;

const shadowFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float blur;
  void main() {
    float d = length((vUv - 0.5) * 2.0);
    float a = 0.28 * (1.0 - smoothstep(0.1, min(0.98, 0.7 + blur * 6.0), d));
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
  }
`;

/**
 * The seated illustration drawn on a WebGL plane: it comes into focus when the
 * intro lifts, tilts toward the pointer and blurs again as you scroll away.
 * Without WebGL, the still image underneath stays.
 */
export function HeroFigure({ alt }: { alt: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const tex = await new THREE.TextureLoader().loadAsync(SRC);
      if (cancelled) {
        renderer.dispose();
        tex.dispose();
        return;
      }
      tex.premultiplyAlpha = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      tex.needsUpdate = true;

      const A = IMG_H / IMG_W;
      const H = 2;
      const W = H / A;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        uniforms: { map: { value: tex }, blur: { value: 0 }, texW: { value: IMG_W }, aspect: { value: 1 / A } },
        vertexShader: vertex,
        fragmentShader: fragment,
      });
      const card = new THREE.Mesh(new THREE.PlaneGeometry(W * PAD, H * PAD), mat);
      card.position.y = H / 2; // pivot at the feet
      card.renderOrder = 1;
      const pivot = new THREE.Group();
      pivot.position.y = -H / 2;
      pivot.add(card);
      scene.add(pivot);

      const smat = new THREE.ShaderMaterial({
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        uniforms: { blur: { value: 0 } },
        vertexShader: vertex,
        fragmentShader: shadowFragment,
      });
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.25, 0.5), smat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, -H / 2 + 0.02, 0.05);
      shadow.renderOrder = -1;
      scene.add(shadow);

      const fit = () => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const t = Math.tan(THREE.MathUtils.degToRad(15));
        camera.position.set(0, 0.12, Math.max((H * 0.56) / t, (W * 0.56) / (t * camera.aspect)));
        camera.lookAt(0, 0, 0);
      };
      const resizeObs = new ResizeObserver(fit);
      resizeObs.observe(stage);
      fit();

      // Intro coordination: blurred while the intro plays, then ease into focus.
      let introBlur = document.documentElement.dataset.intro === "play" ? 1 : 0;
      let focusFrom = 0;
      const onStart = () => { introBlur = 1; focusFrom = 0; };
      const onDone = () => { introBlur = 1; focusFrom = performance.now(); };
      window.addEventListener("intro:start", onStart);
      window.addEventListener("intro:done", onDone);

      let tx = 0, ty = 0, rx = 0, ry = 0;
      const onMove = (e: PointerEvent) => {
        const b = stage.getBoundingClientRect();
        tx = ((e.clientX - b.left) / b.width - 0.5) * 0.5;
        ty = ((e.clientY - b.top) / b.height - 0.5) * 0.18;
      };
      const onLeave = () => { tx = 0; ty = 0; };
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);

      let raf = 0;
      let visible = true;
      const loop = (now: number) => {
        raf = 0;
        if (focusFrom) {
          const k = Math.min(1, Math.max(0, (now - focusFrom) / 2600));
          introBlur = (1 - k) ** 1.6;
          if (k >= 1) focusFrom = 0;
        }
        const rect = stage.getBoundingClientRect();
        const away = Math.min(1, Math.max(0, -rect.top / rect.height));
        const b = Math.max(introBlur, away * 0.7) * MAX_BLUR;
        mat.uniforms.blur.value = b;
        smat.uniforms.blur.value = b;
        ry += ((reduce ? 0 : tx) - ry) * 0.08;
        rx += ((reduce ? 0 : ty) - rx) * 0.08;
        pivot.rotation.set(rx, ry, 0);
        renderer.render(scene, camera);
        if (visible) raf = requestAnimationFrame(loop);
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      });
      io.observe(stage);
      raf = requestAnimationFrame(loop);
      stage.setAttribute("data-gl", "");

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        resizeObs.disconnect();
        window.removeEventListener("intro:start", onStart);
        window.removeEventListener("intro:done", onDone);
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
        stage.removeAttribute("data-gl");
        card.geometry.dispose();
        shadow.geometry.dispose();
        mat.dispose();
        smat.dispose();
        tex.dispose();
        renderer.dispose();
      };
    })().catch((err) => {
      console.warn("Hero: WebGL unavailable, showing the still image.", err);
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={stageRef} className="hero-stage relative h-[clamp(340px,56svh,640px)] lg:h-[clamp(420px,68svh,720px)]">
      <Image
        className="hero-still absolute inset-0 size-full object-contain object-bottom transition-opacity duration-300"
        src={SRC}
        alt={alt}
        width={IMG_W}
        height={IMG_H}
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 1024px) 80vw, 40vw"
      />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  );
}
