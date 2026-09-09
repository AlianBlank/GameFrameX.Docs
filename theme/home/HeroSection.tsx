import { Fragment } from 'react';
import { useLang } from '@rspress/core/runtime';
import { landingI18n } from './i18n';
import './HeroSection.css';

const engineLogos: Record<string, string> = {
  Unity: '/images/engines/unity.svg',
  Godot: '/images/engines/godot.svg',
};

const engineNames = ['Unity', 'Godot'];

const serverNodes = [
  { icon: 'server', label: 'C# Server' },
  { icon: 'database', label: 'MongoDB' },
  { icon: 'container', label: 'Docker' },
  { icon: 'sliders', label: 'Admin' },
] as const;

function ServerIcon({ kind }: { kind: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  } as const;

  if (kind === 'database') {
    return (
      <svg className="rp-bus__icon" {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14a8 3 0 0 0 16 0V5" />
        <path d="M4 12a8 3 0 0 0 16 0" />
      </svg>
    );
  }

  if (kind === 'container') {
    return (
      <svg className="rp-bus__icon" {...common}>
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="M3.3 7 12 12l8.7-5" />
        <path d="M12 22V12" />
      </svg>
    );
  }

  if (kind === 'sliders') {
    return (
      <svg className="rp-bus__icon" {...common}>
        <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
        <path d="M1 14h6M9 8h6M17 16h6" />
      </svg>
    );
  }

  return (
    <svg className="rp-bus__icon" {...common}>
      <rect x="2" y="3" width="20" height="7" rx="2" />
      <rect x="2" y="14" width="20" height="7" rx="2" />
      <path d="M6 6.5h.01M6 17.5h.01" />
    </svg>
  );
}

export default function HeroSection() {
  const lang = useLang();
  const t = (landingI18n[lang] || landingI18n.en).hero;

  return (
    <section className="rp-hero2">
      <div className="rp-hero2__inner">
        <div className="rp-hero2__copy">
          <p className="rp-hero2__eyebrow">{t.eyebrow}</p>
          <h1 className="rp-hero2__title">{t.title}</h1>
          <p className="rp-hero2__tagline">{t.tagline}</p>
          <div className="rp-hero2__actions">
            {t.actions.map((action) => (
              <a
                key={action.link}
                href={`/${lang}${action.link}`}
                className={`rp-hero2__btn rp-hero2__btn--${action.theme}`}
              >
                {action.text}
              </a>
            ))}
          </div>
          <nav className="rp-hero2__paths" aria-label={t.pathsLabel}>
            <span className="rp-hero2__paths-label">{t.pathsLabel}</span>
            {t.paths.map((p, i) => (
              <Fragment key={p.href}>
                {i > 0 && (
                  <span className="rp-hero2__sep" aria-hidden="true">
                    /
                  </span>
                )}
                <a className="rp-hero2__path" href={`/${lang}${p.href}`}>
                  {p.text}
                </a>
              </Fragment>
            ))}
          </nav>
        </div>

        <div className="rp-hero2__stage">
          <div className="rp-bus">
            <div className="rp-bus__side rp-bus__side--engines">
              <span className="rp-bus__side-label">{t.enginesLabel}</span>
              {engineNames.map((name, i) => (
                <div
                  key={name}
                  className="rp-bus__row"
                  style={{ '--row': i } as React.CSSProperties}
                >
                  <span className="rp-bus__node rp-bus__node--engine">
                    <img
                      className="rp-bus__logo"
                      src={engineLogos[name]}
                      alt=""
                      loading="lazy"
                    />
                    <span className="rp-bus__name">{name}</span>
                  </span>
                  <span className="rp-bus__wire rp-bus__wire--engine">
                    <i className="rp-bus__packet rp-bus__packet--req" />
                    <i className="rp-bus__packet rp-bus__packet--resp" />
                  </span>
                </div>
              ))}
            </div>

            <div className="rp-bus__hub">
              <div className="rp-bus__card">
                <span className="rp-bus__badge">{t.busLabel}</span>
                <span className="rp-bus__file">{t.busTitle}</span>
                <pre className="rp-bus__code">
                  <code>
                    <span className="rp-bus__kw">message</span>{' '}
                    ReqBagInfo {'{'}{'}'}
                    {'\n'}
                    {'\n'}
                    <span className="rp-bus__kw">message</span>{' '}
                    RespBagInfo {'{'}
                    {'\n'}
                    {'  '}
                    <span className="rp-bus__type">map</span>
                    {'<'}
                    <span className="rp-bus__num">int32</span>
                    {', '}
                    <span className="rp-bus__num">int64</span>
                    {'>'} items ={' '}
                    <span className="rp-bus__num">1</span>;
                    {'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
              <p className="rp-bus__caption">{t.busCaption}</p>
            </div>

            <div className="rp-bus__side rp-bus__side--servers">
              <span className="rp-bus__side-label">{t.serversLabel}</span>
              {serverNodes.map((node, i) => (
                <div
                  key={node.label}
                  className="rp-bus__row"
                  style={{ '--row': i } as React.CSSProperties}
                >
                  <span className="rp-bus__wire rp-bus__wire--server">
                    <i className="rp-bus__packet rp-bus__packet--req" />
                    <i className="rp-bus__packet rp-bus__packet--resp" />
                  </span>
                  <span className="rp-bus__node rp-bus__node--server">
                    <ServerIcon kind={node.icon} />
                    <span className="rp-bus__name">{node.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
