// One requestAnimationFrame loop. It reads scroll position and writes CSS custom
// properties. Every visual is a pure function of those properties, so scrolling back
// rewinds exactly. Every curve goes through smoothstep. Every element is computed on
// every frame (unchanged values are not rewritten), so nothing depends on scroll history.

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

const STAGGER = 0.07; // per line, in slide-progress units

// Viewport top of an element, ignoring its own transform (which is scroll-driven and
// would otherwise feed back into the measurement).
function layoutTop(el) {
  const parent = el.offsetParent;
  const base = parent ? parent.getBoundingClientRect().top + parent.clientTop : -window.scrollY;
  return base + el.offsetTop;
}

function setVar(el, name, value) {
  const v = typeof value === 'number' ? value.toFixed(4) : value;
  const cache = el.__vars || (el.__vars = {});
  if (cache[name] === v) return;
  cache[name] = v;
  el.style.setProperty(name, v);
}

// data-ph="a,b" fades in over [a,b]; "a,b,c,d" also fades out over [c,d].
function phase(spec, q) {
  const [a, b, c, d] = spec;
  const inn = smoothstep(a, b, q);
  return c === undefined ? inn : inn * (1 - smoothstep(c, d, q));
}

function parsePhases(root) {
  return [...root.querySelectorAll('[data-ph]')].map((el) => ({
    el,
    spec: el.dataset.ph.split(',').map(Number),
  }));
}

function collect() {
  return {
    scrollies: [...document.querySelectorAll('[data-scrolly]')].map((sec) => ({
      sec,
      steps: sec.querySelector('[data-steps]'),
      stepPh: sec.querySelector('[data-steps]') ? parsePhases(sec.querySelector('[data-steps]')) : [],
      slides: [...sec.querySelectorAll('[data-slide]')].map((el) => ({
        el,
        lines: [...el.querySelectorAll('[data-line]')],
        ph: parsePhases(el),
        step: el.dataset.step === undefined ? -1 : Number(el.dataset.step),
      })),
    })),
    reveals: [...document.querySelectorAll('[data-reveal]')].map((el) => ({
      el,
      lines: [...el.querySelectorAll('[data-line]')],
    })),
    headings: [...document.querySelectorAll('[data-handoff]')],
    chapters: [...document.querySelectorAll('[data-chapter]')],
    stepCount: document.querySelectorAll('[data-step]').length || 1,
  };
}

function writeLines(lines, inAt, outAt, t) {
  lines.forEach((line, j) => {
    const d = j * STAGGER;
    const inn = inAt ? smoothstep(inAt[0] + d, inAt[1] + d, t) : 1;
    const out = outAt ? smoothstep(outAt[0] + d * 0.5, outAt[1] + d * 0.5, t) : 0;
    setVar(line, '--lo', inn * (1 - out));
    setVar(line, '--ly', `${((1 - inn) * 18 - out * 18).toFixed(2)}px`);
  });
}

function writeSteps(el, k, progress, n) {
  for (let j = 0; j < n; j++) {
    setVar(el, `--s${j}`, j < k ? 1 : j === k ? progress : 0);
  }
}

function frame(nodes, mode) {
  const vh = window.innerHeight;
  const root = document.documentElement;
  if (root.dataset.mode !== mode) root.dataset.mode = mode;

  if (mode === 'static') {
    nodes.scrollies.forEach(({ sec, steps, stepPh, slides }) => {
      setVar(sec, '--p', 1);
      if (steps) {
        writeSteps(steps, nodes.stepCount, 1, nodes.stepCount);
        stepPh.forEach(({ el }) => setVar(el, '--e', 1));
      }
      slides.forEach(({ el, lines, ph, step }) => {
        setVar(el, '--o', 1);
        setVar(el, '--t', 1);
        lines.forEach((l) => { setVar(l, '--lo', 1); setVar(l, '--ly', '0px'); });
        ph.forEach(({ el: p }) => setVar(p, '--e', 1));
        if (step >= 0) writeSteps(el, step, 1, nodes.stepCount);
      });
    });
    nodes.reveals.forEach(({ el, lines }) => {
      setVar(el, '--t', 1);
      lines.forEach((l) => { setVar(l, '--lo', 1); setVar(l, '--ly', '0px'); });
    });
    nodes.headings.forEach((h) => { setVar(h, '--h', 1); setVar(h, '--hb', 0); });
    nodes.chapters.forEach((c) => setVar(c, '--x', 0));
    return;
  }

  // Section hand-offs: the next heading sweeps in, the outgoing chapter fades back.
  nodes.headings.forEach((h) => {
    const r = h.getBoundingClientRect();
    const x = smoothstep(0, 1, (vh - r.top) / (vh * 0.6));
    setVar(h, '--h', x);
    setVar(h, '--hb', 4 * x * (1 - x));
  });
  nodes.chapters.forEach((c) => {
    const next = c.nextElementSibling;
    if (!next) return setVar(c, '--x', 0);
    const top = next.getBoundingClientRect().top;
    setVar(c, '--x', smoothstep(0, 1, (vh - top) / (vh * 0.75)));
  });

  // Reveals that play as they cross the viewport (all non-static modes).
  nodes.reveals.forEach(({ el, lines }) => {
    const top = layoutTop(el);
    const c = (vh - top) / (vh * 0.7);
    setVar(el, '--t', smoothstep(0, 0.5, c));
    writeLines(lines, [0, 0.45], null, c);
  });

  if (mode === 'pinned') {
    nodes.scrollies.forEach(({ sec, steps, stepPh, slides }) => {
      const r = sec.getBoundingClientRect();
      const len = r.height - vh;
      if (len <= 0) return;
      const raw = -r.top / len; // negative while the section approaches
      const n = slides.length;
      setVar(sec, '--p', clamp(raw));

      slides.forEach(({ el, lines, ph }, i) => {
        const t = raw * n - i;
        const inAt = i === 0 ? [-1.1, -0.25] : [0.02, 0.3];
        const outAt = i === n - 1 ? null : [0.72, 0.96];
        const inn = smoothstep(inAt[0], inAt[1], t);
        const out = outAt ? smoothstep(outAt[0], outAt[1], t) : 0;
        setVar(el, '--o', inn * (1 - out));
        setVar(el, '--t', inn);
        el.toggleAttribute('data-off', inn * (1 - out) < 0.01);
        writeLines(lines, inAt, outAt, t);
        const q = clamp(i === 0 ? t + 0.25 : t);
        ph.forEach(({ el: p, spec }) => setVar(p, '--e', phase(spec, q)));
      });

      if (steps) {
        for (let k = 0; k < n; k++) {
          const t = raw * n - k;
          setVar(steps, `--s${k}`, k === 0 ? smoothstep(-1.0, -0.2, t) : smoothstep(-0.05, 0.4, t));
        }
        stepPh.forEach(({ el: p, spec }) => setVar(p, '--e', phase(spec, clamp(raw))));
      }
    });
  } else {
    // Cards: each slide plays as it passes.
    nodes.scrollies.forEach(({ slides }) => {
      slides.forEach(({ el, lines, ph, step }) => {
        const top = layoutTop(el);
        const c = (vh - top) / (vh * 0.8);
        const inn = smoothstep(0, 0.45, c);
        setVar(el, '--o', inn);
        setVar(el, '--t', inn);
        el.removeAttribute('data-off');
        writeLines(lines, [0.05, 0.5], null, c);
        const q = clamp((c - 0.15) / 0.95);
        ph.forEach(({ el: p, spec }) => setVar(p, '--e', phase(spec, q)));
        // Start at 0.5 so the previous step's scene is already gone: each card shows only its own.
        if (step >= 0) writeSteps(el, step, 0.5 + 0.5 * smoothstep(0.15, 0.85, c), nodes.stepCount);
      });
    });
  }
}

export function startScroll() {
  const mqPhone = window.matchMedia('(max-width: 759px)');
  const mqStill = window.matchMedia('(prefers-reduced-motion: reduce)');
  let nodes = collect();
  let raf = 0;

  const mode = () => (mqStill.matches ? 'static' : mqPhone.matches ? 'cards' : 'pinned');
  const tick = () => { raf = 0; frame(nodes, mode()); };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const refresh = () => { nodes = collect(); schedule(); };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  mqPhone.addEventListener('change', refresh);
  mqStill.addEventListener('change', refresh);
  schedule();

  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    mqPhone.removeEventListener('change', refresh);
    mqStill.removeEventListener('change', refresh);
    if (raf) cancelAnimationFrame(raf);
  };
}
