import { useRef } from 'react';
import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n } from './i18n';
import './Showcase.css';

interface GameAsset {
  id: string;
  icon: string;
  cover: string;
  stores: { label: string; href?: string }[];
}

// Order must match the `showcase.games` arrays in i18n.ts
const GAME_ASSETS: GameAsset[] = [
  {
    id: 'animalgarden',
    icon: '/images/showcase/animalgarden-icon.png',
    cover: '/images/showcase/animalgarden-1.jpg',
    stores: [
      { label: 'App Store', href: 'https://apps.apple.com/jp/app/id6754603435' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.dwjp.gp' },
    ],
  },
  {
    id: 'bbq',
    icon: '/images/showcase/bbq-icon.png',
    cover: '/images/showcase/bbq-1.jpg',
    stores: [
      { label: 'TapTap', href: 'https://www.taptap.cn/app/384964' },
      { label: 'App Store', href: 'https://apps.apple.com/cn/app/id6695731648' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.smartdog.bbq' },
    ],
  },
  {
    id: 'lianxu',
    icon: '/images/showcase/lianxu-icon.png',
    cover: '/images/showcase/lianxu-3.jpg',
    stores: [
      { label: 'TapTap', href: 'https://www.taptap.cn/app/834077' },
      { label: 'App Store', href: 'https://apps.apple.com/cn/app/id6767831562' },
      { label: '鸿蒙', href: 'https://appgallery.huawei.com/app/detail?id=com.zlsj.lxhb.hmos.huawei' },
      { label: '抖音' },
      { label: '支付宝' },
      { label: '快手' },
    ],
  },
  {
    id: 'yccy',
    icon: '/images/showcase/yccy-icon.png',
    cover: '/images/showcase/yccy-1.jpg',
    stores: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.yjbwz.app.game' },
    ],
  },
];

function Chevron({ dir }: { dir: -1 | 1 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === -1 ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

function StoreLinks({ stores }: { stores: GameAsset['stores'] }) {
  return (
    <div className="rp-showcase__stores">
      {stores.map((store) =>
        store.href ? (
          <a
            key={store.label}
            className="rp-showcase__store"
            href={store.href}
            target="_blank"
            rel="noreferrer"
          >
            {store.label}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="rp-showcase__store-icon"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        ) : (
          <span key={store.label} className="rp-showcase__store rp-showcase__store--plain">
            {store.label}
          </span>
        ),
      )}
    </div>
  );
}

export default function Showcase() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const t = (landingI18n[lang] || landingI18n.en).showcase;
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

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

      <div className="rp-showcase__viewport">
        <button
          type="button"
          className="rp-showcase__nav rp-showcase__nav--prev"
          aria-label={t.prev}
          onClick={() => scroll(-1)}
        >
          <Chevron dir={-1} />
        </button>
        <div className="rp-showcase__track" ref={trackRef}>
          {GAME_ASSETS.map((asset, i) => {
          const game = t.games[i];
          return (
            <article key={asset.id} className="rp-showcase__card rp-landing-card">
              <div className="rp-showcase__head">
                <img
                  className="rp-showcase__icon"
                  src={asset.icon}
                  alt=""
                  loading="lazy"
                />
                <div className="rp-showcase__titles">
                  <span className="rp-showcase__name">{game.name}</span>
                  <span className="rp-showcase__sub">{game.sub}</span>
                </div>
              </div>
              <img
                className="rp-showcase__shot"
                src={asset.cover}
                alt={game.name}
                loading="lazy"
              />
              <p className="rp-showcase__company">{game.company}</p>
              <p className="rp-showcase__desc rp-showcase__desc--clamp">
                {game.desc}
              </p>
              <StoreLinks stores={asset.stores} />
            </article>
          );
        })}
        </div>
        <button
          type="button"
          className="rp-showcase__nav rp-showcase__nav--next"
          aria-label={t.next}
          onClick={() => scroll(1)}
        >
          <Chevron dir={1} />
        </button>
      </div>
    </section>
  );
}
