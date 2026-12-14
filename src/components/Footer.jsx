import { useLang } from '../i18n.jsx';
import { contact } from '../content/profile.js';

const LINKS = ['about', 'services', 'projects', 'skills', 'experience', 'contact'];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cols">
          <div>
            <p className="footer-name">{t.hero.name}</p>
            <p>{t.footer.tagline}</p>
          </div>
          <nav aria-label={t.nav.menu}>
            <ul>
              {LINKS.map((id) => (
                <li key={id}><a href={`#${id}`}>{t.nav[id]}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p><a href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a></p>
            <p><a href={`https://wa.me/${contact.whatsappNumber}`} dir="ltr">{contact.whatsappDisplay}</a></p>
            <p><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}</span>
        </div>
      </div>
      <a className="to-top" href="#home" aria-label={t.footer.top}>
        <i className="bi bi-chevron-up" aria-hidden="true" />
      </a>
    </footer>
  );
}
