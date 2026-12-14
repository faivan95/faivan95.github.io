import { FiArrowUpRight, FiPhone } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Logo from './Logo.jsx';
import Reveal from './Reveal.jsx';
import { useI18n } from '../i18n/I18nProvider.jsx';

export default function Contact() {
  const { t, content } = useI18n();
  const { personal } = content;
  const [line1, line2] = t.contact.title;

  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <Reveal>
          <div className="label">
            <span className="idx" style={{ color: 'var(--accent)' }}>§06</span> {t.contact.label}
          </div>
          <h2 className="contact__title">
            {line1}
            <br />
            <em>{line2}</em>
          </h2>
          <p className="contact__lead">{t.contact.lead}</p>
          <a className="contact__email" href={`mailto:${personal.email}`}>
            {personal.email}
          </a>
          <div className="contact__links">
            <a href={personal.github} target="_blank" rel="noopener noreferrer">
              <FaGithub /> GitHub <FiArrowUpRight />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn /> LinkedIn <FiArrowUpRight />
            </a>
            <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>
              <FiPhone /> {personal.phone}
            </a>
          </div>
        </Reveal>

        <div className="contact__bottom">
          <Logo />
          <span>
            {t.contact.designed} {personal.name} · {t.contact.updated} {personal.lastUpdated.date},{' '}
            {personal.lastUpdated.place}
          </span>
          <a href="#about">{t.contact.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
