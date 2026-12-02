import { useId } from 'react';

// Every picture is a pure function of the CSS variable --e (0..1), which the scroll
// engine writes onto each element carrying data-ph. No timers, no state.

const E = 'var(--e, 1)';

// Fade in (and optionally move / scale) over a phase.
function fx(ph, { x = 0, y = 0, s = null, o = true, origin = 'center' } = {}) {
  const parts = [];
  if (x || y) parts.push(`translate(calc((1 - ${E}) * ${x}px), calc((1 - ${E}) * ${y}px))`);
  if (s !== null) parts.push(`scale(calc(${s} + (1 - ${s}) * ${E}))`);
  return {
    'data-ph': ph,
    style: {
      opacity: o ? E : undefined,
      transform: parts.length ? parts.join(' ') : undefined,
      transformBox: 'fill-box',
      transformOrigin: origin,
    },
  };
}

// Inverse: fades out over a phase.
const fxOut = (ph) => ({ 'data-ph': ph, style: { opacity: `calc(1 - ${E})` } });

// Draw a stroke over a phase (needs pathLength="100").
const draw = (ph) => ({
  'data-ph': ph,
  pathLength: 100,
  style: { strokeDasharray: 100, strokeDashoffset: `calc((1 - ${E}) * 100)` },
});

function Svg({ children, viewBox = '0 0 400 300' }) {
  return (
    <svg viewBox={viewBox} className="pic-svg" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const Star = ({ cx, cy, r = 22 }) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} />;
};

/* ---------- Info Edge ---------- */

// Odometer: a fixed prefix, then the last digit rolls up from `from` to `to`.
function Roll({ id, x, y, prefix, from, to, suffix = '', ph }) {
  const ghost = <tspan opacity="0">{prefix}</tspan>;
  return (
    <g>
      <defs><clipPath id={id}><rect x={x - 10} y={y - 52} width="400" height="66" /></clipPath></defs>
      <text x={x} y={y} className="tx-big">{prefix}<tspan opacity="0">{from}</tspan>{suffix}</text>
      <g clipPath={`url(#${id})`}>
        <g data-ph={ph} style={{ transform: `translateY(calc(${E} * -80px))` }}>
          <text x={x} y={y} className="tx-big">{ghost}{from}</text>
        </g>
        <g data-ph={ph} style={{ transform: `translateY(calc((1 - ${E}) * 80px))` }}>
          <text x={x} y={y} className="tx-big acc">{ghost}{to}</text>
        </g>
      </g>
    </g>
  );
}

function Rating() {
  const id = useId().replace(/:/g, '');
  const stars = [80, 140, 200, 260, 320];
  return (
    <Svg>
      <Roll id={`rr${id}`} x={40} y={96} prefix="4." from="5" to="7" ph="0.25,0.6" />
      <text x="196" y="72" className="tx-s mute">App Store rating</text>
      <text x="196" y="94" className="tx-s mute">Naukri Gulf, 1M+ users</text>
      <defs>
        <clipPath id={`st${id}`}>{stars.map((cx) => <Star key={cx} cx={cx} cy={180} />)}</clipPath>
      </defs>
      <g className="s-line" strokeWidth="1.5">{stars.map((cx) => <Star key={cx} cx={cx} cy={180} />)}</g>
      <g clipPath={`url(#st${id})`}>
        <rect x="58" y="150" width="284" height="60" className="f-acc"
          data-ph="0.25,0.6"
          style={{ transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(calc(0.9 + 0.04 * ${E}))` }} />
      </g>
      <text x="40" y="262" className="tx-s mute">Star fill to scale: 4.5 → 4.7 of 5</text>
    </Svg>
  );
}

function Crashes() {
  const id = useId().replace(/:/g, '');
  return (
    <Svg>
      <Roll id={`cr${id}`} x={40} y={96} prefix="99.9" from="7" to="9" suffix="%" ph="0.25,0.6" />
      <text x="40" y="132" className="tx-s mute">crash‑free sessions</text>
      <line x1="40" y1="168" x2="360" y2="168" className="s-line" />
      <text x="40" y="200" className="tx-s">Crashed sessions per 10,000</text>
      <circle cx="58" cy="238" r="11" className="f-acc" />
      <circle cx="92" cy="238" r="11" className="f-acc" {...fxOut('0.3,0.55')} />
      <circle cx="126" cy="238" r="11" className="f-acc" {...fxOut('0.35,0.62')} />
      <text x="160" y="243" className="tx-s mute" {...fxOut('0.3,0.55')}>about 3</text>
      <text x="160" y="243" className="tx-s mute" {...fx('0.4,0.65')}>about 1</text>
    </Svg>
  );
}

function Voice() {
  const h = [18, 34, 52, 30, 64, 80, 58, 76, 46, 62, 34, 24, 14];
  return (
    <Svg>
      <g>
        {h.map((v, i) => (
          <rect key={i} x={92 + i * 17} y={100 - v / 2} width="9" height={v} rx="4.5" className={i === 5 || i === 7 ? 'f-acc' : 'f-ink'}
            {...fx(`${(i * 0.025).toFixed(3)},${(0.22 + i * 0.025).toFixed(3)}`, { s: 0.15 })} />
        ))}
      </g>
      <g {...fx('0.45,0.75', { y: 16 })}>
        <rect x="50" y="178" width="300" height="48" rx="24" className="f-panel s-line" />
        <circle cx="80" cy="200" r="8" className="s-ink" strokeWidth="2" />
        <line x1="86" y1="206" x2="92" y2="212" className="s-ink" strokeWidth="2" strokeLinecap="round" />
        <rect x="108" y="196" width="150" height="9" rx="4.5" className="f-line" {...fx('0.6,0.85', { s: 0, origin: 'left' })} />
      </g>
      <text x="50" y="262" className="tx-s mute" {...fx('0.55,0.8')}>Voice → search, no tapping</text>
    </Svg>
  );
}

/* ---------- Apprunk ---------- */

function Mvvm() {
  const rows = [['View', 40], ['ViewModel', 122], ['Model', 204]];
  return (
    <Svg>
      {rows.map(([label, y], i) => (
        <g key={label} {...fx(`${i * 0.15},${0.3 + i * 0.15}`, { y: 14 })}>
          <rect x="100" y={y} width="200" height="54" rx="10" className={i === 1 ? 'f-acc-soft s-acc' : 'f-panel s-line'} strokeWidth="1.5" />
          <text x="200" y={y + 33} textAnchor="middle" className="tx-m">{label}</text>
        </g>
      ))}
      <path d="M200 96 V120 M200 178 V202" className="s-ink" strokeWidth="1.5" {...draw('0.45,0.8')} />
    </Svg>
  );
}

function Chat() {
  return (
    <Svg>
      <g {...fx('0,0.3', { y: 16 })}>
        <path d="M60 70 h190 a14 14 0 0 1 14 14 v38 a14 14 0 0 1 -14 14 h-160 l-20 18 v-18 h-10 a14 14 0 0 1 -14 -14 v-38 a14 14 0 0 1 14 -14 z" className="f-panel s-line" />
        <rect x="74" y="92" width="150" height="8" rx="4" className="f-line" />
        <rect x="74" y="108" width="100" height="8" rx="4" className="f-line" />
      </g>
      <g {...fx('0.25,0.55', { y: 16 })}>
        <path d="M150 176 h190 a14 14 0 0 1 14 14 v38 a14 14 0 0 1 -14 14 h-10 v18 l-20 -18 h-160 a14 14 0 0 1 -14 -14 v-38 a14 14 0 0 1 14 -14 z" className="f-ink" />
        <rect x="166" y="198" width="160" height="8" rx="4" className="f-bg" opacity=".6" />
        <rect x="166" y="214" width="110" height="8" rx="4" className="f-bg" opacity=".6" />
      </g>
      <path d="M330 40 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40 z" className="f-acc" {...fx('0.5,0.8', { s: 0.6 })} />
    </Svg>
  );
}

function Tests() {
  return (
    <Svg>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} {...fx(`${i * 0.1},${0.25 + i * 0.1}`, { x: -12 })}>
          <rect x="70" y={48 + i * 54} width="30" height="30" rx="7" className="f-panel s-line" strokeWidth="1.5" />
          <rect x="118" y={58 + i * 54} width={190 - i * 24} height="10" rx="5" className="f-line" />
          <path d={`M77 ${63 + i * 54} l7 7 l12 -14`} className="s-acc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            {...draw(`${0.35 + i * 0.12},${0.5 + i * 0.12}`)} />
        </g>
      ))}
    </Svg>
  );
}

/* ---------- Order animation (EditoriaListAnimationDemo) ---------- */

function Button() {
  return (
    <Svg>
      <text x="200" y="76" textAnchor="middle" className="tx-m" {...fx('0.78,0.94', { y: 16 })}>Thanks</text>
      <g data-ph="0,0.05,0.07,0.14" style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(calc(1 - 0.08 * ${E}))` }}>
        <rect x="50" y="100" width="300" height="64" rx="14" className="f-ink" />
        <rect x="50" y="100" width="300" height="64" rx="14" className="f-panel s-ink" strokeWidth="1.5"
          data-ph="0.06,0.3" style={{ transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(${E})` }} />
        <rect x="50" y="100" width="300" height="64" rx="14" className="f-ink"
          data-ph="0.6,0.78" style={{ transformBox: 'fill-box', transformOrigin: 'bottom', transform: `scaleY(${E})` }} />
        <text x="200" y="139" textAnchor="middle" className="tx-m on-ink" {...fxOut('0.08,0.2')}>Place order</text>
        <text x="200" y="139" textAnchor="middle" className="tx-m" {...fx('0.14,0.26')} data-ph="0.14,0.26,0.44,0.54">Order placed</text>
        <path d="M110 132 l8 8 l14 -16" className="s-acc" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
          data-ph="0.22,0.34,0.5,0.58" style={{ opacity: E, transform: `translateX(calc((1 - ${E}) * -14px))` }} />
        <text x="76" y="139" className="tx-m on-ink" {...fx('0.72,0.88', { x: 24 })}>Continue shopping</text>
        <path d="M318 122 l10 10 l-10 10" className="s-bg" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" {...fx('0.8,0.95', { x: -40, y: -20 })} />
      </g>
      <rect x="50" y="186" width="300" height="74" rx="12" className="f-line"
        data-ph="0.22,0.46" style={{ transformBox: 'fill-box', transformOrigin: 'top', transform: `scaleY(calc(1 - 0.55 * ${E}))`, opacity: `calc(1 - 0.6 * ${E})` }} />
    </Svg>
  );
}

function Timing() {
  // Timings from the repo README, in seconds. Scale: 1 s = 200 px.
  const X = (s) => 110 + s * 200;
  const rows = [
    ['Press', 0, 0.12],
    ['Wipe', 0, 0.6],
    ['Erase', 0.9, 1.02],
  ];
  return (
    <Svg>
      {[0, 0.5, 1].map((s) => (
        <g key={s}>
          <line x1={X(s)} y1="40" x2={X(s)} y2="232" className="s-line" />
          <text x={X(s)} y="258" textAnchor="middle" className="tx-s mute">{s}s</text>
        </g>
      ))}
      {rows.map(([label, a, b], i) => (
        <g key={label}>
          <text x="40" y={78 + i * 52} className="tx-s">{label}</text>
          <rect x={X(a)} y={62 + i * 52} width={(b - a) * 200} height="24" rx="6" className={i === 1 ? 'f-acc' : 'f-ink'}
            data-ph={`${a / 1.1},${b / 1.1}`} style={{ transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(${E})` }} />
        </g>
      ))}
      <text x="40" y="226" className="tx-s">Border</text>
      <path d={`M${X(0.25)} 206 l9 9 l-9 9 l-9 -9 z`} className="f-acc" {...fx('0.2,0.26')} />
      <line x1={X(0)} y1="34" x2={X(0)} y2="236" className="s-acc" strokeWidth="2"
        data-ph="0,1" style={{ transform: `translateX(calc(${E} * 220px))` }} />
    </Svg>
  );
}

function Arc() {
  const id = useId().replace(/:/g, '');
  return (
    <Svg>
      <rect x="50" y="160" width="300" height="64" rx="14" className="f-panel s-ink" strokeWidth="1.5" />
      <defs>
        <clipPath id={`er${id}`}>
          <rect x="140" y="170" width="140" height="44" data-ph="0.05,0.45"
            style={{ transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(calc(1 - ${E}))` }} />
        </clipPath>
      </defs>
      <text x="140" y="199" className="tx-m" clipPath={`url(#er${id})`}>Order placed</text>
      <g data-ph="0.05,0.45" style={{ transform: `translateX(calc(${E} * 68px))` }}>
        <path d="M110 192 l8 8 l14 -16" className="s-acc" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
          {...fxOut('0.48,0.58')} />
      </g>
      <path d="M330 60 Q 250 70 330 192" className="s-line" strokeDasharray="4 6" fill="none" {...fx('0.5,0.6')} />
      <g data-ph="0.55,0.95" style={{ opacity: `calc(${E} * 5)`, transform: `translate(calc(${E} * -6px), calc(${E} * 132px - 4 * 40px * ${E} * (1 - ${E})))` }}>
        <path d="M322 54 l10 10 l-10 10" className="s-acc" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <text x="50" y="262" className="tx-s mute">One character every 0.01 s, then the chevron’s arc</text>
    </Svg>
  );
}

/* ---------- Carousel (atlys-demo) ---------- */

function Tiles({ y = 90, size = 90, n = 6, x0 = 20 }) {
  return Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x0 + i * size} y={y} width={size} height={size} rx="12" className={i % 2 ? 'f-line' : 'f-clip'} />
  ));
}

function Pan() {
  const id = useId().replace(/:/g, '');
  return (
    <Svg>
      <line x1="200" y1="62" x2="200" y2="210" className="s-acc" strokeDasharray="4 5" />
      <defs><clipPath id={`pn${id}`}><rect x="20" y="80" width="360" height="110" /></clipPath></defs>
      <g clipPath={`url(#pn${id})`}>
        <g data-ph="0,1" style={{ transform: `translateX(calc(${E} * -90px))` }}>
          <Tiles x0={65} />
        </g>
      </g>
      <g data-ph="0,1" style={{ transform: `translateX(calc(${E} * -90px))` }}>
        <circle cx="290" cy="244" r="15" className="f-acc" opacity=".85" />
      </g>
      <text x="40" y="40" className="tx-s mute">Tiles touch, no gaps</text>
    </Svg>
  );
}

function Snap() {
  return (
    <Svg>
      <g data-ph="0.05,0.5" style={{ transform: `translateX(calc((1 - ${E}) * 38px))` }}>
        <rect x="20" y="105" width="90" height="90" rx="12" className="f-line" />
        <rect x="290" y="105" width="90" height="90" rx="12" className="f-line" />
        <rect x="110" y="105" width="45" height="90" className="f-clip" />
        <rect x="245" y="105" width="45" height="90" className="f-clip" />
        <rect x="155" y="105" width="90" height="90" rx="12" className="f-acc"
          data-ph="0.2,0.6" style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(calc(1 + 0.34 * ${E}))` }} />
      </g>
      <text x="200" y="262" textAnchor="middle" className="tx-s mute">Lift your finger: it snaps to the nearest tile</text>
    </Svg>
  );
}

function Extend() {
  return (
    <Svg>
      {[0, 1, 2].map((i) => <rect key={i} x={50 + i * 75} y="60" width="75" height="75" rx="10" className={i === 1 ? 'f-acc' : 'f-clip'} />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={50 + (i % 4) * 75} y="150" width="75" height="75" rx="10" className="s-line" strokeDasharray="5 5" fill="none" />
          <rect x={50 + (i % 4) * 75} y="150" width="75" height="75" rx="10" className="f-line" {...fx(`${0.15 + i * 0.12},${0.4 + i * 0.12}`, { s: 0.7 })} />
        </g>
      ))}
      <text x="50" y="40" className="tx-s mute">No third‑party libraries</text>
      <text x="50" y="262" className="tx-s mute" {...fx('0.6,0.85')}>+4 images, under 15 minutes</text>
    </Svg>
  );
}

/* ---------- ShaadiDemo ---------- */

function Card({ x, y, r = 0, children, cls = 'f-panel s-line' }) {
  return (
    <g transform={`rotate(${r} ${x + 70} ${y + 90})`}>
      <rect x={x} y={y} width="140" height="180" rx="16" className={cls} strokeWidth="1.5" />
      <circle cx={x + 70} cy={y + 62} r="28" className="f-line" />
      <rect x={x + 30} y={y + 112} width="80" height="9" rx="4.5" className="f-line" />
      <rect x={x + 44} y={y + 130} width="52" height="8" rx="4" className="f-line" />
      {children}
    </g>
  );
}

function Cards() {
  return (
    <Svg>
      <Card x={120} y={60} r={-6} />
      <Card x={130} y={56} r={3} />
      <g data-ph="0.3,0.8" style={{ transform: `translate(calc(${E} * 150px), calc(${E} * -10px)) rotate(calc(${E} * 14deg))`, transformBox: 'fill-box', transformOrigin: 'bottom center', opacity: `calc(1 - ${E} * 0.7)` }}>
        <Card x={130} y={52} />
      </g>
      <g {...fx('0.5,0.75', { s: 0.5 })}>
        <circle cx="330" cy="70" r="20" className="f-acc" />
        <path d="M320 70 l7 7 l13 -14" className="s-bg" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </Svg>
  );
}

function Flow() {
  const boxes = [['View', 30], ['ViewModel', 150], ['Service', 270]];
  return (
    <Svg>
      {boxes.map(([label, x], i) => (
        <g key={label} {...fx(`${i * 0.1},${0.25 + i * 0.1}`, { y: 12 })}>
          <rect x={x} y="120" width="100" height="56" rx="10" className={i === 1 ? 'f-acc-soft s-acc' : 'f-panel s-line'} strokeWidth="1.5" />
          <text x={x + 50} y="153" textAnchor="middle" className="tx-s">{label}</text>
        </g>
      ))}
      <path d="M80 112 C 80 70, 320 70, 320 112" className="s-ink" fill="none" strokeWidth="1.5" {...draw('0.35,0.65')} />
      <path d="M320 184 C 320 226, 80 226, 80 184" className="s-acc" fill="none" strokeWidth="1.5" {...draw('0.6,0.9')} />
      <text x="200" y="64" textAnchor="middle" className="tx-s mute" {...fx('0.45,0.65')}>async/await</text>
      <text x="200" y="246" textAnchor="middle" className="tx-s mute" {...fx('0.7,0.9')}>state flows one way</text>
    </Svg>
  );
}

function Offline() {
  return (
    <Svg>
      <rect x="70" y="40" width="120" height="220" rx="22" className="f-panel s-ink" strokeWidth="1.5" />
      <rect x="88" y="90" width="84" height="50" rx="8" className="f-line" />
      <rect x="88" y="150" width="84" height="50" rx="8" className="f-line" />
      <g {...fxOut('0.15,0.4')}>
        <path d="M110 70 a30 30 0 0 1 40 0 M118 77 a18 18 0 0 1 24 0" className="s-ink" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <line x1="112" y1="62" x2="148" y2="84" className="s-acc" strokeWidth="2.5" strokeLinecap="round" {...draw('0.3,0.5')} />
      <g>
        <ellipse cx="300" cy="96" rx="52" ry="14" className="f-panel s-line" />
        <path d="M248 96 v120 a52 14 0 0 0 104 0 v-120" className="f-panel s-line" />
        <rect x="249" y="130" width="102" height="90" className="f-acc-soft"
          data-ph="0.45,0.85" style={{ transformBox: 'fill-box', transformOrigin: 'bottom', transform: `scaleY(${E})` }} />
        <text x="300" y="250" textAnchor="middle" className="tx-s">Core Data</text>
      </g>
      <path d="M196 175 H240" className="s-acc" strokeWidth="1.5" {...draw('0.5,0.75')} />
    </Svg>
  );
}

/* ---------- Restaurant app ---------- */

function List() {
  return (
    <Svg>
      <rect x="120" y="20" width="160" height="260" rx="22" className="f-panel s-ink" strokeWidth="1.5" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} {...fx(`${i * 0.1},${0.3 + i * 0.1}`, { y: 14 })}>
          <rect x="136" y={56 + i * 54} width="38" height="38" rx="8" className={i === 0 ? 'f-acc' : 'f-line'} />
          <rect x="184" y={62 + i * 54} width="78" height="9" rx="4.5" className="f-ink" opacity=".75" />
          <rect x="184" y={78 + i * 54} width="52" height="8" rx="4" className="f-line" />
        </g>
      ))}
    </Svg>
  );
}

function Recycler() {
  const id = useId().replace(/:/g, '');
  return (
    <Svg>
      <defs><clipPath id={`rv${id}`}><rect x="110" y="40" width="180" height="220" rx="14" /></clipPath></defs>
      <rect x="110" y="40" width="180" height="220" rx="14" className="f-panel s-ink" strokeWidth="1.5" />
      <g clipPath={`url(#rv${id})`}>
        <g data-ph="0,1" style={{ transform: `translateY(calc(${E} * -110px))` }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x="126" y={54 + i * 55} width="148" height="42" rx="8" className={i === 0 || i === 4 ? 'f-acc-soft s-acc' : 'f-line'} />
            </g>
          ))}
        </g>
      </g>
      <path d="M306 70 C 350 70, 350 230, 306 230" className="s-acc" fill="none" strokeWidth="1.5" {...draw('0.3,0.8')} />
      <path d="M312 224 l-7 6 l8 5" className="s-acc" fill="none" strokeWidth="1.5" {...fx('0.75,0.85')} />
      <text x="318" y="284" className="tx-s mute" {...fx('0.6,0.85')}>reused</text>
    </Svg>
  );
}

function Storage() {
  return (
    <Svg>
      <g {...fx('0,0.3', { x: -12 })}>
        <path d="M60 120 a24 24 0 0 1 40 -16 a28 28 0 0 1 52 10 a20 20 0 0 1 -4 40 h-82 a18 18 0 0 1 -6 -34 z" className="f-panel s-line" strokeWidth="1.5" />
        <text x="100" y="180" textAnchor="middle" className="tx-s">Foursquare API</text>
      </g>
      <path d="M160 135 H230" className="s-ink" strokeWidth="1.5" {...draw('0.25,0.5')} />
      <text x="195" y="124" textAnchor="middle" className="tx-s mute" {...fx('0.3,0.5')}>Retrofit</text>
      <rect x="240" y="70" width="80" height="130" rx="16" className="f-panel s-ink" strokeWidth="1.5" {...fx('0.3,0.55')} />
      <path d="M280 205 V232" className="s-acc" strokeWidth="1.5" {...draw('0.55,0.75')} />
      <g {...fx('0.6,0.9', { y: 12 })}>
        <ellipse cx="280" cy="246" rx="36" ry="9" className="f-acc-soft s-acc" />
        <text x="330" y="252" className="tx-s">Room</text>
      </g>
    </Svg>
  );
}

/* ---------- Now (SiteRecon) ---------- */

// One scene per step, driven by --s0..--sN (0..1 each). Scene k fades out over the first
// half of step k+1 and scene k+1 fades in over its second half, so two never overlap.
// --q is the scene's own progress. Pure function of scroll.
const S = (k) => `var(--s${k}, 1)`;
const Q = 'var(--q)';
const scene = (k, last) => ({
  style: {
    '--q': `clamp(0, (${S(k)} - 0.5) * 2, 1)`,
    opacity: last ? Q : `calc(${Q} * clamp(0, 1 - ${S(k + 1)} * 2, 1))`,
    transform: `translateY(calc((1 - ${Q}) * 12px))`,
  },
});
const growX = { style: { transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(${Q})` } };
const drawQ = { pathLength: 100, style: { strokeDasharray: 100, strokeDashoffset: `calc((1 - ${Q}) * 100)` } };
// Appear once the scene's progress passes `at`.
const after = (at) => ({ style: { opacity: `clamp(0, (${Q} - ${at}) * 5, 1)` } });

export function NowVisual() {
  const N = 7; // last scene index
  return (
    <svg viewBox="0 0 400 300" className="pic-svg" aria-hidden="true" focusable="false">
      {/* 0 · Plato: SwiftUI over MVVM */}
      <g {...scene(0)}>
        <rect x="150" y="24" width="100" height="200" rx="18" className="f-panel s-ink" strokeWidth="2" />
        <rect x="164" y="50" width="72" height="8" rx="4" className="f-ink" />
        <rect x="164" y="68" width="72" height="44" rx="6" className="f-acc" {...growX} />
        <rect x="164" y="120" width="72" height="24" rx="6" className="f-line" />
        <rect x="164" y="152" width="48" height="8" rx="4" className="f-line" />
        <text x="200" y="250" textAnchor="middle" className="tx-s">SwiftUI · MVVM</text>
        <text x="200" y="272" textAnchor="middle" className="tx-s mute">Plato, property audits</text>
      </g>

      {/* 1 · Voice AI notes recorded with AVFoundation */}
      <g {...scene(1)}>
        {[16, 30, 46, 26, 58, 40, 64, 34, 50, 22, 36, 14].map((h, i) => (
          <rect key={i} x={44 + i * 13} y={120 - h / 2} width="7" height={h} rx="3.5" className={i % 3 === 1 ? 'f-acc' : 'f-ink'}
            {...after(i * 0.05)} />
        ))}
        <path d="M210 120 H236 M230 114 l6 6 l-6 6" className="s-ink" strokeWidth="1.5" fill="none" {...after(0.6)} />
        <g {...after(0.7)}>
          <rect x="246" y="92" width="120" height="56" rx="10" className="f-panel s-line" strokeWidth="1.5" />
          <rect x="258" y="106" width="80" height="7" rx="3.5" className="f-line" />
          <rect x="258" y="120" width="60" height="7" rx="3.5" className="f-line" />
        </g>
        <text x="44" y="230" className="tx-s">Voice → note</text>
        <text x="44" y="252" className="tx-s mute">AVFoundation recording</text>
      </g>

      {/* 2 · Background processing and auto-approval */}
      <g {...scene(2)}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="80" y={40 + i * 62} width="240" height="48" rx="10" className="f-panel s-line" strokeWidth="1.5" />
            <rect x="96" y={56 + i * 62} width={120 - i * 20} height="7" rx="3.5" className="f-line" />
            <rect x="96" y={70 + i * 62} width="70" height="7" rx="3.5" className="f-line" />
            <circle cx="292" cy={64 + i * 62} r="12" className="f-acc" {...after(0.2 + i * 0.25)} />
            <path d={`M286 ${64 + i * 62} l4 4 l8 -9`} className="s-bg" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...after(0.2 + i * 0.25)} />
          </g>
        ))}
        <text x="80" y="252" className="tx-s">Processed in the background</text>
        <text x="80" y="274" className="tx-s mute">and approved automatically</text>
      </g>

      {/* 3 · EagleView aerial map with audit pins */}
      <g {...scene(3)}>
        <rect x="60" y="20" width="280" height="200" rx="4" className="f-clip s-line" />
        <path d="M60 90 H340 M60 160 H340 M150 20 V220 M250 20 V220" className="s-line" opacity=".6" />
        <rect x="90" y="40" width="44" height="34" className="f-line" />
        <rect x="170" y="104" width="62" height="40" className="f-line" />
        <rect x="270" y="40" width="50" height="30" className="f-line" />
        <rect x="262" y="172" width="54" height="34" className="f-line" />
        {[[112, 56], [200, 122], [294, 54], [288, 188], [106, 186]].map(([x, y], i) => (
          <g key={i} {...after(i * 0.12)}>
            <path d={`M${x} ${y} c-9 -12 -9 -22 0 -22 c9 0 9 10 0 22 z`} className="f-acc" />
            <circle cx={x} cy={y - 14} r="3" className="f-bg" />
          </g>
        ))}
        <text x="60" y="252" className="tx-s">EagleView aerial map, every existing pin shown</text>
      </g>

      {/* 4 · Note sequencing and pin placement */}
      <g {...scene(4)}>
        <path d="M80 170 L150 100 L230 140 L310 80" className="s-acc" strokeWidth="2" fill="none" {...drawQ} />
        {[[80, 170], [150, 100], [230, 140], [310, 80]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="14" className="f-panel s-ink" strokeWidth="1.5" />
            <text x={x} y={y + 5} textAnchor="middle" className="tx-s">{i + 1}</text>
          </g>
        ))}
        <text x="80" y="240" className="tx-s">Notes in order, pins in place</text>
        <text x="80" y="262" className="tx-s mute">More accurate audits</text>
      </g>

      {/* 5 · Memory leaks fixed with Xcode Instruments */}
      <g {...scene(5)}>
        <path d="M50 200 H350 M50 30 V200" className="s-line" fill="none" />
        <path d="M50 56 H350" className="s-ink" strokeDasharray="3 5" />
        <text x="350" y="48" textAnchor="end" className="tx-s mute">OS memory limit</text>
        <path d="M50 190 C 120 170, 170 100, 230 58" className="s-ink" strokeWidth="1.5" fill="none" strokeDasharray="5 5" />
        <path d="M224 50 l12 12 M236 50 l-12 12" className="s-ink" strokeWidth="2" />
        <path d="M50 190 C 110 176, 150 140, 200 132 S 300 126, 350 124" className="s-acc" strokeWidth="2.5" fill="none" {...drawQ} />
        <text x="50" y="240" className="tx-s">Dashed: before, with OS terminations</text>
        <text x="50" y="262" className="tx-s mute">Traced with Xcode Instruments</text>
      </g>

      {/* 6 · Realm encryption and Keychain migration */}
      <g {...scene(6)}>
        <ellipse cx="120" cy="70" rx="50" ry="14" className="f-panel s-line" />
        <path d="M70 70 v100 a50 14 0 0 0 100 0 v-100" className="f-panel s-line" />
        <text x="120" y="200" textAnchor="middle" className="tx-s">Realm</text>
        <rect x="104" y="112" width="32" height="26" rx="4" className="f-acc" />
        <path d="M110 112 v-8 a10 10 0 0 1 20 0 v8" className="s-acc" strokeWidth="3" fill="none" />
        <path d="M180 120 H250" className="s-ink" strokeWidth="1.5" {...drawQ} />
        <path d="M244 114 l6 6 l-6 6" className="s-ink" strokeWidth="1.5" fill="none" {...after(0.8)} />
        <g {...after(0.5)}>
          <circle cx="292" cy="120" r="18" className="f-panel s-ink" strokeWidth="2" />
          <path d="M310 120 H350 M336 120 v12 M346 120 v8" className="s-ink" strokeWidth="2" fill="none" />
          <text x="310" y="200" textAnchor="middle" className="tx-s">Keychain</text>
        </g>
        <text x="70" y="252" className="tx-s mute">Encryption and Keychain migration fixed</text>
      </g>

      {/* 7 · CI/CD: build-to-tester 2 h → 15 min */}
      <g {...scene(N, true)}>
        {['GitHub Actions', 'Fastlane', 'TestFlight'].map((t, i) => (
          <g key={t}>
            <rect x={30 + i * 124} y="40" width="110" height="44" rx="8" className={i === 2 ? 'f-acc-soft s-acc' : 'f-panel s-line'} strokeWidth="1.5" />
            <text x={85 + i * 124} y="67" textAnchor="middle" className="tx-s">{t}</text>
          </g>
        ))}
        <text x="30" y="132" className="tx-s mute">Build to testers</text>
        <rect x="30" y="144" width="340" height="16" rx="3" className="f-line" />
        <text x="374" y="190" textAnchor="end" className="tx-s mute" style={{ opacity: `calc(1 - ${Q})` }}>was 2 h</text>
        <rect x="30" y="144" width="340" height="16" rx="3" className="f-acc"
          style={{ transformBox: 'fill-box', transformOrigin: 'left', transform: `scaleX(calc(1 - 0.875 * ${Q}))` }} />
        <text x="30" y="226" className="tx-big acc">15 min</text>
      </g>
    </svg>
  );
}

const COMPONENTS = {
  rating: Rating,
  crashes: Crashes,
  voice: Voice,
  mvvm: Mvvm,
  chat: Chat,
  tests: Tests,
  button: Button,
  timing: Timing,
  arc: Arc,
  pan: Pan,
  snap: Snap,
  extend: Extend,
  cards: Cards,
  flow: Flow,
  offline: Offline,
  list: List,
  recycler: Recycler,
  storage: Storage,
};

export function Picture({ name }) {
  const C = COMPONENTS[name];
  return C ? <C /> : null;
}
