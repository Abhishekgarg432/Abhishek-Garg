import { useEffect, useRef, useState } from 'react';
import { timeline, NOW, RANGE } from '../data.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = ([y, m]) => `${MONTHS[m]} ${y}`;
const idx = ([y, m]) => (y - RANGE.start[0]) * 12 + m;
const SPAN = idx(RANGE.end) + 1;
const pct = (m) => (m / SPAN) * 100;
const dates = (it) => (it.kind === 'job' ? `${fmt(it.start)} – ${it.end ? fmt(it.end) : 'present'}` : fmt(it.start));

// Where each project label sits relative to its keyframe, so labels never collide.
const LABEL = {
  restaurant: { side: 'r', dy: 0, nudge: 0 },
  shaadi: { side: 'l', dy: 0, nudge: 0 },
  atlys: { side: 'r', dy: 19, nudge: -0.45 },
  editorial: { side: 'r', dy: -19, nudge: 0.45 },
};

function Track() {
  const jobs = timeline.filter((t) => t.kind === 'job');
  const projects = timeline.filter((t) => t.kind === 'project');
  const years = [];
  for (let y = RANGE.start[0]; y <= RANGE.end[0]; y++) years.push(y);
  return (
    <div className="track">
      <div className="track-row track-head" aria-hidden="true">
        <span />
        <div className="track-area">
          {years.map((y) => (
            <span key={y} className="year" style={{ left: `${pct(idx([y, 0]))}%` }}>{y}</span>
          ))}
          <span className="playhead-cap" style={{ left: `${pct(idx(NOW))}%` }}>now</span>
        </div>
      </div>
      <div className="track-row lane">
        <span className="lane-name" id="lane-work">Work</span>
        <ol className="track-area" aria-labelledby="lane-work">
          {jobs.map((it) => {
            const s = idx(it.start);
            const e = it.end ? idx(it.end) : idx(NOW);
            return (
              <li key={it.id} className="clip-li" style={{ left: `${pct(s)}%`, width: `${pct(e - s)}%` }}>
                <a href={it.href} className={`clip${it.end ? '' : ' is-now'}`}>
                  <span className="clip-label">{it.label}</span>
                  <span className="sr-only">, {it.detail}, {dates(it)}</span>
                  <span className="tip" aria-hidden="true"><b>{it.detail}</b>{dates(it)}</span>
                </a>
              </li>
            );
          })}
          <li className="playhead" aria-hidden="true" style={{ left: `${pct(idx(NOW))}%` }} />
        </ol>
      </div>
      <div className="track-row lane lane-proj">
        <span className="lane-name" id="lane-own">Own projects</span>
        <ol className="track-area" aria-labelledby="lane-own">
          {projects.map((it) => {
            const L = LABEL[it.id];
            return (
              <li key={it.id} className="kf-li" style={{ left: `${pct(idx(it.start)) + L.nudge}%` }}>
                <a href={it.href} className={`kf kf-${L.side}`} style={{ '--dy': `${L.dy}px` }}>
                  <i className="kf-dia" aria-hidden="true" />
                  <span className="kf-label">{it.label}</span>
                  <span className="sr-only">, {it.detail}, {dates(it)}</span>
                  <span className="tip" aria-hidden="true"><b>{it.detail}</b>{dates(it)}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function Row({ it }) {
  return (
    <li className={`tl-row ${it.kind}${it.kind === 'job' && !it.end ? ' is-now' : ''}`}>
      <a href={it.href}>
        <i aria-hidden="true" />
        <span className="tl-name">{it.label}<small>{it.detail}</small></span>
        <span className="tl-date">{dates(it)}</span>
      </a>
    </li>
  );
}

// Phones and narrow windows: most recent four, the rest behind a toggle.
function List() {
  const [open, setOpen] = useState(false);
  const more = useRef(null);
  const recency = (it) => idx(it.kind === 'job' ? it.end || NOW : it.start);
  const sorted = [...timeline].sort((a, b) => recency(b) - recency(a) || idx(b.start) - idx(a.start));
  const first = sorted.slice(0, 4);
  const rest = sorted.slice(4);

  useEffect(() => {
    if (!more.current) return;
    if (open) more.current.removeAttribute('inert');
    else more.current.setAttribute('inert', '');
  }, [open]);

  return (
    <div className="tl-list">
      <ol className="tl-rows">{first.map((it) => <Row key={it.id} it={it} />)}</ol>
      <div className={`tl-more${open ? ' is-open' : ''}`} id="tl-earlier" ref={more}>
        <ol className="tl-rows">{rest.map((it) => <Row key={it.id} it={it} />)}</ol>
      </div>
      <button type="button" className="tl-toggle" aria-expanded={open} aria-controls="tl-earlier" onClick={() => setOpen((o) => !o)}>
        {open ? 'Show fewer' : `Show ${rest.length} earlier`}
      </button>
    </div>
  );
}

export default function Timeline() {
  return (
    <nav className="timeline" aria-label="Career timeline: jump to any chapter">
      <Track />
      <List />
    </nav>
  );
}
