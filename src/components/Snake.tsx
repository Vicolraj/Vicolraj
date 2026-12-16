import { useEffect, useRef, useState } from 'react';

const N = 18; // cells per side
type P = { x: number; y: number };
const KEY = 'vicolraj-snake-best';

function loadBest() {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}
function saveBest(n: number) {
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    /* storage can be unavailable; the game still works */
  }
}

export function Snake() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(loadBest);
  const g = useRef({ snake: [] as P[], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 12, y: 9 }, timer: 0 });

  const draw = () => {
    const c = canvas.current;
    if (!c) return;
    const size = c.clientWidth;
    const dpr = window.devicePixelRatio || 1;
    if (c.width !== size * dpr) {
      c.width = size * dpr;
      c.height = size * dpr;
    }
    const ctx = c.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Read resolved colours from the board element (canvas can't parse light-dark()).
    const css = getComputedStyle(box.current ?? c);
    const ink = css.color;
    const cell = size / N;
    ctx.fillStyle = css.backgroundColor;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.18;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) ctx.fillRect(i * cell + cell / 2 - 1, j * cell + cell / 2 - 1, 2, 2);
    ctx.globalAlpha = 1;
    const s = g.current;
    ctx.fillStyle = '#5DFFA0';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(s.food.x * cell + 3, s.food.y * cell + 3, cell - 6, cell - 6, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = ink;
    s.snake.forEach((p, i) => {
      const pad = i === 0 ? 1 : 2;
      ctx.beginPath();
      ctx.roundRect(p.x * cell + pad, p.y * cell + pad, cell - pad * 2, cell - pad * 2, i === 0 ? 5 : 3);
      ctx.fill();
    });
  };

  const placeFood = () => {
    const s = g.current;
    let f: P;
    do f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
    while (s.snake.some((p) => p.x === f.x && p.y === f.y));
    s.food = f;
  };

  const stop = () => {
    clearInterval(g.current.timer);
  };

  const tick = () => {
    const s = g.current;
    s.dir = s.next;
    const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
    const hit = head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || s.snake.some((p) => p.x === head.x && p.y === head.y);
    if (hit) {
      stop();
      setStatus('over');
      return;
    }
    s.snake.unshift(head);
    if (head.x === s.food.x && head.y === s.food.y) {
      setScore((n) => {
        const v = n + 1;
        setBest((b) => {
          if (v > b) {
            saveBest(v);
            return v;
          }
          return b;
        });
        return v;
      });
      placeFood();
    } else s.snake.pop();
    draw();
  };

  const start = () => {
    const s = g.current;
    stop();
    s.snake = [{ x: 6, y: 9 }, { x: 5, y: 9 }, { x: 4, y: 9 }];
    s.dir = { x: 1, y: 0 };
    s.next = { x: 1, y: 0 };
    placeFood();
    setScore(0);
    setStatus('playing');
    s.timer = window.setInterval(tick, 130);
    draw();
    box.current?.focus();
  };

  const turn = (x: number, y: number) => {
    const s = g.current;
    if (s.dir.x === -x && s.dir.y === -y) return;
    s.next = { x, y };
  };

  useEffect(() => {
    g.current.snake = [{ x: 6, y: 9 }, { x: 5, y: 9 }, { x: 4, y: 9 }];
    draw();
    const ro = new ResizeObserver(draw);
    if (canvas.current) ro.observe(canvas.current);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', draw);
    return () => {
      stop();
      ro.disconnect();
      mq.removeEventListener('change', draw);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, [number, number]> = {
      ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
      w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
    };
    const m = map[e.key];
    if (m && status === 'playing') {
      e.preventDefault();
      turn(m[0], m[1]);
    } else if ((e.key === ' ' || e.key === 'Enter') && status !== 'playing') {
      e.preventDefault();
      start();
    }
  };

  const touch = useRef<P | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current || status !== 'playing') return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
    else turn(0, Math.sign(dy));
  };

  return (
    <div className="snake">
      <div
        className="board"
        ref={box}
        tabIndex={0}
        onKeyDown={onKey}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label="Snake game. Use the arrow keys to steer."
      >
        <canvas ref={canvas} />
        {status !== 'playing' && (
          <div className="board-over">
            {status === 'over' && <p>You scored {score}.</p>}
            <button className="btn btn-ink" type="button" onClick={start}>
              {status === 'over' ? 'Play again' : 'Play'}
            </button>
          </div>
        )}
      </div>
      <div className="snake-side">
        <dl>
          <div><dt>Score</dt><dd>{score}</dd></div>
          <div><dt>Your best</dt><dd>{best}</dd></div>
        </dl>
        <p>Arrow keys or WASD to steer. On a phone, swipe on the board or use the pad.</p>
        <div className="pad" aria-label="Direction pad">
          <button type="button" onClick={() => turn(0, -1)} aria-label="Up">↑</button>
          <button type="button" onClick={() => turn(-1, 0)} aria-label="Left">←</button>
          <button type="button" onClick={() => turn(0, 1)} aria-label="Down">↓</button>
          <button type="button" onClick={() => turn(1, 0)} aria-label="Right">→</button>
        </div>
      </div>
    </div>
  );
}
