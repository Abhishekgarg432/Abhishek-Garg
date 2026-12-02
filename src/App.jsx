import { useEffect } from 'react';
import { startScroll } from './scroll.js';
import { person, now, jobs, projects } from './data.js';
import Timeline from './components/Timeline.jsx';
import Heading from './components/Heading.jsx';
import Scrolly from './components/Scrolly.jsx';
import Toolkit from './components/Toolkit.jsx';
import Contact from './components/Contact.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

function Hero() {
  return (
    <header id="top" className="chapter hero" data-chapter>
      <div className="hero-bar">
        <span>{person.place}</span>
        <ThemeToggle />
      </div>
      <div className="hero-main">
        <h1 className="hero-name">
          {person.name}
          <span className="hero-title">{person.title}</span>
        </h1>
        <div className="hero-intro">
          <p>{person.intro} Now leading Plato, an AI‑powered property audit app, at SiteRecon.</p>
          <a className="hero-mail" href={`mailto:${person.email}`}>{person.email}</a>
        </div>
      </div>
      <Timeline />
    </header>
  );
}

export default function App() {
  useEffect(() => startScroll(), []);

  return (
    <>
      <a className="skip" href="#now">Skip to the work</a>
      <Hero />
      <main>
        <section id="now" className="chapter" data-chapter aria-labelledby="now-h">
          <Heading id="now-h">Now</Heading>
          <Scrolly
            id="siterecon"
            labelledBy="now-h"
            steps
            slides={now.steps.map((lines) => ({ lines }))}
            head={
              <>
                <h3>{now.company}</h3>
                <p>{now.role}, {now.tenure}</p>
              </>
            }
          />
        </section>

        <section id="before" className="chapter" data-chapter aria-labelledby="before-h">
          <Heading id="before-h" lead="Earlier roles, latest first.">Before</Heading>
          {jobs.map((job) => (
            <Scrolly
              key={job.id}
              id={job.id}
              labelledBy={`${job.id}-h`}
              slides={job.slides}
              head={
                <>
                  <h3 id={`${job.id}-h`}>{job.company}</h3>
                  <p>{job.role}, {job.tenure}</p>
                </>
              }
            />
          ))}
        </section>

        <section id="own" className="chapter" data-chapter aria-labelledby="own-h">
          <Heading id="own-h" lead="Public projects, newest first. Each one links to its code.">On my own</Heading>
          {projects.map((p) => (
            <Scrolly
              key={p.id}
              id={p.id}
              labelledBy={`${p.id}-h`}
              slides={p.slides}
              head={
                <>
                  <h3 id={`${p.id}-h`}>{p.name}</h3>
                  <p>{p.stack}, {p.date}</p>
                  <a className="repo" href={p.repo}>Code on GitHub<span className="sr-only">: {p.name}</span></a>
                </>
              }
            />
          ))}
        </section>

        <Toolkit />
        <Contact />
      </main>
    </>
  );
}
