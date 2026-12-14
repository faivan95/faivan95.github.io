import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// "Technical University of Munich (TUM)" → "TUM" for the outlined watermark.
const shortName = (institution) =>
  institution.match(/\(([^)]+)\)/)?.[1] ?? institution.split(/[ ,]/)[0];

export default function Education() {
  const { t, content } = useI18n();
  return (
    <section id="education" className="section wrap">
      <SectionHead index="03" label={t.education.label} title={t.education.title} />
      <div className="degrees">
        {content.education.map((e, i) => (
          <Reveal className="degree" key={e.degree} delay={i * 0.08}>
            <span className="degree__mark" aria-hidden="true">
              {shortName(e.institution)}
            </span>
            <span className="degree__period">{e.period}</span>
            <h3 className="degree__title">{e.degree}</h3>
            <div className="degree__inst">{e.institution}</div>
            <div className="degree__focus">
              <span className="label">{t.education.focus}</span>
              <ul>
                {e.focus.map((f) => (
                  <li key={f} className="pill">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
