import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { animate, stagger } from 'animejs';
import { PERSON, PROCESS, ROLE_IDS, ROLES, type Project, type RoleId } from '../content';
import { gsap, reduced, ScrollTrigger, getLenis } from '../motion';
import { linkProps, type Page, type Route } from '../router';
import { CV } from '../assets';
import { hasText, Txt } from './Txt';

const base = (p: string) => (p.startsWith('/') ? import.meta.env.BASE_URL + p.slice(1) : p);

// Bitcount text whose pixels turn from squares to circles on hover (anime.js on the ELSH axis).
export function Pixel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const morph = (to: number) => {
    if (!el.current || reduced()) return;
    animate(el.current, { '--elsh': to, duration: 650, ease: 'outQuad' });
  };
  return (
    <span ref={el} className={`pixel ${className}`} onMouseEnter={() => morph(100)} onMouseLeave={() => morph(0)}>
      {children}
    </span>
  );
}

export function Nav({ route }: { route: Route }) {
  const r = ROLES[route.role];
  const pages: [Page, string][] = [['home', 'Home'], ['work', 'Work'], ['about', 'About']];
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="logo" {...linkProps({ ...route, page: 'home' })} aria-label="Vicolraj, home">
          <Pixel>vicolraj</Pixel>
          <i aria-hidden="true" />
        </a>
        <nav aria-label="Main">
          {pages.map(([p, label]) => (
            <a key={p} {...linkProps({ ...route, page: p })} aria-current={route.page === p ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        {CV[route.role] ? (
          <a className="btn btn-ink nav-cv" href={CV[route.role]} download={`Victor Raji ${r.passTitle} CV.pdf`}>
            <span className="wide">{r.tab} CV</span>
            <span className="narrow">CV</span>
          </a>
        ) : (
          <a className="btn btn-ink nav-cv" href={`mailto:${PERSON.email}`}>
            <span className="wide">Get in touch</span>
            <span className="narrow">Email</span>
          </a>
        )}
      </div>
    </header>
  );
}

// The four roles as words; a green marker slides to the active one.
export function RoleSwitch({ route, label = 'Show my work as a' }: { route: Route; label?: string }) {
  return (
    <div className="roles" role="group" aria-label={label}>
      {ROLE_IDS.map((id) => {
        const on = route.role === id;
        return (
          <a key={id} {...linkProps({ ...route, role: id })} aria-pressed={on} role="button">
            {on && <motion.span layoutId="role-mark" className="role-mark" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="role-txt">{ROLES[id].tab}</span>
          </a>
        );
      })}
    </div>
  );
}

// Infinite band of the role's stack. GSAP moves it; scrolling speeds it up and sets its direction.
export function Marquee({ role }: { role: RoleId }) {
  const track = useRef<HTMLDivElement>(null);
  const items = ROLES[role].marquee;
  useLayoutEffect(() => {
    const el = track.current;
    if (!el || reduced()) return;
    const tween = gsap.to(el, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
    let dir = 1;
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        dir = self.direction;
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
        gsap.to(tween, { timeScale: boost * dir, duration: 0.2, overwrite: true });
        gsap.to(tween, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' });
      },
    });
    return () => {
      st.kill();
      tween.kill();
      gsap.set(el, { xPercent: 0 });
    };
  }, [role]);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((w) => (
        <li key={w}>{w}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label={`${ROLES[role].tab} stack`}>
      <div className="marquee-track" ref={track}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Socials() {
  return (
    <ul className="socials">
      {PERSON.socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
        </li>
      ))}
    </ul>
  );
}

// Counts up in Bitcount digits when scrolled into view (anime.js).
export function Counter({ n, suffix = '' }: { n: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (reduced()) {
      node.textContent = `${n}${suffix}`;
      return;
    }
    const obj = { v: 0 };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      animate(obj, {
        v: n,
        duration: 1600,
        ease: 'outExpo',
        onUpdate: () => {
          node.textContent = `${Math.round(obj.v)}${suffix}`;
        },
      });
    });
    io.observe(node);
    return () => io.disconnect();
  }, [n, suffix]);
  return <span ref={el} className="pixel">0{suffix}</span>;
}

// Which projects survive once unfilled gaps are hidden.
export const showProject = (p: Project) => hasText(p.title) && hasText(p.summary);

export function ProjectRow({ p, role, flip }: { p: Project; role: RoleId; flip?: boolean }) {
  const text = p.angle?.[role] ?? p.summary;
  const stack = p.stack.filter(hasText);
  return (
    <article className={`prow${flip ? ' flip' : ''}`}>
      <div className="prow-shot" style={{ background: p.tint }}>
        {p.image ? (
          <img src={base(p.image)} alt={`Screenshot of ${p.title}`} loading="lazy" />
        ) : (
          <div className={`cover${luma(p.tint) < 0.45 ? ' on-dark' : ''}`}>
            <span className="pixel">{p.title.replace(/\[.*?\]/g, '').trim() || 'X3Lab'}</span>
          </div>
        )}
      </div>
      <div className="prow-text">
        {hasText(p.year) && <p className="prow-year pixel"><Txt>{p.year}</Txt></p>}
        <h3><Txt>{p.title}</Txt></h3>
        <p><Txt>{text}</Txt></p>
        {stack.length > 0 && <p className="stack-line"><Txt>{stack.join(', ')}</Txt></p>}
        {(p.live || p.code) && (
          <p className="links">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer">Visit the site</a>}
            {p.code && <a href={p.code} target="_blank" rel="noreferrer">Read the code</a>}
          </p>
        )}
      </div>
    </article>
  );
}

// GSAP: each screenshot unmasks as it enters and drifts slightly as you scroll past it.
export function useProjectReveal(scope: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  useLayoutEffect(() => {
    if (!scope.current || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.prow').forEach((row) => {
        const shot = row.querySelector('.prow-shot');
        const img = row.querySelector('.prow-shot img, .prow-shot .cover');
        const text = row.querySelector('.prow-text');
        gsap.fromTo(shot, { clipPath: 'inset(16% 6% 16% 6% round 24px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 90%', end: 'top 40%', scrub: 0.6 },
        });
        if (img) gsap.fromTo(img, { yPercent: -5, scale: 1.1 }, {
          yPercent: 5, scale: 1.1, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.from(text, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 78%' } });
      });
    }, scope);
    ScrollTrigger.refresh();
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function luma(hex: string) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// GSAP: on wide screens the section pins and the steps slide sideways as you scroll.
export function Process({ role }: { role: RoleId }) {
  const kind = ROLES[role].process;
  const steps = PROCESS[kind];
  const sec = useRef<HTMLElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    if (!sec.current || !rail.current || reduced()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 980px)', () => {
      const r = rail.current!;
      const dist = () => r.scrollWidth - r.clientWidth;
      gsap.to(r, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: sec.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, [role]);
  return (
    <section className="process-sec" ref={sec}>
      <div className="wrap process-head">
        <h2>{kind === 'pm' ? 'How I run a project' : 'How I build'}</h2>
        <p className="aside">Six steps, in the order they happen.</p>
      </div>
      <div className="process-clip">
        <ol className="process" ref={rail}>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-n pixel" aria-hidden="true">{String(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className="step-out">{s.out.join(' / ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// anime.js: the closing headline's letters rise in when the band scrolls into view.
export function Cta({ role }: { role: RoleId }) {
  const c = ROLES[role].cta;
  const [copied, setCopied] = useState(false);
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const node = h.current;
    if (!node || reduced()) return;
    const chars = node.querySelectorAll('.ch');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      animate(chars, { y: ['0.9em', '0em'], opacity: [0, 1], rotate: [8, 0], duration: 900, delay: stagger(22), ease: 'outExpo' });
    }, { threshold: 0.4 });
    io.observe(node);
    return () => io.disconnect();
  }, [role]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  const top = () => {
    const l = getLenis();
    if (l) l.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <section className="cta" id="contact">
      <div className="wrap cta-in">
        <h2 ref={h} aria-label={c.title} key={role}>
          {c.title.split(' ').map((w, wi) => (
            <span className="w" key={wi} aria-hidden="true">
              {w.split('').map((ch, ci) => (
                <span className="ch" key={ci}>{ch}</span>
              ))}
            </span>
          ))}
        </h2>
        <p>{c.body}</p>
        <div className="cta-actions">
          <a className="btn btn-green" href={`mailto:${PERSON.email}`}>Email me</a>
          <button className="btn btn-line" type="button" onClick={copy}>{copied ? 'Copied' : 'Copy my email'}</button>
        </div>
        <p className="cta-mail">{PERSON.email}</p>
      </div>
      <footer className="wrap">
        <div className="foot">
          <p>© {new Date().getFullYear()} {PERSON.name}</p>
          <Socials />
          <button type="button" className="to-top" onClick={top}>Back to top</button>
        </div>
      </footer>
    </section>
  );
}
