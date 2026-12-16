import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { animate, stagger } from 'animejs';
import { ABOUT, EXPERIENCE, PERSON, PROJECTS, ROLES, TESTIMONIALS } from '../content';
import { HeroCard } from '../components/HeroCard';
import { Counter, Marquee, ProjectRow, RoleSwitch, showProject, Socials, useProjectReveal } from '../components/Parts';
import { clean, hasText, SHOW_TODO, Txt } from '../components/Txt';
import { reduced } from '../motion';
import { linkProps, type Route } from '../router';

const when = (s: string) => (SHOW_TODO ? s : clean(s) === 'now' ? 'Current' : clean(s));

function Greeting() {
  const el = useRef<HTMLSpanElement>(null);
  // anime.js: letters of the greeting drop in one after another on first load.
  useEffect(() => {
    if (!el.current || reduced()) return;
    animate(el.current.querySelectorAll('.ch'), {
      y: ['-0.6em', '0em'],
      opacity: [0, 1],
      duration: 700,
      delay: stagger(28, { start: 150 }),
      ease: 'outBack(1.6)',
    });
  }, []);
  const text = `Hi, I'm ${PERSON.name},`;
  return (
    <span className="hello" ref={el} aria-label={text}>
      {text.split('').map((c, i) => (
        <span className="ch" aria-hidden="true" key={i}>{c === ' ' ? ' ' : c}</span>
      ))}
    </span>
  );
}

function Services({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="services">
      {items.map((s, i) => {
        const on = open === i;
        return (
          <li key={s.title} className={on ? 'on' : ''}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span>{s.title}</span>
              <i aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  className="svc-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <p>{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function Home({ route }: { route: Route }) {
  const r = ROLES[route.role];
  const picks = r.selected.map((id) => PROJECTS.find((p) => p.id === id)!).filter((p) => p && showProject(p));
  const jobs = EXPERIENCE.filter((j) => j.roles.includes(route.role));
  const quotes = TESTIMONIALS.filter((t) => hasText(t.quote));
  const work = useRef<HTMLElement>(null);
  useProjectReveal(work, [route.role]);

  return (
    <main id="main">
      <section className="hero wrap">
        <div className="hero-text">
          <h1>
            <Greeting />
            <span className="role-line">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={r.id}
                  className="role-word"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-105%', opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  a {r.title}.
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <RoleSwitch route={route} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={r.id}
              className="pitch"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {r.pitch}
            </motion.p>
          </AnimatePresence>
          <div className="hero-actions">
            <a className="btn btn-ink" href={`mailto:${PERSON.email}`}>Email me</a>
            <a className="text-link" {...linkProps({ ...route, page: 'work' })}>See my work</a>
          </div>
          <dl className="stats">
            {ABOUT.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd><Counter n={s.n} suffix={s.suffix} /></dd>
              </div>
            ))}
            <div>
              <dt>Ondo, Nigeria, open to remote</dt>
              <dd className="pixel">UTC+1</dd>
            </div>
          </dl>
          <Socials />
        </div>
        <HeroCard role={route.role} />
      </section>

      <Marquee role={route.role} />

      <section className="section wrap" ref={work}>
        <div className="section-head">
          <h2>Selected work</h2>
          <a className="text-link" {...linkProps({ ...route, page: 'work' })}>All projects</a>
        </div>
        <div className="prows">
          {picks.map((p, i) => (
            <ProjectRow key={p.id} p={p} role={route.role} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Experience</h2>
        </div>
        <ul className="jobs">
          {jobs.map((j) => {
            const points = j.points.filter(hasText);
            return (
              <li key={j.title + j.org}>
                <p className="when pixel"><Txt>{when(j.when)}</Txt></p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="org">
                    {j.org}
                    {hasText(j.where) && <>, <Txt>{j.where}</Txt></>}
                  </p>
                </div>
                <ul className="points">
                  {points.map((pt) => (
                    <li key={pt}><Txt>{pt}</Txt></li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section wrap split">
        <div className="section-head">
          <h2>What I do</h2>
        </div>
        <Services key={r.id} items={r.services} />
      </section>

      {quotes.length > 0 && (
        <section className="section wrap">
          <div className="section-head">
            <h2>Kind words from people I've worked with</h2>
          </div>
          <div className="quotes">
            {quotes.map((t) => (
              <figure key={t.name}>
                <blockquote><Txt>{t.quote}</Txt></blockquote>
                <figcaption>
                  <strong><Txt>{t.name}</Txt></strong>
                  <span><Txt>{t.role}</Txt></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
