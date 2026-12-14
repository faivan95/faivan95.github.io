import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiPrinter } from 'react-icons/fi';
import { useI18n } from '../i18n/I18nProvider.jsx';

const TIME_ZONE = 'Europe/Berlin';

function useClock(locale) {
  const format = () =>
    new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: TIME_ZONE,
      timeZoneName: 'short',
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    setTime(format());
    const id = setInterval(() => setTime(format()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  return time;
}

const rise = (i) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const { t, lang, content } = useI18n();
  const { personal, highlights, experience } = content;
  const time = useClock(lang === 'de' ? 'de-DE' : 'en-GB');
  const current = experience[0];

  // Last word of the name is set in italic accent: "Farhan Abid / Ivan."
  const words = personal.name.split(' ');
  const last = words.pop();

  return (
    <section id="about" className="hero wrap">
      <motion.div className="hero__meta" {...rise(0)}>
        <span>
          <span className="dot" aria-hidden="true" />
          {personal.location}
        </span>
        <span>
          {t.hero.localTime} {time}
        </span>
        <span className="push">
          {t.hero.portfolio} — {new Date().getFullYear()}
        </span>
      </motion.div>

      <motion.h1 className="hero__name" {...rise(1)}>
        {words.join(' ')}
        <br />
        <em>{last}</em>.
      </motion.h1>

      <motion.div className="hero__role" {...rise(2)}>
        <span className="hero__role-title">{personal.title}</span>
        <span className="hero__stackline">{personal.tagline[1]}</span>
      </motion.div>

      <div className="hero__grid">
        <motion.div {...rise(3)}>
          <p className="hero__about">{personal.about}</p>

          {current && (
            <div className="hero__current">
              <span className="pill">{t.hero.currently}</span>
              <span>
                <strong>{current.role}</strong> {t.hero.at} {current.company}
              </span>
            </div>
          )}

          <div className="hero__actions">
            <a className="btn btn--solid" href="#projects">
              {t.hero.seeWork} <FiArrowDown />
            </a>
            <a className="btn btn--ghost" href={`mailto:${personal.email}`}>
              {t.hero.email} <FiArrowUpRight />
            </a>
            <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
              {t.hero.printCv} <FiPrinter />
            </button>
          </div>
        </motion.div>

        <motion.figure className="figure" {...rise(4)}>
          <div className="figure__frame">
            <img src={personal.avatar} alt={personal.name} width="600" height="600" />
            <span className="figure__tag">{t.hero.fig}</span>
          </div>
          <figcaption>
            <span>{t.hero.fig} — {t.hero.figCaption}</span>
          </figcaption>
        </motion.figure>
      </div>

      <motion.dl className="highlights" {...rise(5)}>
        {highlights.map((h) => (
          <div className="highlight" key={h.label}>
            <dt className="highlight__value">{h.value}</dt>
            <dd className="highlight__label" style={{ margin: 0 }}>
              {h.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
