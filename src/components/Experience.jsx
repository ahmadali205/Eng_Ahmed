import { useState } from 'react';
import { useLang } from '../i18n.jsx';
import { careerRanges } from '../content/profile.js';
import SectionHeader from './SectionHeader.jsx';

// Schedule bar: each role drawn from its start to its end (null = today).
const now = new Date();
const NOW = now.getFullYear() + now.getMonth() / 12;
const FROM = 2016;
const TO = Math.max(2026, now.getFullYear());
const YEARS = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i);
const pct = (y) => ((y - FROM) / (TO + 1 - FROM)) * 100;

function Progress({ value, status }) {
  return (
    <div className="progress-line">
      <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={status}>
        <span style={{ width: `${value}%` }} className={value >= 100 ? 'is-done' : ''} />
      </div>
      <span className="progress-value" dir="ltr">{value}%</span>
      <span className={`status-chip${value >= 100 ? ' is-done' : ''}`}>{status}</span>
    </div>
  );
}

export { Progress };

export default function Experience() {
  const { t } = useLang();
  const e = t.experience;
  const [openId, setOpenId] = useState(e.items[0].id);

  return (
    <section id="experience" className="section section-tint" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader id="experience-title" eyebrow={e.eyebrow} title={e.title} text={e.hint} />

        <div className="schedule" role="group" aria-label={e.title}>
          <div className="schedule-years" aria-hidden="true">
            {YEARS.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
          <div className="schedule-track">
            <span className="schedule-today" style={{ insetInlineStart: `${pct(NOW)}%` }} aria-hidden="true" />
            {e.items
              .filter((item) => careerRanges[item.id])
              .map((item) => {
                const [start, endRaw] = careerRanges[item.id];
                const end = endRaw ?? NOW;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`schedule-bar${openId === item.id ? ' is-selected' : ''}${item.current ? ' is-current' : ''}`}
                    style={{ insetInlineStart: `${pct(start)}%`, width: `${pct(end) - pct(start)}%` }}
                    onClick={() => setOpenId(item.id)}
                    title={`${item.role} · ${item.dates}`}
                  >
                    <span className="visually-hidden">
                      {item.role}, {item.dates}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>

        <ol className="timeline">
          {e.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li key={item.id} className={`timeline-item${isOpen ? ' is-open' : ''}${item.current ? ' is-current' : ''}`}>
                <span className="timeline-dot" aria-hidden="true" />
                <button
                  type="button"
                  className="timeline-head"
                  aria-expanded={isOpen}
                  aria-controls={`role-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span className="timeline-dates">{item.dates}</span>
                  <span className="timeline-role">{item.role}</span>
                  <span className="timeline-meta">
                    <span className="timeline-company">{item.company}</span>
                    <span aria-hidden="true"> · </span>
                    {item.context}
                  </span>
                  <i className="bi bi-chevron-down timeline-chevron" aria-hidden="true" />
                </button>
                <div id={`role-${item.id}`} className="timeline-body" hidden={!isOpen}>
                  {item.projects && (
                    <div className="role-projects">
                      <h4>{e.projectsLabel}</h4>
                      {item.projects.map((pr) => (
                        <div className="role-project" key={pr.name}>
                          <span className="role-project-name">{pr.name}</span>
                          {pr.progress != null && <Progress value={pr.progress} status={pr.status} />}
                        </div>
                      ))}
                    </div>
                  )}
                  <ul>
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
