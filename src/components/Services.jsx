import { useLang, asset } from '../i18n.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function Services() {
  const { t, lang } = useLang();
  const s = t.services;
  const c = t.controls;
  return (
    <section id="services" className="section section-tint" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader id="services-title" eyebrow={s.eyebrow} title={s.title} text={s.text} />
        <div className="service-grid">
          {s.items.map((item) => (
            <article className="service-card" key={item.title}>
              <i className={`bi ${item.icon}`} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href="#contact" className="service-link" onClick={() => window.dispatchEvent(new CustomEvent('pick-service', { detail: item.title }))}>
                {s.request} <i className="bi bi-arrow-right flip-rtl" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <div className="tool-strip">
          <i className="bi bi-speedometer2" aria-hidden="true" />
          <div>
            <h3>{c.toolTitle}</h3>
            <p>{c.toolText}</p>
          </div>
          <a className="btn-gold" href={`${asset('tools/project-health-check/')}#${lang}`}>
            {c.toolCta} <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
