import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n } from './i18n';
import './Versus.css';

export default function Versus() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const { versus } = landingI18n[lang] || landingI18n.en;

  return (
    <section
      ref={ref}
      className={`rp-landing-section ${isVisible ? 'rp-landing--visible' : ''}`}
    >
      <header className="rp-l-head">
        <p className="rp-l-eyebrow">{versus.eyebrow}</p>
        <h2 className="rp-l-title">{versus.title}</h2>
      </header>

      <div className="rp-versus">
        <div className="rp-versus__col rp-versus__col--before rp-landing-card">
          <span className="rp-versus__tag">{versus.beforeLabel}</span>
          <ul className="rp-versus__list">
            {versus.beforeItems.map((item) => (
              <li key={item} className="rp-versus__item">
                <span className="rp-versus__mark" aria-hidden="true">
                  ✗
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <span className="rp-versus__badge" aria-hidden="true">
          vs
        </span>
        <div className="rp-versus__col rp-versus__col--after rp-landing-card">
          <span className="rp-versus__tag">{versus.afterLabel}</span>
          <ul className="rp-versus__list">
            {versus.afterItems.map((item) => (
              <li key={item} className="rp-versus__item">
                <span className="rp-versus__mark" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
