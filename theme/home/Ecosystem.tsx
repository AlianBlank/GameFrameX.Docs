import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n } from './i18n';
import './Ecosystem.css';

function resolveHref(lang: string, href: string) {
  return href.startsWith('/') ? `/${lang}${href}` : href;
}

function ArrowIcon({ external }: { external: boolean }) {
  return (
    <svg
      className="rp-eco__arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {external ? (
        <path d="M7 17 17 7M7 7h10v10" />
      ) : (
        <path d="M5 12h14m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

export default function Ecosystem() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const t = (landingI18n[lang] || landingI18n.en).ecosystem;

  return (
    <section
      ref={ref}
      className={`rp-landing-section ${isVisible ? 'rp-landing--visible' : ''}`}
    >
      <header className="rp-l-head">
        <p className="rp-l-eyebrow">{t.eyebrow}</p>
        <h2 className="rp-l-title">{t.title}</h2>
        <p className="rp-l-sub">{t.subtitle}</p>
      </header>

      <div className="rp-eco__grid">
        <div>
          <h3 className="rp-eco__heading">{t.repositoriesTitle}</h3>
          <div className="rp-eco__repos">
            {t.repositories.map((repo, i) => {
              const isExternal = !repo.href.startsWith('/');
              return (
                <a
                  key={repo.href}
                  className="rp-eco__repo rp-landing-card"
                  href={resolveHref(lang, repo.href)}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  style={{ '--stagger': i } as React.CSSProperties}
                >
                  <span className="rp-eco__repo-title">{repo.title}</span>
                  <span className="rp-eco__repo-desc">{repo.desc}</span>
                  <ArrowIcon external={isExternal} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="rp-eco__heading">{t.nextTitle}</h3>
          <div className="rp-eco__next rp-landing-card">
            {t.next.map((item) => {
              const isExternal = !item.href.startsWith('/');
              return (
                <a
                  key={item.href}
                  className="rp-eco__next-row"
                  href={resolveHref(lang, item.href)}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                >
                  <span className="rp-eco__next-text">
                    <span className="rp-eco__next-title">{item.title}</span>
                    <span className="rp-eco__next-desc">{item.desc}</span>
                  </span>
                  <ArrowIcon external={isExternal} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
