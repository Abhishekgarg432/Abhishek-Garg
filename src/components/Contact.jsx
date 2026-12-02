import Heading from './Heading.jsx';
import { person } from '../data.js';

export default function Contact() {
  const [user, domain] = person.email.split('@');
  return (
    <section id="contact" className="chapter contact" data-chapter aria-labelledby="contact-h">
      <Heading id="contact-h">Contact</Heading>
      <div className="contact-body" data-reveal>
        <p data-line>Hiring for mobile, or want to talk about iOS? Write to me.</p>
        <a className="mail" href={`mailto:${person.email}`} data-line>
          {user}<wbr />@{domain}
        </a>
        <p className="contact-more" data-line>
          Public code: <a href={person.github}>github.com/Abhishekgarg432</a>
        </p>
      </div>
      <footer className="foot">
        <p>© 2026 Abhishek Garg. {person.place}.</p>
        <p>Set in Archivo. No trackers.</p>
      </footer>
    </section>
  );
}
