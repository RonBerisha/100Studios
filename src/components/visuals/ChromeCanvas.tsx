"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ChromeArcs } from "@/components/visuals/ChromeArcs";

/**
 * Liquid-chrome ribbons rendered with a tiny raw-WebGL fragment shader (no 3D library).
 * - Each ribbon is a tapered arc whose surface normal twists over time; the normal is
 *   reflected into a monochrome "studio" environment of soft-box and strip lights.
 * - Pauses when off-screen or when the tab is hidden; caps device pixel ratio.
 * - Reduced motion: renders a single still frame.
 * - No WebGL, or software-rendered WebGL: falls back to a static SVG arc.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScale;
uniform vec2 uOffset;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float env(vec3 r) {
  float t = uTime;
  float y = r.y + uMouse.y * 0.10;
  float x = r.x + uMouse.x * 0.14;
  float s = 0.0;
  s += smoothstep(0.38, 0.98, y) * 0.85;                                         // overhead softbox
  s += 1.15 * exp(-pow((y - 0.16 - 0.12 * sin(t * 0.27)) * 10.0, 2.0));          // key strip
  s += 0.80 * exp(-pow((x + 0.42 + 0.22 * sin(t * 0.19 + 1.3)) * 8.0, 2.0))
            * smoothstep(-0.3, 0.5, y);                                          // vertical strip
  s += 0.50 * exp(-pow((y + 0.30 + 0.08 * cos(t * 0.33)) * 16.0, 2.0));          // thin low strip
  s += 0.14 * exp(-pow(y * 3.0, 2.0));                                           // horizon glow
  s *= mix(0.06, 1.0, smoothstep(-0.9, 0.0, y));                                 // dark floor
  return s;
}

vec2 ribbon(vec2 p, vec2 c, float R, float w, float a0, float a1, float twist, float phase, float speed) {
  vec2 q = p - c;
  float ang = atan(q.y, q.x);
  float rad = length(q);
  float t = uTime * speed;
  float Rw = R + 0.028 * sin(ang * 2.5 + t + phase) + 0.012 * sin(ang * 6.0 - t * 1.3 + phase);
  float taper = smoothstep(a0, a0 + 0.42, ang) * (1.0 - smoothstep(a1 - 0.42, a1, ang));
  float ww = w * (0.18 + 0.82 * taper) * (0.82 + 0.18 * sin(ang * 3.0 + t * 0.7 + phase));
  float d = (rad - Rw) / ww;
  float px = (2.0 / uRes.y) / (uScale * ww);
  float alpha = (1.0 - smoothstep(1.0 - px, 1.0 + px, abs(d))) * smoothstep(0.0, 0.1, taper);
  if (alpha <= 0.0) return vec2(0.0);
  vec2 er = q / max(rad, 1e-4);
  float theta = d * 0.95 + twist * sin(ang * 1.7 - t * 0.6 + phase);
  vec3 n = normalize(vec3(er * sin(theta), cos(theta)));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float col = env(r);
  float fres = pow(1.0 - abs(n.z), 3.0);
  col = col * 1.05 + fres * 0.6;
  float edge = smoothstep(0.8, 1.0, abs(d));
  col += edge * 0.5 * (0.55 + 0.45 * sin(ang * 4.0 - t + phase));
  col *= 0.5 + 0.5 * smoothstep(-1.0, 0.6, d);
  return vec2(col, alpha);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - 0.5 * uRes) / (0.5 * uRes.y);
  p = (p - uOffset) / uScale;
  p += uMouse * 0.035;

  vec2 g = p - vec2(0.55, -0.15);
  float col = 0.055 * exp(-dot(g, g) * 0.7);

  vec2 r1 = ribbon(p, vec2(1.95, -1.65), 2.10, 0.10, 1.62, 3.08, 0.9, 0.0, 0.35);
  col = mix(col, r1.x * 0.6, r1.y);
  vec2 r2 = ribbon(p, vec2(2.15, -1.30), 1.72, 0.17, 1.68, 3.12, 1.1, 2.0, 0.45);
  col = mix(col, r2.x, r2.y);
  vec2 r3 = ribbon(p, vec2(2.60, -2.25), 2.30, 0.045, 1.72, 3.02, 0.7, 4.0, 0.55);
  col = mix(col, r3.x * 0.9, r3.y);

  vec3 c = vec3(col) * vec3(0.965, 0.978, 1.0);
  c += (hash(frag + fract(uTime * 7.0)) - 0.5) * 0.022;
  gl_FragColor = vec4(c, 1.0);
}
`;

function makeShader(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}

export function ChromeCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Defer WebGL until the page has loaded and the main thread is idle, so the
    // scene never competes with first paint or hydration.
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const init = () => {
      if (!cancelled) cleanup = setupChrome(canvas, () => setFailed(true), () => setReady(true));
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(init, { timeout: 1500 });
      else timeoutId = globalThis.setTimeout(init, 200) as unknown as number;
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, []);


  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {failed ? (
        <ChromeArcs className="size-full" />
      ) : (
        <canvas
          ref={canvasRef}
          className={cn("size-full transition-opacity duration-[1600ms] ease-out", ready ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  );
}

function setupChrome(
  canvas: HTMLCanvasElement,
  onFail: () => void,
  onReady: () => void,
): (() => void) | undefined {
  // failIfMajorPerformanceCaveat: no context when WebGL would be software-rendered.
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) {
    onFail();
    return;
  }
  // Some browsers still hand out a software context; use the static fallback there too.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
    onFail();
    return;
  }

  // Compile/link without blocking: with KHR_parallel_shader_compile the driver works off-thread
  // and we poll for completion (ANGLE/D3D11 on Windows can otherwise stall the main thread).
  const program = gl.createProgram()!;
  const vs = makeShader(gl, gl.VERTEX_SHADER, VERT);
  const fs = makeShader(gl, gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");

  let disposed = false;
  let pollId: ReturnType<typeof setTimeout> | undefined;
  let teardown: (() => void) | undefined;
  const poll = () => {
    if (disposed) return;
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      pollId = setTimeout(poll, 50);
      return;
    }
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      onFail();
      return;
    }
    teardown = run(gl, canvas, program, onFail, onReady);
  };
  poll();

  return () => {
    disposed = true;
    if (pollId) clearTimeout(pollId);
    teardown?.();
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}

function run(
  gl: WebGLRenderingContext,
  canvas: HTMLCanvasElement,
  program: WebGLProgram,
  onFail: () => void,
  onReady: () => void,
): () => void {
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uMouse = gl.getUniformLocation(program, "uMouse");
  const uScale = gl.getUniformLocation(program, "uScale");
  const uOffset = gl.getUniformLocation(program, "uOffset");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let visible = true;
  let running = false;
  let start = performance.now();
  let elapsed = 6; // start mid-motion so the first frame is already composed

  // Adaptive quality: render scale drops (then frame rate is capped) if the device can't keep up.
  let quality = window.innerWidth < 768 ? 0.85 : 1;
  let fpsCap = 0;
  let lastDraw = 0;
  const samples: number[] = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5) * quality;
    const { clientWidth: w, clientHeight: h } = canvas;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    const aspect = w / Math.max(h, 1);
    // Composition: arcs sweep in from bottom-right on wide screens, sit lower on narrow ones.
    if (aspect < 0.8) {
      gl.uniform1f(uScale, 0.78);
      gl.uniform2f(uOffset, -0.32, -0.22);
    } else if (aspect < 1.3) {
      gl.uniform1f(uScale, 0.8);
      gl.uniform2f(uOffset, 0.05, -0.3);
    } else {
      gl.uniform1f(uScale, 1);
      gl.uniform2f(uOffset, 0.1, -0.05);
    }
  };

  const draw = () => {
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number) => {
    const dt = now - start;
    elapsed += dt / 1000;
    start = now;
    if (!fpsCap && samples.length < 60) {
      samples.push(dt);
      if (samples.length === 60) {
        const median = [...samples].sort((a, b) => a - b)[30];
        // 40ms ≈ 25fps — below the 30fps cap some browsers apply (low-power mode, background tabs).
        if (median > 40) {
          if (quality > 0.55) {
            quality = Math.max(0.5, quality * 0.7);
            resize();
            samples.length = 0;
          } else {
            fpsCap = 30;
          }
        }
      }
    }
    if (fpsCap && now - lastDraw < 1000 / fpsCap - 2) {
      raf = requestAnimationFrame(loop);
      return;
    }
    lastDraw = now;
    draw();
    raf = requestAnimationFrame(loop);
  };

  const play = () => {
    if (running || reduce || !visible || document.hidden) return;
    running = true;
    start = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  resize();
  draw();
  onReady();
  play();

  const ro = new ResizeObserver(() => {
    resize();
    if (!running) draw();
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
    else pause();
  });
  io.observe(canvas);

  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVis);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const onLost = (e: Event) => {
    e.preventDefault();
    pause();
    onFail();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    pause();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("webglcontextlost", onLost);
    gl.deleteBuffer(buf);
  };
}
