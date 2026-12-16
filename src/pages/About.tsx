import { ABOUT, PERSON, ROLES } from '../content';
import { PHOTO, REELS } from '../assets';
import { ToolIcon } from '../components/Icon';
import { Pixel, RoleSwitch } from '../components/Parts';
import { Snake } from '../components/Snake';
import { hasText, SHOW_TODO, Txt } from '../components/Txt';
import type { Route } from '../router';

export function About({ route }: { route: Route }) {
  const r = ROLES[route.role];
  const story = ABOUT.story.filter(hasText);
  const stack = r.stack.filter((t) => hasText(t.name));
  return (
    <main id="main">
      <section className="page-head wrap about-head">
        <div>
          <h1><Pixel className="big">about</Pixel></h1>
          <p className="pitch">{r.aboutIntro}</p>
          <RoleSwitch route={route} label="Read this as a" />
        </div>
        <div className="portrait">
          {PHOTO ? <img src={PHOTO} alt={PERSON.name} /> : <span className="pixel" aria-hidden="true">VR</span>}
        </div>
      </section>

      <section className="section wrap first about-story">
        <div className="story">
          {story.map((s) => (
            <p key={s.slice(0, 24)}><Txt>{s}</Txt></p>
          ))}
        </div>
        <dl className="facts">
          {ABOUT.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Essential stack</h2>
        </div>
        <ul className="tools">
          {stack.map((t) => (
            <li key={t.name}>
              <ToolIcon icon={t.icon} name={t.name} />
              <strong><Txt>{t.name}</Txt></strong>
              <span><Txt>{t.use}</Txt></span>
            </li>
          ))}
        </ul>
      </section>

      {(REELS.length > 0 || SHOW_TODO) && (
        <section className="section wrap">
          <div className="section-head">
            <h2>Off the clock</h2>
          </div>
          {hasText(ABOUT.outside) && <p className="lede"><Txt>{ABOUT.outside}</Txt></p>}
          <ul className="reels">
            {REELS.map((src, i) => (
              <li key={src}><img src={src} alt="" loading="lazy" style={{ rotate: `${(i % 2 ? 1 : -1) * (1 + (i % 3))}deg` }} /></li>
            ))}
          </ul>
        </section>
      )}

      <section className="section wrap">
        <div className="section-head">
          <h2>Take a break</h2>
          <p className="aside">A quick game of Snake. Your best score stays in this browser.</p>
        </div>
        <Snake />
      </section>
    </main>
  );
}
