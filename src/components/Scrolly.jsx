import { Picture, NowVisual } from './pictures.jsx';
import { pictureCaptions } from '../data.js';

// A scrollytelling chapter. Desktop: a pinned stage whose header stays put while the
// slides change. Phone: the same slides become cards that play as they pass.
export default function Scrolly({ id, labelledBy, head, slides, steps = false }) {
  const n = slides.length;
  return (
    <section id={id} className={`scrolly${steps ? ' is-steps' : ''}`} data-scrolly style={{ '--n': n }} aria-labelledby={labelledBy}>
      <div className="stage">
        <div className="stage-head">
          {head}
          <div className="progress" aria-hidden="true">
            {slides.map((_, i) => <i key={i} style={{ '--i': i }} />)}
          </div>
        </div>
        <div className="pic-frame" aria-hidden="true" />
        {steps && (
          <figure className="now-stage" data-steps aria-hidden="true">
            <NowVisual />
            <figcaption>Illustration, not the Plato UI</figcaption>
          </figure>
        )}
        {slides.map((s, i) => {
          return (
            <div className="slide" data-slide data-step={steps ? i : undefined} key={i}>
              <div className="slide-text">
                {s.lines.map((l, j) => <p key={j} data-line>{l}</p>)}
              </div>
              <figure className="slide-pic">
                {steps ? <NowVisual /> : <Picture name={s.pic} />}
                <figcaption>{steps ? 'Illustration, not the Plato UI' : pictureCaptions[s.pic]}</figcaption>
              </figure>
            </div>
          );
        })}
      </div>
    </section>
  );
}
