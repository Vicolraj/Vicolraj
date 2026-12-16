import { useEffect, useState } from 'react';
import { DEFAULT_ROLE, ROLE_IDS, type RoleId } from './content';

export type Page = 'home' | 'work' | 'about';
export type Route = { role: RoleId; page: Page };

// Path mode (default, for Vercel): /backend/work
// Hash mode (VITE_HASH_ROUTER=1, for previews):  #backend-work
const HASH = import.meta.env.VITE_HASH_ROUTER === '1';
const PAGES: Page[] = ['home', 'work', 'about'];

function parse(parts: string[]): Route {
  let role: RoleId = DEFAULT_ROLE;
  let page: Page = 'home';
  for (const p of parts) {
    if ((ROLE_IDS as string[]).includes(p)) role = p as RoleId;
    else if ((PAGES as string[]).includes(p)) page = p as Page;
  }
  return { role, page };
}

function read(): Route {
  if (HASH) return parse(location.hash.slice(1).split('-'));
  return parse(location.pathname.split('/').filter(Boolean));
}

export function href(r: Route): string {
  const parts = [r.role === DEFAULT_ROLE ? '' : r.role, r.page === 'home' ? '' : r.page].filter(Boolean);
  if (HASH) return parts.length ? '#' + parts.join('-') : '#';
  return '/' + parts.join('/');
}

export function go(r: Route) {
  const url = href(r);
  if (HASH) {
    if (url === '#') history.pushState(null, '', location.pathname + location.search);
    else location.hash = url;
  } else {
    history.pushState(null, '', url);
  }
  window.dispatchEvent(new Event('routechange'));
}

export function useRoute(): Route {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('popstate', on);
    window.addEventListener('hashchange', on);
    window.addEventListener('routechange', on);
    return () => {
      window.removeEventListener('popstate', on);
      window.removeEventListener('hashchange', on);
      window.removeEventListener('routechange', on);
    };
  }, []);
  return route;
}

// Intercept plain left clicks on internal links so pages switch without a reload.
export function linkProps(r: Route) {
  return {
    href: href(r),
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(r);
    },
  };
}
