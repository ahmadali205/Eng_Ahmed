import { useCallback, useState } from 'react';
import { useLang, asset } from '../i18n.jsx';
import SectionHeader from './SectionHeader.jsx';
import { Lightbox } from './Projects.jsx';

const full = (img) => `images/projects/${img}.jpg`;
const small = (img) => `images/projects/${img}-sm.jpg`;

export default function FieldGallery() {
  const { t } = useLang();
  const f = t.field;
  const [index, setIndex] = useState(null);
  const images = f.items.map((it) => full(it.img));
  const close = useCallback(() => setIndex(null), []);
  const move = useCallback((step) => setIndex((i) => (i + step + images.length) % images.length), [images.length]);

  return (
    <section id="field" className="section" aria-labelledby="field-title">
      <div className="container">
        <SectionHeader id="field-title" eyebrow={f.eyebrow} title={f.title} text={f.text} />
        <div className="field-grid">
          {f.items.map((it, i) => (
            <figure key={it.img} className={`field-item field-${i}`}>
              <button type="button" onClick={() => setIndex(i)} aria-label={it.caption}>
                <img src={asset(small(it.img))} alt={it.caption} loading="lazy" />
              </button>
              <figcaption>{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          title={f.items[index].caption}
          onClose={close}
          onMove={move}
          labels={t.projects}
        />
      )}
    </section>
  );
}
