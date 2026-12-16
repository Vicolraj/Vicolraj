import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSON, ROLES } from './content';
import { Cta, Nav } from './components/Parts';
import { About } from './pages/About';
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { ScrollTrigger, scrollToTop, useSmoothScroll } from './motion';
import { useRoute } from './router';

export default function App() {
  const route = useRoute();
  const r = ROLES[route.role];
  useSmoothScroll();

  useEffect(() => {
    const page = route.page === 'home' ? '' : route.page === 'work' ? 'Work, ' : 'About, ';
    document.title = `${page}${PERSON.name}, ${r.passTitle}`;
  }, [route, r]);

  const skip = (e: React.MouseEvent) => {
    e.preventDefault();
    const m = document.getElementById('main');
    m?.setAttribute('tabindex', '-1');
    m?.focus();
  };

  return (
    <>
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <Nav route={route} />
      {/* Framer Motion: pages fade and slide when you move between Home, Work and About */}
      <AnimatePresence mode="wait" onExitComplete={() => { scrollToTop(); ScrollTrigger.refresh(); }}>
        <motion.div
          key={route.page}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          onAnimationComplete={() => ScrollTrigger.refresh()}
        >
          {route.page === 'home' && <Home route={route} />}
          {route.page === 'work' && <Work route={route} />}
          {route.page === 'about' && <About route={route} />}
        </motion.div>
      </AnimatePresence>
      <Cta role={route.role} />
    </>
  );
}
