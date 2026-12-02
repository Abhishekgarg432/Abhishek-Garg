import Heading from './Heading.jsx';
import { toolkit, education } from '../data.js';

const list = (items) => items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1] + '.';

export default function Toolkit() {
  return (
    <section id="toolkit" className="chapter toolkit" data-chapter aria-labelledby="toolkit-h">
      <Heading id="toolkit-h">Toolkit</Heading>
      <dl className="kit">
        {toolkit.map((g) => (
          <div className="kit-row" data-reveal key={g.group}>
            <dt data-line>{g.group}</dt>
            <dd data-line>{list(g.items)}</dd>
          </div>
        ))}
        <div className="kit-row" data-reveal>
          <dt data-line>Education</dt>
          <dd data-line>{education.degree}, {education.school}. {education.dates}.</dd>
        </div>
      </dl>
    </section>
  );
}
