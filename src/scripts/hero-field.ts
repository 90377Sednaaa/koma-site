/* The hero's one effect: a slow, domain-warped noise field sitting behind the
   phone stage. Three rules keep it cheap and honest:

   1. It renders at device pixel ratio 1. The field is soft by definition, so
      sharpness buys nothing and pixels cost everything.
   2. It only draws while the hero is on screen and the tab is visible.
   3. It never mounts under reduced motion, Save-Data, or without WebGL. The CSS
      gradient in .hero-field__glow stays as the fallback, so the hero is never
      empty and never depends on this file.

   The canvas is decoration: aria-hidden, pointer-events none, no focus target. */

export interface FieldHandle {
  setPaused(paused: boolean): void;
  destroy(): void;
}

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;

uniform vec2 uRes;
uniform vec2 uPtr;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.018;

  vec2 q = vec2(
    fbm(p * 1.7 + t),
    fbm(p * 1.7 + vec2(4.7, 2.3) - t)
  );
  float f = fbm(p * 2.1 + q * 1.15 + uPtr * 0.06);
  float d = smoothstep(0.18, 0.92, f);

  vec2 c = p - vec2(0.30, 0.02);
  float mask = 1.0 - smoothstep(0.12, 0.92, length(c * vec2(1.15, 1.0)));

  float a = mask * (0.075 + 0.21 * d);
  vec3 tint = mix(vec3(0.30, 0.21, 0.62), vec3(0.49, 0.30, 1.0), d);
  vec3 rgb = tint * a;

  rgb += (hash(gl_FragCoord.xy) - 0.5) * 0.008;

  gl_FragColor = vec4(rgb, a);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function mountHeroField(host: HTMLElement, hero: HTMLElement): FieldHandle | null {
  if (typeof WebGLRenderingContext === 'undefined') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return null;

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-field__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });

  if (!gl) {
    canvas.remove();
    return null;
  }

  const vertex = compile(gl, gl.VERTEX_SHADER, VERT);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const program = gl.createProgram();

  if (!vertex || !fragment || !program) {
    canvas.remove();
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.remove();
    return null;
  }

  gl.useProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'uRes');
  const uPtr = gl.getUniformLocation(program, 'uPtr');
  const uTime = gl.getUniformLocation(program, 'uTime');

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let frame = 0;
  let time = 0;
  let last = performance.now();
  let visible = true;
  let paused = false;
  let destroyed = false;

  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const resize = () => {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1);
    let width = Math.max(1, Math.round(rect.width * dpr));
    let height = Math.max(1, Math.round(rect.height * dpr));

    /* A soft field does not need more than ~1.6M pixels; beyond that the
       fragment cost is paid for detail nobody can see. */
    const budget = 1_600_000;
    if (width * height > budget) {
      const scale = Math.sqrt(budget / (width * height));
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uRes, width, height);
  };

  const draw = (now: number) => {
    frame = 0;
    if (destroyed || paused || !visible || document.hidden) return;

    const delta = Math.min(64, now - last);
    last = now;
    time += delta / 1000;

    pointerX += (targetX - pointerX) * 0.06;
    pointerY += (targetY - pointerY) * 0.06;

    gl.uniform1f(uTime, time);
    gl.uniform2f(uPtr, pointerX, pointerY);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    frame = requestAnimationFrame(draw);
  };

  const schedule = () => {
    if (frame || destroyed || paused || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const onVisibility = () => {
    if (document.hidden) return;
    schedule();
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    },
    { rootMargin: '120px 0px' },
  );

  const resizeObserver = new ResizeObserver(resize);

  resize();
  observer.observe(host);
  resizeObserver.observe(host);
  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  gl.uniform1f(uTime, 0);
  gl.uniform2f(uPtr, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  schedule();

  return {
    setPaused(next: boolean) {
      paused = next;
      if (!paused) schedule();
    },
    destroy() {
      destroyed = true;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      resizeObserver.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    },
  };
}
