import { useLang, asset } from '../i18n.jsx';
import { photo, cv } from '../content/profile.js';

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-split">
          <div className="about-media">
            <span className="about-block" aria-hidden="true" />
            <img src={asset(photo)} alt={t.hero.name} width="943" height="1179" />
            {cv.available && (
              <a className="about-cta" href={asset(cv.file)} download>
                <span>{t.hero.downloadCv}</span>
                <i className="bi bi-arrow-down" aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="about-panel">
            <span className="eyebrow">{a.eyebrow}</span>
            <h2 id="about-title">{a.title}</h2>
            <div className="prose">
              {a.summary.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="strength-list">
              {a.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pillars">
          {a.credentials.map((c) => (
            <div key={c.label} className="pillar">
              <i className={`bi ${c.icon}`} aria-hidden="true" />
              <h3>{c.label}</h3>
              <p>{c.value}</p>
              {c.link && (
                <a className="pillar-link" href={c.link} target="_blank" rel="noopener noreferrer">
                  {c.linkText} <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
