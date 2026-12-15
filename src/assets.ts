// Drop a photo at src/assets/me.jpg (or .png/.webp) and it appears on the pass card and About page.
// Drop casual photos in src/assets/reels/ and the "Off the clock" strip appears on the About page.
const photos = import.meta.glob('./assets/me.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>;
export const PHOTO: string | undefined = Object.values(photos)[0];

const reels = import.meta.glob('./assets/reels/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>;
export const REELS: string[] = Object.keys(reels).sort().map((k) => reels[k]);

// CVs: save them as src/assets/cv/frontend.pdf, fullstack.pdf, backend.pdf and pm.pdf.
// The CV button for a role only shows once its file is there.
const cvs = import.meta.glob('./assets/cv/*.pdf', { eager: true, import: 'default', query: '?url' }) as Record<string, string>;
export const CV: Record<string, string> = Object.fromEntries(
  Object.entries(cvs).map(([k, v]) => [k.split('/').pop()!.replace('.pdf', ''), v]),
);
