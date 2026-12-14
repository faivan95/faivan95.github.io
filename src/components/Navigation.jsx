import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import Logo from './Logo.jsx';
import { SECTIONS } from './sections.js';
import { LANGUAGES, useI18n } from '../i18n/I18nProvider.jsx';
import { useThemeMode } from '../ThemeModeProvider.jsx';

function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      // The last section can be too short to ever reach the probe line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = SECTIONS[SECTIONS.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { active, scrolled };
}

function Controls() {
  const { lang, setLang, t } = useI18n();
  const { mode, toggle } = useThemeMode();
  const themeLabel = mode === 'dark' ? t.nav.switchToLight : t.nav.switchToDark;
  return (
    <>
      <div className="seg" role="group" aria-label={t.nav.language}>
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={l.code === lang}
            aria-label={l.label}
            onClick={() => setLang(l.code)}
          >
            {l.short}
          </button>
        ))}
      </div>
      <button type="button" className="icon-btn" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
        {mode === 'dark' ? <FiSun size={17} /> : <FiMoon size={17} />}
      </button>
    </>
  );
}

export default function Navigation() {
  const { t } = useI18n();
  const { active, scrolled } = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <nav className="nav__bar" aria-label="Main">
          <a href="#about" aria-label={t.nav.home}>
            <Logo />
          </a>

          <div className="nav__links">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav__link${active === id ? ' is-active' : ''}`}
                aria-current={active === id ? 'true' : undefined}
              >
                {t.nav.sections[id]}
              </a>
            ))}
          </div>

          <div className="nav__tools">
            <Controls />
            <button
              type="button"
              className="nav__menu-btn"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              {t.nav.menu}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="overlay"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="overlay__top">
              <Logo />
              <button type="button" className="overlay__close" onClick={() => setOpen(false)}>
                {t.nav.close}
              </button>
            </div>
            <ul className="overlay__list">
              {SECTIONS.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + i * 0.05 }}
                >
                  <a
                    href={`#${id}`}
                    className={active === id ? 'is-active' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {t.nav.sections[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
