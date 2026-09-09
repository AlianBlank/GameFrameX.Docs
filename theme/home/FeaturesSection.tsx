import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n } from './i18n';
import './FeaturesSection.css';

function FeatureIcon({ name }: { name: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  } as const;

  if (name === 'signal') {
    return (
      <svg className="rp-features2__svg" {...common}>
        <circle cx="12" cy="12" r="2" />
        <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
      </svg>
    );
  }

  if (name === 'ruler') {
    return (
      <svg className="rp-features2__svg" {...common}>
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    );
  }

  return (
    <svg className="rp-features2__svg" {...common}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export default function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const translations = landingI18n[lang] || landingI18n.en;
  const { featuresSection: fs, features, architecture } = translations;

  return (
    <section
      ref={ref}
      className={`rp-landing-section ${isVisible ? 'rp-landing--visible' : ''}`}
    >
      <header className="rp-l-head">
        <p className="rp-l-eyebrow">{fs.eyebrow}</p>
        <h2 className="rp-l-title">{fs.title}</h2>
      </header>

      <div className="rp-features2">
        {features.map((feature, i) => (
          <div
            key={feature.question}
            className="rp-features2__card rp-landing-card"
            style={{ '--stagger': i } as React.CSSProperties}
          >
            <span className="rp-features2__icon">
              <FeatureIcon name={feature.icon} />
            </span>
            <h3 className="rp-features2__title">{feature.question}</h3>
            <p className="rp-features2__pain">{feature.pain}</p>
            <p className="rp-features2__gain">{feature.gain}</p>
          </div>
        ))}
      </div>

      <div className="rp-arch2">
        <h3 className="rp-arch2__title">{fs.architectureTitle}</h3>
        <p className="rp-arch2__sub">{fs.architectureSubtitle}</p>
        <ol className="rp-arch2__steps">
          {architecture.phases.map((phase, i) => (
            <li
              key={phase.title}
              className="rp-arch2__step rp-landing-card"
              style={{ '--stagger': i } as React.CSSProperties}
            >
              <span className="rp-arch2__audience">{phase.audience}</span>
              <span className="rp-arch2__name">{phase.title}</span>
              <div className="rp-arch2__caps">
                {phase.capabilities.map((cap) => (
                  <span key={cap} className="rp-arch2__cap">
                    {cap}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <p className="rp-arch2__baseline">{architecture.baseline}</p>
      </div>
    </section>
  );
}
