import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Experience() {
  const { t, content } = useI18n();
  return (
    <section id="experience" className="section wrap">
      <SectionHead
        index="02"
        label={t.experience.label}
        title={t.experience.title}
        lead={t.experience.lead}
      />
      <ol className="jobs">
        {content.experience.map((job) => (
          <Reveal as="li" className="job" key={`${job.company}-${job.period}`}>
            <div className="job__period">{job.period}</div>
            <div>
              <h3 className="job__company">{job.company}</h3>
              <div className="job__role">{job.role}</div>
              <ul className="job__bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="job__tech">
                {job.tech.map((x) => (
                  <span className="pill" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            </div>
            <div className="job__loc">{job.location}</div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
