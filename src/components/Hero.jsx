import { useLang, asset } from '../i18n.jsx';
import { cv } from '../content/profile.js';

const HERO_BG = 'images/projects/lulu-structure-2.jpg';
const STAT_ICONS = ['bi-hourglass-split', 'bi-truck', 'bi-people'];

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <header id="home" className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${asset(HERO_BG)})` }} aria-hidden="true" />
      <div className="container hero-inner">
        <p className="hero-now">
          <span className="now-dot" aria-hidden="true" />
          <span className="now-label">{h.nowLabel}</span> {h.now}
        </p>
        <h1>{h.name}</h1>
        <p className="hero-titles">{h.titles.join(' · ')}</p>
        <p className="hero-statement">{h.statement}</p>
        <div className="hero-actions">
          <a className="btn-gold" href="#contact">
            {t.contact.title} <i className="bi bi-arrow-right flip-rtl" aria-hidden="true" />
          </a>
          {cv.available && (
            <a className="btn-outline-light-custom" href={asset(cv.file)} download>
              <i className="bi bi-download" aria-hidden="true" /> {h.downloadCv}
            </a>
          )}
        </div>
      </div>
      <div className="stats-band">
        <div className="container">
          <dl className="hero-stats">
            {t.stats.map((st, i) => (
              <div key={st.label}>
                <i className={`bi ${STAT_ICONS[i] || 'bi-check2-circle'}`} aria-hidden="true" />
                <dt>{st.label}</dt>
                <dd dir="ltr">{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}
