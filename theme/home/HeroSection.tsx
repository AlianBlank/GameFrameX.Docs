import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '@rspress/core/runtime';
import { landingI18n, localeHref } from './i18n';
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

// 一条实测坐标画出的「线缆」：起点 = 节点芯片边缘，终点 = 协议卡片边缘中心
interface BusCable {
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone: 'engine' | 'server';
  row: number;
}

export default function HeroSection() {
  const lang = useLang();
  const t = (landingI18n[lang] || landingI18n.en).hero;

  const busRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // 引擎芯片在前、服务端芯片在后，顺序与下方 ref 回调一致
  const chipRefs = useRef<(HTMLElement | null)[]>([]);
  const [cables, setCables] = useState<BusCable[]>([]);

  useLayoutEffect(() => {
    const bus = busRef.current;
    const card = cardRef.current;
    if (!bus || !card) {
      return;
    }

    const measure = () => {
      const busRect = bus.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const hubY = cardRect.top + cardRect.height / 2 - busRect.top;

      const next: BusCable[] = [];
      chipRefs.current.forEach((chip) => {
        if (!chip) {
          return;
        }
        const engine = chip.dataset.side === 'engine';
        const rect = chip.getBoundingClientRect();
        const x1 = (engine ? rect.right : rect.left) - busRect.left;
        const y1 = rect.top + rect.height / 2 - busRect.top;
        const x2 = (engine ? cardRect.left : cardRect.right) - busRect.left;
        // 平滑线缆：两端水平切线的三次贝塞尔
        const dx = (x2 - x1) * 0.45;
        next.push({
          d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${hubY}, ${x2} ${hubY}`,
          x1,
          y1,
          x2,
          y2: hubY,
          tone: engine ? 'engine' : 'server',
          row: Number(chip.dataset.row) || 0,
        });
      });
      setCables(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bus);
    if (document.fonts) {
      document.fonts.ready.then(() => measure());
    }
    return () => observer.disconnect();
  }, [lang]);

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
                href={localeHref(lang, action.link)}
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
                <a className="rp-hero2__path" href={localeHref(lang, p.href)}>
                  {p.text}
                </a>
              </Fragment>
            ))}
          </nav>
        </div>

        <div className="rp-hero2__stage">
          <div className="rp-bus" ref={busRef}>
            <svg className="rp-bus__svg" aria-hidden="true">
              {cables.map((cable) => (
                <g
                  key={`${cable.tone}-${cable.row}`}
                  className={`rp-bus__cable rp-bus__cable--${cable.tone}`}
                >
                  <path className="rp-bus__line" d={cable.d} />
                  <circle
                    className="rp-bus__port"
                    cx={cable.x1}
                    cy={cable.y1}
                    r="2.5"
                  />
                  <circle
                    className="rp-bus__port rp-bus__port--hub"
                    cx={cable.x2}
                    cy={cable.y2}
                    r="3"
                  />
                  <circle
                    className="rp-bus__packet rp-bus__packet--req"
                    r="2.5"
                    style={
                      {
                        offsetPath: `path('${cable.d}')`,
                        '--row': cable.row,
                      } as React.CSSProperties
                    }
                  />
                  <circle
                    className="rp-bus__packet rp-bus__packet--resp"
                    r="2.5"
                    style={
                      {
                        offsetPath: `path('${cable.d}')`,
                        '--row': cable.row,
                      } as React.CSSProperties
                    }
                  />
                </g>
              ))}
            </svg>

            <div className="rp-bus__side rp-bus__side--engines">
              <span className="rp-bus__side-label">{t.enginesLabel}</span>
              {engineNames.map((name, i) => (
                <div key={name} className="rp-bus__row">
                  <span
                    className="rp-bus__node rp-bus__node--engine"
                    data-side="engine"
                    data-row={i}
                    ref={(el) => {
                      chipRefs.current[i] = el;
                    }}
                  >
                    <img
                      className="rp-bus__logo"
                      src={engineLogos[name]}
                      alt=""
                      loading="lazy"
                    />
                    <span className="rp-bus__name">{name}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="rp-bus__hub">
              <div className="rp-bus__card" ref={cardRef}>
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
                <div key={node.label} className="rp-bus__row">
                  <span
                    className="rp-bus__node rp-bus__node--server"
                    data-side="server"
                    data-row={i}
                    ref={(el) => {
                      chipRefs.current[engineNames.length + i] = el;
                    }}
                  >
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
