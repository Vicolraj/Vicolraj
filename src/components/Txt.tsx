// Gaps in src/content.ts are written as [TO FILL: ...].
// On the live site they are removed (and anything made only of gaps is hidden).
// Run `npm run dev:draft` to see them highlighted instead.
export const SHOW_TODO = import.meta.env.VITE_SHOW_TODO === '1';

const TODO = /\[TO FILL:[^\]]*\]/g;

export const isTodo = (s: string) => s.includes('[TO FILL:');

// Is there anything left to show once the gaps are taken out?
export const hasText = (s: string) => SHOW_TODO || clean(s).length > 0;

export function clean(s: string) {
  return s
    .replace(TODO, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+([,.])/g, '$1')
    .replace(/^[\s,–-]+|[\s,–-]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function Txt({ children }: { children: string }) {
  if (!SHOW_TODO) return <>{clean(children)}</>;
  const parts = children.split(/(\[TO FILL:[^\]]*\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[TO FILL:') ? (
          <mark className="todo" key={i} title="Replace this in src/content.ts">
            To fill: {p.slice(9, -1).trim()}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}
