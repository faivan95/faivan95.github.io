import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

// Highlights the site owner's name inside the author list, e.g. "F. A. Ivan".
function Authors({ authors, mark }) {
  const i = authors.indexOf(mark);
  if (i === -1) return authors;
  return (
    <>
      {authors.slice(0, i)}
      <mark>{mark}</mark>
      {authors.slice(i + mark.length)}
    </>
  );
}

export default function Publications() {
  const { t, content } = useI18n();
  const { publications, certifications, personal } = content;
  // "Farhan Abid Ivan" → "F. A. Ivan"
  const parts = personal.name.split(' ');
  const citedAs = [...parts.slice(0, -1).map((p) => `${p[0]}.`), parts.at(-1)].join(' ');

  return (
    <section id="publications" className="section wrap">
      <SectionHead index="05" label={t.publications.label} title={t.publications.title} />
      <div className="pubs">
        {publications.map((p, i) => (
          <Reveal as="article" className="citation" key={p.title}>
            <div className="citation__ref">
              <span>[{i + 1}]</span>
              <span>
                {t.publications.published} · {p.date}
              </span>
            </div>
            <h3 className="citation__title">“{p.title}”</h3>
            <div className="citation__authors">
              <Authors authors={p.authors} mark={citedAs} />
            </div>
            <div className="citation__venue">
              {p.venue} — {p.place}
            </div>
            {p.links?.length > 0 && (
              <div className="citation__links">
                {p.links.map((l) => (
                  <a key={l.url} className="citation__link" href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} <FiArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        ))}

        <Reveal className="certs" delay={0.08}>
          <h3>{t.publications.certs}</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.title}>
                <span className="certs__issuer">{c.issuer}</span>
                <span>{c.title}</span>
                {c.date && <span className="certs__date">{c.date}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
