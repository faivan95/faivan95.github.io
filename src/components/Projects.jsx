import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiPlus } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import RepoIndex from './RepoIndex.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

function Work({ p, index, open, onToggle, t }) {
  const id = `work-${index}`;
  return (
    <li className={`work${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="work__head"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="work__num">{String(index + 1).padStart(2, '0')}</span>
        <span>
          <span className="work__title">{p.title}</span>
          <span className="work__sub">
            {p.type}
            <span className="work__domain-inline"> · {p.domain}</span>
          </span>
        </span>
        <span className="work__domain">{p.domain}</span>
        <span className="work__toggle" aria-hidden="true">
          <FiPlus size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="work__body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="work__inner">
              <span />
              <div>
                <p className="work__desc">{p.description}</p>
                <div className="work__tags">
                  {p.tags.map((tag) => (
                    <span className="pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="work__features">
                <h4 className="label">{t.projects.features}</h4>
                <ul>
                  {p.functions.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                {p.links.length > 0 ? (
                  p.links.map((l) => (
                    <a key={l.url} className="arrow-link" href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.label} <FiArrowUpRight />
                    </a>
                  ))
                ) : (
                  <span className="mono" style={{ fontSize: 13, color: 'var(--ink-3)' }}>
                    {t.projects.noLink}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Projects() {
  const { t, content } = useI18n();
  const [open, setOpen] = useState(0);
  const [printing, setPrinting] = useState(() => window.matchMedia?.('print').matches ?? false);

  useEffect(() => {
    const onBefore = () => setPrinting(true);
    const onAfter = () => setPrinting(false);
    window.addEventListener('beforeprint', onBefore);
    window.addEventListener('afterprint', onAfter);
    const mql = window.matchMedia?.('print');
    const onMedia = (e) => setPrinting(e.matches);
    mql?.addEventListener('change', onMedia);
    return () => {
      window.removeEventListener('beforeprint', onBefore);
      window.removeEventListener('afterprint', onAfter);
      mql?.removeEventListener('change', onMedia);
    };
  }, []);

  return (
    <section id="projects" className="section wrap">
      <SectionHead index="04" label={t.projects.label} title={t.projects.title} lead={t.projects.lead} />
      <Reveal>
        <ol className="works">
          {content.thesisProjects.map((p, i) => (
            <Work
              key={p.title}
              p={p}
              index={i}
              t={t}
              open={printing || open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </ol>
      </Reveal>
      <RepoIndex />
    </section>
  );
}
