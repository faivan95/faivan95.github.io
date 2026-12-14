import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

function Meter({ level }) {
  return (
    <span className="meter" role="img" aria-label={`${level} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= level ? 'on' : undefined} />
      ))}
    </span>
  );
}

// Tile size by position: first category is the big dark tile, the last one spans two columns.
const tileClass = (i, total) => {
  if (i === 0) return 'tile tile--hero';
  if (i === total - 1) return 'tile tile--wide';
  return 'tile';
};

export default function Stack() {
  const { t, content } = useI18n();
  const { skillCategories, languages } = content;

  return (
    <section id="stack" className="section wrap">
      <SectionHead index="01" label={t.stack.label} title={t.stack.title} lead={t.stack.lead} />

      <div className="bento">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.title} className={tileClass(i, skillCategories.length)} delay={(i % 4) * 0.06}>
            <div className="tile__head">
              <h3 className="tile__title">{cat.title}</h3>
              <span className="tile__count">{String(cat.skills.length).padStart(2, '0')}</span>
            </div>
            <ul className="skills">
              {cat.skills.map((s) => (
                <li className="skill" key={s.name}>
                  <span className="skill__name">{s.name}</span>
                  <Meter level={s.level} />
                </li>
              ))}
            </ul>
            {i === 0 && <span className="tile__hint">{t.stack.levelHint}</span>}
          </Reveal>
        ))}

        <Reveal className="tile tile--wide" delay={0.1}>
          <div className="tile__head">
            <h3 className="tile__title">{t.stack.spoken}</h3>
            <span className="tile__count">{String(languages.length).padStart(2, '0')}</span>
          </div>
          {languages.map((l) => (
            <div className="lang-row" key={l.name}>
              <div className="lang-row__top">
                <span className="lang-row__name">{l.name}</span>
                <span className="pill">{l.level}</span>
              </div>
              {l.note && <div className="lang-row__note">{l.note}</div>}
              <div className="bar">
                <span style={{ width: `${l.percent}%` }} />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
