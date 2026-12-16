import { useEffect, useMemo, useRef, useState } from 'react';
import Lanyard from './Lanyard/Lanyard';
import { PHOTO } from '../assets';
import { PERSON, ROLES, type RoleId } from '../content';
import { clean } from './Txt';

// The card faces are drawn on a canvas for each role, then handed to the 3D lanyard as images.
const W = 1024;
const H = 1440; // same 1.6 : 2.25 ratio as the card
const INK = '#10231a';
const GREEN = '#5dffa0';
const MUTED = '#5f6b64';
const PHOTO_RED = '#fc443a'; // sampled from the photo's backdrop
const SANS = '"Quicksand Variable", Quicksand, sans-serif';
const PIXEL = '"Bitcount Grid Double Variable", monospace';

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load(`700 90px ${SANS}`),
      document.fonts.load(`500 30px ${SANS}`),
      document.fonts.load(`400 40px ${PIXEL}`),
    ]);
  } catch {
    /* draw with fallbacks */
  }
}

function loadImg(src?: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

function round(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function front(role: RoleId, photo: HTMLImageElement | null) {
  const r = ROLES[role];
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // top row, kept clear of the strap slot in the middle
  ctx.fillStyle = INK;
  ctx.font = `400 40px ${PIXEL}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('dev pass', 72, 110);
  ctx.textAlign = 'right';
  ctx.fillText(String(new Date().getFullYear()), W - 72, 110);
  ctx.textAlign = 'left';

  // photo panel
  const px = 56, py = 170, pw = W - 112, ph = 600;
  round(ctx, px, py, pw, ph, 44);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = GREEN;
  ctx.fillRect(px, py, pw, ph);
  if (photo) {
    // the photo keeps its own red backdrop; it fills the panel, framed from just above the head
    ctx.fillStyle = PHOTO_RED;
    ctx.fillRect(px, py, pw, ph);
    const sc = Math.max(pw / photo.width, ph / photo.height);
    const iw = photo.width * sc, ih = photo.height * sc;
    const dy = Math.min(0, Math.max(ph - ih, -0.08 * ih));
    ctx.drawImage(photo, px + (pw - iw) / 2, py + dy, iw, ih);
  } else {
    // pixel grid + monogram while there is no photo
    ctx.fillStyle = 'rgba(16,35,26,0.10)';
    for (let x = px + 24; x < px + pw; x += 36) for (let y = py + 24; y < py + ph; y += 36) ctx.fillRect(x, y, 6, 6);
    ctx.fillStyle = INK;
    ctx.font = `400 300px ${PIXEL}`;
    ctx.textAlign = 'center';
    ctx.fillText('VR', W / 2, py + ph / 2 + 105);
    ctx.textAlign = 'left';
  }
  ctx.restore();

  // name and role
  ctx.fillStyle = INK;
  ctx.font = `700 92px ${SANS}`;
  ctx.fillText(PERSON.name, 72, 890);
  ctx.font = `600 52px ${SANS}`;
  ctx.fillStyle = MUTED;
  const roleLines = wrap(ctx, r.passTitle, W - 144);
  roleLines.forEach((l, i) => ctx.fillText(l, 72, 962 + i * 60));

  // details
  const fields: [string, string][] = [...r.pass.map(([k, v]) => [k, clean(v)] as [string, string]), ['Based in', PERSON.base]];
  let y = 1062 + (roleLines.length - 1) * 60;
  ctx.strokeStyle = '#e3e8e4';
  ctx.lineWidth = 3;
  for (const [k, v] of fields) {
    ctx.beginPath();
    ctx.moveTo(72, y - 44);
    ctx.lineTo(W - 72, y - 44);
    ctx.stroke();
    ctx.font = `500 32px ${SANS}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(k, 72, y);
    ctx.font = `700 34px ${SANS}`;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.fillText(v, W - 72, y);
    ctx.textAlign = 'left';
    y += 82;
  }

  // footer: status + code
  const fy = H - 72;
  ctx.fillStyle = '#18c46b';
  ctx.beginPath();
  ctx.arc(84, fy - 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = `700 34px ${SANS}`;
  ctx.fillText('Available for work', 112, fy);
  ctx.font = `400 34px ${PIXEL}`;
  ctx.textAlign = 'right';
  ctx.fillText(r.passCode, W - 72, fy);
  ctx.textAlign = 'left';
  return c.toDataURL('image/png');
}

function back() {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(93,255,160,0.10)';
  for (let x = 40; x < W; x += 48) for (let y = 220; y < H - 260; y += 48) ctx.fillRect(x, y, 8, 8);
  ctx.fillStyle = GREEN;
  ctx.font = `400 210px ${PIXEL}`;
  ctx.textAlign = 'center';
  ctx.fillText('vicol', W / 2, 640);
  ctx.fillText('raj', W / 2, 860);
  ctx.font = `600 40px ${SANS}`;
  ctx.fillStyle = '#eaf2ec';
  ctx.fillText(PERSON.email, W / 2, H - 200);
  ctx.fillStyle = 'rgba(234,242,236,0.6)';
  ctx.fillText(PERSON.site, W / 2, H - 140);
  return c.toDataURL('image/png');
}

function strap() {
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = 192;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = GREEN;
  ctx.font = `400 92px ${PIXEL}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('vicolraj', 40, 100);
  ctx.fillText('vicolraj', 640, 100);
  return c.toDataURL('image/png');
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

type Faces = { front: string; back: string; strap: string };

export function HeroCard({ role }: { role: RoleId }) {
  // Keep showing the last faces while the next role's are drawn, so the lanyard never remounts.
  const [f, setF] = useState<Faces | null>(null);
  const cache = useRef(new Map<RoleId, Faces>());
  const gl = useMemo(hasWebGL, []);
  // On wide screens the canvas reaches in behind the text, so the hanging point sits right of centre.
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 921px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const hit = cache.current.get(role);
    if (hit) {
      setF(hit);
      return;
    }
    let alive = true;
    (async () => {
      await fontsReady();
      const photo = await loadImg(PHOTO);
      const made: Faces = { front: front(role, photo), back: back(), strap: strap() };
      cache.current.set(role, made);
      if (alive) setF(made);
    })();
    return () => {
      alive = false;
    };
  }, [role]);

  return (
    <div className="hero-card">
      {gl ? (
        f && (
          <Lanyard
            frontImage={f.front}
            backImage={f.back}
            strapImage={f.strap}
            strapColor={INK}
            cardColor="#ffffff"
            finish="glossy"
            metal="silver"
            size={wide ? 0.6 : 0.66}
            anchor={wide ? 'right' : 'center'}
            strapLength={0.42}
            breeze={0.35}
          />
        )
      ) : (
        f && <img className="card-still" src={f.front} alt={`${PERSON.name}, ${ROLES[role].passTitle}`} />
      )}
      <p className="card-hint" aria-hidden="true">Drag the card. Tap it to flip.</p>
    </div>
  );
}
