import { useRef } from 'react';
import { PROJECTS, ROLES } from '../content';
import { Pixel, Process, ProjectRow, RoleSwitch, showProject, useProjectReveal } from '../components/Parts';
import { hasText, Txt } from '../components/Txt';
import type { Route } from '../router';

export function Work({ route }: { route: Route }) {
  const r = ROLES[route.role];
  const all = PROJECTS.filter(showProject);
  const rank = (id: string) => (r.selected.includes(id) ? r.selected.indexOf(id) : 99);
  const mine = all.filter((p) => p.roles.includes(route.role)).sort((a, b) => rank(a.id) - rank(b.id));
  const rest = all.filter((p) => !p.roles.includes(route.role));
  const scope = useRef<HTMLElement>(null);
  useProjectReveal(scope, [route.role]);
  return (
    <main id="main">
      <section className="page-head wrap">
        <h1><Pixel className="big">work</Pixel></h1>
        <p className="pitch">
          {mine.length} projects that show my {r.title} side, then everything else I have built.
        </p>
        <RoleSwitch route={route} label="Show projects for" />
      </section>

      <section className="section wrap first" ref={scope}>
        <div className="prows">
          {mine.map((p, i) => (
            <ProjectRow key={p.id} p={p} role={route.role} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="section wrap">
          <div className="section-head">
            <h2>Other work</h2>
          </div>
          <ul className="others">
            {rest.map((p) => (
              <li key={p.id}>
                <span className="pixel yr">{hasText(p.year) ? <Txt>{p.year}</Txt> : ''}</span>
                <div>
                  <h3><Txt>{p.title}</Txt></h3>
                  <p><Txt>{p.summary}</Txt></p>
                </div>
                <p className="others-links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Site</a>}
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code</a>}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Process role={route.role} />
    </main>
  );
}
