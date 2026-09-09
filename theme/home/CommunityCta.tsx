import { useEffect, useState } from 'react';
import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n, localeHref } from './i18n';
import './CommunityCta.css';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/GameFrameX/gameframex' },
  { label: 'Discord', href: 'https://discord.gg/VDWUjWMDw9' },
  {
    label: 'QQ',
    href: 'https://qm.qq.com/cgi-bin/qm/qr?k=sYFd1nv6m2KZIWFLorZ5pBR0AE5ZhbuL&jump_from=webapi&authKey=oCu+uoL3n35fT5SEt7iLgGtROPxh31n/rHUxRlp0w1f+j38W4tKBuWyRH3KEdwHN',
  },
  { label: 'Bilibili', href: 'https://www.bilibili.com/video/BV1yrpeepEn7' },
];

export default function CommunityCta() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const t = (landingI18n[lang] || landingI18n.en).community;
  // Live star count replaces the static fallback in i18n when the GitHub API
  // is reachable; on failure (rate limit / blocked) the static value stays.
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch('https://api.github.com/repos/GameFrameX/GameFrameX')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === 'number') {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div
      ref={ref}
      className={`rp-landing-section rp-community ${isVisible ? 'rp-landing--visible' : ''}`}
    >
      <div className="rp-community__metrics">
        {t.metrics.map((metric, i) => (
          <div key={metric.label} className="rp-community__metric">
            <span className="rp-community__metric-value">
              {i === 0 && stars !== null ? `${stars}★` : metric.value}
            </span>
            <span className="rp-community__metric-label">{metric.label}</span>
            {i < t.metrics.length - 1 && (
              <span className="rp-community__metric-sep" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <section className="rp-community__band">
        <div className="rp-community__copy">
          <h2 className="rp-community__title">{t.ctaTitle}</h2>
          <p className="rp-community__subtitle">{t.ctaSubtitle}</p>
        </div>
        <div className="rp-community__actions">
          <a
            className="rp-community__btn rp-community__btn--primary"
            href={localeHref(lang, '/client/unity/')}
          >
            {t.primary}
          </a>
          <a
            className="rp-community__btn rp-community__btn--ghost"
            href="https://github.com/GameFrameX/gameframex"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.secondary}
          </a>
        </div>
        <div className="rp-community__social">
          <span className="rp-community__social-label">{t.socialTitle}</span>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              className="rp-community__social-link"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="rp-community__social-icon"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
