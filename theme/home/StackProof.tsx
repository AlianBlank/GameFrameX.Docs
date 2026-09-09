import { useLang } from '@rspress/core/runtime';
import { useScrollReveal } from './useScrollReveal';
import { landingI18n } from './i18n';
import './StackProof.css';

const engineLogos: Record<string, string> = {
  Unity: '/images/engines/unity.svg',
  Godot: '/images/engines/godot.svg',
};

// From: GameFrameX.Unity/Assets/Hotfix/Proto/Bag_100.cs
const protocolLines = [
  '// Proto/Bag_100.cs (shared)',
  '[ProtoContract]',
  '[MessageTypeHandler(((100) << 16) + 10)]',
  'public sealed class ReqBagInfo',
  '    : MessageObject, IRequestMessage',
  '{',
  '}',
  '',
  '[ProtoContract]',
  '[MessageTypeHandler(((100) << 16) + 11)]',
  'public sealed class RespBagInfo',
  '    : MessageObject, IResponseMessage',
  '{',
  '    [ProtoMember(1)]',
  '    public Dictionary<int, long> ItemDic { get; set; }',
  '',
  '    [ProtoMember(2047)]',
  '    public int ErrorCode { get; set; }',
  '}',
];

// From: GameFrameX.Unity/Assets/Hotfix/Manager/BagManager.cs
const clientLines = [
  '// Manager/BagManager.cs',
  'public async UniTask RequestGetBagInfo()',
  '{',
  '    var respBagInfo = await GameApp.Network',
  '        .GetNetworkChannel("network")',
  '        .Call<RespBagInfo>(new ReqBagInfo());',
  '',
  '    if (respBagInfo.ErrorCode != default) return;',
  '',
  '    foreach (var item in respBagInfo.ItemDic)',
  '        _itemDic[item.Key] = new BagItem',
  '        { ItemId = item.Key, Count = item.Value };',
  '}',
];

// From: GameFrameX.Server/GameFrameX.Hotfix/Logic/Player/Bag/ReqBagInfoHandler.cs
const serverLines = [
  '// Logic/Player/Bag/ReqBagInfoHandler.cs',
  '[MessageMapping(typeof(ReqBagInfo))]',
  'internal sealed class ReqBagInfoHandler',
  '    : PlayerRpcComponentHandler<',
  '        BagComponentAgent, ReqBagInfo, RespBagInfo>',
  '{',
  '    protected override async Task ActionAsync(',
  '        ReqBagInfo request, RespBagInfo response)',
  '    {',
  '        await ComponentAgent.OnReqBagInfoAsync(',
  '            NetWorkChannel, request, response);',
  '    }',
  '}',
];

function CodePanel({ lines, filename }: { lines: string[]; filename: string }) {
  return (
    <div className="rp-code2">
      <div className="rp-code2__bar">
        <span className="rp-code2__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="rp-code2__file">{filename}</span>
      </div>
      <pre className="rp-code2__pre">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="rp-code2__line">
              <span className="rp-code2__ln">{i + 1}</span>
              <span className={line.trimStart().startsWith('//') ? 'rp-code2__comment' : ''}>
                {line || ' '}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default function StackProof() {
  const { ref, isVisible } = useScrollReveal();
  const lang = useLang();
  const translations = landingI18n[lang] || landingI18n.en;
  const { stack, engines } = translations;

  return (
    <section
      ref={ref}
      className={`rp-landing-section ${isVisible ? 'rp-landing--visible' : ''}`}
    >
      <header className="rp-l-head">
        <p className="rp-l-eyebrow">{stack.eyebrow}</p>
        <h2 className="rp-l-title">{stack.title}</h2>
        <p className="rp-l-sub">{stack.subtitle}</p>
      </header>

      <div className="rp-stack__engines">
        {engines.map((engine, i) => (
          <div
            key={engine.name}
            className="rp-stack__engine rp-landing-card"
            style={{ '--stagger': i } as React.CSSProperties}
          >
            <img
              className="rp-stack__engine-logo"
              src={engineLogos[engine.name]}
              alt=""
              loading="lazy"
            />
            <div className="rp-stack__engine-text">
              <span className="rp-stack__engine-name">{engine.name}</span>
              <span className="rp-stack__engine-desc">{engine.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="rp-stack__platforms">
        <span className="rp-stack__platforms-label">
          {stack.platformsLabel}
        </span>
        {stack.platforms.map((platform) => (
          <span key={platform} className="rp-stack__platform">
            {platform}
          </span>
        ))}
      </p>

      <div className="rp-stack__code">
        <div className="rp-stack__end">
          <span className="rp-stack__role rp-stack__role--proto">
            {stack.protocolBadge}
          </span>
          <CodePanel lines={protocolLines} filename="Proto/Bag_100.cs" />
        </div>
        <div className="rp-stack__ends">
          <div className="rp-stack__end">
            <span className="rp-stack__role rp-stack__role--client">
              {stack.clientLabel}
            </span>
            <CodePanel lines={clientLines} filename="Manager/BagManager.cs" />
          </div>
          <div className="rp-stack__end">
            <span className="rp-stack__role rp-stack__role--server">
              {stack.serverLabel}
            </span>
            <CodePanel
              lines={serverLines}
              filename="Logic/Player/Bag/ReqBagInfoHandler.cs"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
