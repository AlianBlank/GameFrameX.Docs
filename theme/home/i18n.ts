export interface LandingTranslations {
  hero: {
    eyebrow: string;
    title: string;
    tagline: string;
    actions: { theme: 'brand' | 'alt'; text: string; link: string }[];
    pathsLabel: string;
    paths: { text: string; href: string }[];
    busTitle: string;
    busLabel: string;
    busCaption: string;
    enginesLabel: string;
    serversLabel: string;
  };
  featuresSection: {
    eyebrow: string;
    title: string;
    architectureTitle: string;
    architectureSubtitle: string;
  };
  features: {
    icon: 'link' | 'signal' | 'ruler';
    question: string;
    pain: string;
    gain: string;
  }[];
  architecture: {
    phases: {
      title: string;
      audience: string;
      capabilities: string[];
    }[];
    baseline: string;
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    protocolBadge: string;
    clientLabel: string;
    serverLabel: string;
  };
  engines: { name: string; desc: string }[];
  quickStart: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prerequisitesTitle: string;
    prerequisites: string[];
    sourceLabel: string;
    dockerLabel: string;
    sourceLines: { text: string; isComment: boolean }[];
    dockerLines: { text: string; isComment: boolean }[];
    copy: string;
    copied: string;
    guideText: string;
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    subtitle: string;
    repositoriesTitle: string;
    repositories: {
      title: string;
      desc: string;
      href: string;
    }[];
    nextTitle: string;
    next: {
      title: string;
      desc: string;
      href: string;
    }[];
  };
  community: {
    metrics: { value: string; label: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
    primary: string;
    secondary: string;
    socialTitle: string;
  };
}

const en: LandingTranslations = {
  hero: {
    eyebrow: '// unified C# game stack',
    title: 'One C# contract. Every engine. One server.',
    tagline:
      "Don't want to learn another backend language — or maintain two copies of your protocol — just to add multiplayer? One C# contract, ProtoBuf codegen for both ends, from solo prototype to live operations.",
    actions: [
      { theme: 'brand', text: 'Quick Start', link: '/client/unity/' },
      { theme: 'alt', text: 'Server Guide', link: '/server/' },
    ],
    pathsLabel: 'Docs',
    paths: [
      { text: 'Unity Client', href: '/client/unity/' },
      { text: 'Server', href: '/server/' },
      { text: 'ProtoBuf', href: '/protobuf/' },
      { text: 'Config', href: '/config/' },
      { text: 'Docker', href: '/docker/' },
      { text: 'Tools', href: '/tools/' },
    ],
    busTitle: '.proto',
    busLabel: 'Shared Protocol',
    busCaption: 'One definition — generated for both ends.',
    enginesLabel: 'Client Engines',
    serversLabel: 'Server Side',
  },
  featuresSection: {
    eyebrow: '// why gameframex',
    title: 'Three unifications, one stack',
    architectureTitle: 'Progressive Architecture',
    architectureSubtitle:
      'From solo prototype to live operations — the same framework grows with your game.',
  },
  features: [
    { icon: 'link', question: 'Learn another backend just to add multiplayer?', pain: 'In a typical stack the client is C# while the server is Node, Go, or Java — two languages, two ecosystems, two toolchains, and every task pays that tax twice.', gain: 'GameFrameX speaks C# on both ends. If you know C#, you can build the whole game — no context switching.' },
    { icon: 'signal', question: 'One field change, three places to update?', pain: 'A message class on the client, another on the server, serialization hand-written twice. Fields are synced by hand, and the spot you miss becomes a bug found during live integration.', gain: 'Define once in .proto, generate both ends — type-safe, forward-compatible, and the protocol doubles as documentation.' },
    { icon: 'ruler', question: 'Will the code still read itself at developer #10?', pain: 'Without conventions, every feature lands in a different structure, naming style, and message pattern. Onboarding runs on folklore instead of docs.', gain: 'Directory, naming, and message patterns are enforced. One developer or ten — the same code style, and new hires plug in on day one.' },
  ],
  architecture: {
    phases: [
      {
        title: 'Solo Prototype',
        audience: 'Learners',
        capabilities: ['Any Engine', 'Client Only', 'Rapid Prototyping'],
      },
      {
        title: 'Multiplayer Game',
        audience: 'Indie Devs',
        capabilities: ['+ ProtoBuf', '+ C# Server', '+ MongoDB'],
      },
      {
        title: 'Live Operations',
        audience: 'Small Teams',
        capabilities: ['+ Docker', '+ Hot Reload', '+ DevOps Tools'],
      },
    ],
    baseline: 'Always the same: C# + ProtoBuf + strong conventions',
  },
  stack: {
    eyebrow: '// multi-engine · one protocol',
    title: 'Define Once, Generate Both Ends',
    subtitle: 'Pick the engine you know — the server stays the same.',
    protocolBadge: 'Shared Protocol',
    clientLabel: 'Client',
    serverLabel: 'Server',
  },
  engines: [
    { name: 'Unity', desc: 'Industry-leading engine with full HybridCLR hot reload support' },
    { name: 'Godot', desc: 'Open-source engine with growing C# ecosystem' },
  ],
  quickStart: {
    eyebrow: '// quick start',
    title: 'Quick Start',
    subtitle: 'Get your game server running in 3 minutes.',
    prerequisitesTitle: 'Before You Run',
    prerequisites: ['.NET SDK', 'MongoDB or Docker Compose', 'Unity client project', 'ProtoBuf workflow'],
    sourceLabel: 'Source',
    dockerLabel: 'Docker',
    sourceLines: [
      { text: '# Clone the repository', isComment: true },
      { text: 'git clone https://github.com/GameFrameX/GameFrameX.Server.git', isComment: false },
      { text: 'cd GameFrameX.Server', isComment: false },
      { text: '', isComment: false },
      { text: '# Build', isComment: true },
      { text: 'dotnet restore && dotnet build', isComment: false },
      { text: '', isComment: false },
      { text: '# Run the game server', isComment: true },
      { text: 'dotnet run --project GameFrameX.Launcher \\', isComment: false },
      { text: '  --ServerType=Game --ServerId=1000', isComment: false },
    ],
    dockerLines: [
      { text: '# Start with Docker Compose', isComment: true },
      { text: 'docker compose up -d', isComment: false },
      { text: '', isComment: false },
      { text: '# Services:', isComment: true },
      { text: '#   MongoDB    → localhost:27017', isComment: true },
      { text: '#   TCP        → localhost:29100', isComment: true },
      { text: '#   WebSocket  → localhost:29110', isComment: true },
      { text: '#   HTTP       → localhost:28080', isComment: true },
    ],
    copy: 'Copy',
    copied: 'Copied!',
    guideText: 'Read the complete quick start',
  },
  ecosystem: {
    eyebrow: '// ecosystem',
    title: 'Repositories & Next Steps',
    subtitle: 'The source and docs behind the quick start.',
    repositoriesTitle: 'Core Entry Points',
    repositories: [
      { title: 'Main Repository', desc: 'Framework source and project overview.', href: 'https://github.com/GameFrameX/gameframex' },
      { title: 'Server Source', desc: 'C# game server used by the quick start.', href: 'https://github.com/GameFrameX/GameFrameX.Server' },
      { title: 'Unity Client Docs', desc: 'Client integration and component guides.', href: '/client/unity/' },
      { title: 'Docs Repository', desc: 'Documentation source and contribution entry.', href: 'https://github.com/AlianBlank/GameFrameX.Docs' },
    ],
    nextTitle: 'Recommended Reading',
    next: [
      { title: 'Quick Start', desc: 'Complete the first server run.', href: '/guide/start' },
      { title: 'Unity Client', desc: 'Connect a client project to the framework.', href: '/client/unity/' },
      { title: 'Launch Parameters', desc: 'Understand server startup options.', href: '/server/launcher-params' },
      { title: 'Network Protocol', desc: 'Review message and protocol design.', href: '/server/network-proto' },
      { title: 'Docker', desc: 'Build and deploy with containers.', href: '/docker/' },
      { title: 'Config', desc: 'Work with the LuBan-based config pipeline.', href: '/config/' },
    ],
  },
  community: {
    metrics: [
      { value: 'Open Source', label: 'Apache-2.0 Framework' },
      { value: '2', label: 'Client Engines' },
      { value: '1', label: 'Language, Client to Server' },
    ],
    ctaTitle: 'Launch Your Game Server in 3 Minutes',
    ctaSubtitle: 'Join the growing community of developers using GameFrameX.',
    primary: 'Quick Start',
    secondary: 'View on GitHub',
    socialTitle: 'Join the Community',
  },
};

const zhCN: LandingTranslations = {
  hero: {
    eyebrow: '// 统一 C# 游戏技术栈',
    title: '一套 C# 契约，驱动所有引擎与服务器',
    tagline: '不想为了联机再学一门后端语言、再维护两份协议？一套 C# 契约 + ProtoBuf 双端生成，从单人原型陪你走到正式上线。',
    actions: [
      { theme: 'brand', text: '快速开始', link: '/client/unity/' },
      { theme: 'alt', text: '了解架构', link: '/server/' },
    ],
    pathsLabel: '文档',
    paths: [
      { text: 'Unity 客户端', href: '/client/unity/' },
      { text: '服务器', href: '/server/' },
      { text: 'ProtoBuf', href: '/protobuf/' },
      { text: '配置系统', href: '/config/' },
      { text: 'Docker', href: '/docker/' },
      { text: '工具链', href: '/tools/' },
    ],
    busTitle: '.proto',
    busLabel: '共享协议',
    busCaption: '一次定义，双端生成。',
    enginesLabel: '客户端引擎',
    serversLabel: '服务端',
  },
  featuresSection: {
    eyebrow: '// 为什么是 gameframex',
    title: '三个统一，一套技术栈',
    architectureTitle: '渐进式架构',
    architectureSubtitle: '从单机原型到正式上线，同一个框架陪你成长。',
  },
  features: [
    { icon: 'link', question: '为了联机，再学一门后端？', pain: '传统方案里客户端是 C#，服务端却是 Node / Go / Java —— 两套语言、两套生态、两套工具链，每个任务都要交两遍税。', gain: 'GameFrameX 双端同为 C#：会 C# 就能写全栈游戏，无需上下文切换。' },
    { icon: 'signal', question: '协议改一个字段，两头改三处？', pain: '客户端一份消息定义、服务端一份，序列化手写两遍；字段靠人肉同步，漏掉的那处就是联调时才暴露的 bug。', gain: '.proto 一处定义、双端自动生成 —— 类型安全、向前兼容，协议即文档。' },
    { icon: 'ruler', question: '第 10 个人加入时，代码还认得吗？', pain: '没有约定的项目，目录结构、命名、消息写法各是一套；新人上手靠口口相传，而不是靠文档。', gain: '目录、命名、消息模式强约定 —— 一个人和十个人一个写法，新人第一天就能上手。' },
  ],
  architecture: {
    phases: [
      {
        title: '单机原型',
        audience: '学习者',
        capabilities: ['任意引擎', '纯客户端', '快速原型'],
      },
      {
        title: '联机游戏',
        audience: '独立开发者',
        capabilities: ['+ ProtoBuf', '+ C# Server', '+ MongoDB'],
      },
      {
        title: '正式上线',
        audience: '小团队',
        capabilities: ['+ Docker', '+ 热更新', '+ 运维工具'],
      },
    ],
    baseline: '始终不变：C# + ProtoBuf + 强规范',
  },
  stack: {
    eyebrow: '// 多引擎 · 一份协议',
    title: '一次定义，双端生成',
    subtitle: '任选你熟悉的引擎，服务端保持不变。',
    protocolBadge: '共享协议',
    clientLabel: '客户端',
    serverLabel: '服务端',
  },
  engines: [
    { name: 'Unity', desc: '行业领先引擎，完整支持 HybridCLR 热更新' },
    { name: 'Godot', desc: '开源引擎，C# 生态持续增长中' },
  ],
  quickStart: {
    eyebrow: '// 快速开始',
    title: '快速开始',
    subtitle: '3 分钟启动你的游戏服务器。',
    prerequisitesTitle: '运行前准备',
    prerequisites: ['.NET SDK', 'MongoDB 或 Docker Compose', 'Unity 客户端工程', 'ProtoBuf 协议流程'],
    sourceLabel: '源码安装',
    dockerLabel: 'Docker 部署',
    sourceLines: [
      { text: '# 克隆仓库', isComment: true },
      { text: 'git clone https://github.com/GameFrameX/GameFrameX.Server.git', isComment: false },
      { text: 'cd GameFrameX.Server', isComment: false },
      { text: '', isComment: false },
      { text: '# 构建', isComment: true },
      { text: 'dotnet restore && dotnet build', isComment: false },
      { text: '', isComment: false },
      { text: '# 启动游戏服务器', isComment: true },
      { text: 'dotnet run --project GameFrameX.Launcher \\', isComment: false },
      { text: '  --ServerType=Game --ServerId=1000', isComment: false },
    ],
    dockerLines: [
      { text: '# 使用 Docker Compose 启动', isComment: true },
      { text: 'docker compose up -d', isComment: false },
      { text: '', isComment: false },
      { text: '# 服务列表:', isComment: true },
      { text: '#   MongoDB    → localhost:27017', isComment: true },
      { text: '#   TCP        → localhost:29100', isComment: true },
      { text: '#   WebSocket  → localhost:29110', isComment: true },
      { text: '#   HTTP       → localhost:28080', isComment: true },
    ],
    copy: '复制',
    copied: '已复制!',
    guideText: '阅读完整快速开始',
  },
  ecosystem: {
    eyebrow: '// 生态',
    title: '仓库与下一步',
    subtitle: '快速开始背后的源码与文档。',
    repositoriesTitle: '核心入口',
    repositories: [
      { title: '主仓库', desc: '框架源码和项目总览。', href: 'https://github.com/GameFrameX/gameframex' },
      { title: '服务端源码', desc: '快速开始使用的 C# 游戏服务器。', href: 'https://github.com/GameFrameX/GameFrameX.Server' },
      { title: 'Unity 客户端文档', desc: '客户端接入和组件使用说明。', href: '/client/unity/' },
      { title: '文档仓库', desc: '文档源码和贡献入口。', href: 'https://github.com/AlianBlank/GameFrameX.Docs' },
    ],
    nextTitle: '推荐阅读',
    next: [
      { title: '快速开始', desc: '完成第一次服务端启动。', href: '/guide/start' },
      { title: 'Unity 客户端', desc: '将客户端工程接入框架。', href: '/client/unity/' },
      { title: '启动参数', desc: '了解服务端启动配置。', href: '/server/launcher-params' },
      { title: '网络协议', desc: '查看消息和协议设计。', href: '/server/network-proto' },
      { title: 'Docker', desc: '使用容器构建和部署。', href: '/docker/' },
      { title: '配置系统', desc: '使用基于 LuBan 的配置流程。', href: '/config/' },
    ],
  },
  community: {
    metrics: [
      { value: '开源', label: 'Apache-2.0 框架' },
      { value: '2', label: '客户端引擎' },
      { value: '1', label: '客户端到服务端的语言' },
    ],
    ctaTitle: '3 分钟启动你的游戏服务器',
    ctaSubtitle: '加入越来越多使用 GameFrameX 的开发者社区。',
    primary: '开始使用',
    secondary: '在 GitHub 上查看',
    socialTitle: '加入社区',
  },
};

const zhTW: LandingTranslations = {
  hero: {
    eyebrow: '// 統一 C# 遊戲技術棧',
    title: '一套 C# 契約，驅動所有引擎與伺服器',
    tagline: '不想為了連線再學一門後端語言、再維護兩份協定？一套 C# 契約 + ProtoBuf 雙端生成，從單人原型陪你走到正式上線。',
    actions: [
      { theme: 'brand', text: '快速開始', link: '/client/unity/' },
      { theme: 'alt', text: '了解架構', link: '/server/' },
    ],
    pathsLabel: '文件',
    paths: [
      { text: 'Unity 用戶端', href: '/client/unity/' },
      { text: '伺服器', href: '/server/' },
      { text: 'ProtoBuf', href: '/protobuf/' },
      { text: '配置系統', href: '/config/' },
      { text: 'Docker', href: '/docker/' },
      { text: '工具鏈', href: '/tools/' },
    ],
    busTitle: '.proto',
    busLabel: '共享協定',
    busCaption: '一次定義，雙端生成。',
    enginesLabel: '用戶端引擎',
    serversLabel: '伺服器端',
  },
  featuresSection: {
    eyebrow: '// 為什麼是 gameframex',
    title: '三個統一，一套技術棧',
    architectureTitle: '漸進式架構',
    architectureSubtitle: '從單機原型到正式上線，同一個框架陪你成長。',
  },
  features: [
    { icon: 'link', question: '為了連線，再學一門後端？', pain: '傳統方案裡用戶端是 C#，伺服器卻是 Node / Go / Java —— 兩套語言、兩套生態、兩套工具鏈，每個任務都要交兩遍稅。', gain: 'GameFrameX 雙端同為 C#：會 C# 就能寫全端遊戲，無需上下文切換。' },
    { icon: 'signal', question: '協定改一個欄位，兩頭改三處？', pain: '用戶端一份訊息定義、伺服器一份，序列化手寫兩遍；欄位靠人工同步，漏掉的那處就是聯調時才暴露的 bug。', gain: '.proto 一處定義、雙端自動生成 —— 型別安全、向前相容，協定即文件。' },
    { icon: 'ruler', question: '第 10 個人加入時，程式碼還認得嗎？', pain: '沒有約定的專案，目錄結構、命名、訊息寫法各是一套；新人上手靠口耳相傳，而不是靠文件。', gain: '目錄、命名、訊息模式強約定 —— 一個人和十個人一個寫法，新人第一天就能上手。' },
  ],
  architecture: {
    phases: [
      {
        title: '單機原型',
        audience: '學習者',
        capabilities: ['任意引擎', '純用戶端', '快速原型'],
      },
      {
        title: '連線遊戲',
        audience: '獨立開發者',
        capabilities: ['+ ProtoBuf', '+ C# Server', '+ MongoDB'],
      },
      {
        title: '正式上線',
        audience: '小團隊',
        capabilities: ['+ Docker', '+ 熱更新', '+ 運維工具'],
      },
    ],
    baseline: '始終不變：C# + ProtoBuf + 強規範',
  },
  stack: {
    eyebrow: '// 多引擎 · 一份協定',
    title: '一次定義，雙端生成',
    subtitle: '任選你熟悉的引擎，伺服器端保持不變。',
    protocolBadge: '共享協定',
    clientLabel: '用戶端',
    serverLabel: '伺服器端',
  },
  engines: [
    { name: 'Unity', desc: '業界領先引擎，完整支援 HybridCLR 熱更新' },
    { name: 'Godot', desc: '開源引擎，C# 生態持續成長中' },
  ],
  quickStart: {
    eyebrow: '// 快速開始',
    title: '快速開始',
    subtitle: '3 分鐘啟動你的遊戲伺服器。',
    prerequisitesTitle: '執行前準備',
    prerequisites: ['.NET SDK', 'MongoDB 或 Docker Compose', 'Unity 用戶端專案', 'ProtoBuf 協定流程'],
    sourceLabel: '原始碼安裝',
    dockerLabel: 'Docker 部署',
    sourceLines: [
      { text: '# 複製儲存庫', isComment: true },
      { text: 'git clone https://github.com/GameFrameX/GameFrameX.Server.git', isComment: false },
      { text: 'cd GameFrameX.Server', isComment: false },
      { text: '', isComment: false },
      { text: '# 建置', isComment: true },
      { text: 'dotnet restore && dotnet build', isComment: false },
      { text: '', isComment: false },
      { text: '# 啟動遊戲伺服器', isComment: true },
      { text: 'dotnet run --project GameFrameX.Launcher \\', isComment: false },
      { text: '  --ServerType=Game --ServerId=1000', isComment: false },
    ],
    dockerLines: [
      { text: '# 使用 Docker Compose 啟動', isComment: true },
      { text: 'docker compose up -d', isComment: false },
      { text: '', isComment: false },
      { text: '# 服務列表:', isComment: true },
      { text: '#   MongoDB    → localhost:27017', isComment: true },
      { text: '#   TCP        → localhost:29100', isComment: true },
      { text: '#   WebSocket  → localhost:29110', isComment: true },
      { text: '#   HTTP       → localhost:28080', isComment: true },
    ],
    copy: '複製',
    copied: '已複製!',
    guideText: '閱讀完整快速開始',
  },
  ecosystem: {
    eyebrow: '// 生態',
    title: '儲存庫與下一步',
    subtitle: '快速開始背後的原始碼與文件。',
    repositoriesTitle: '核心入口',
    repositories: [
      { title: '主儲存庫', desc: '框架原始碼和專案總覽。', href: 'https://github.com/GameFrameX/gameframex' },
      { title: '伺服器原始碼', desc: '快速開始使用的 C# 遊戲伺服器。', href: 'https://github.com/GameFrameX/GameFrameX.Server' },
      { title: 'Unity 用戶端文件', desc: '用戶端接入和組件使用說明。', href: '/client/unity/' },
      { title: '文件儲存庫', desc: '文件原始碼和貢獻入口。', href: 'https://github.com/AlianBlank/GameFrameX.Docs' },
    ],
    nextTitle: '推薦閱讀',
    next: [
      { title: '快速開始', desc: '完成第一次伺服器啟動。', href: '/guide/start' },
      { title: 'Unity 用戶端', desc: '將用戶端專案接入框架。', href: '/client/unity/' },
      { title: '啟動參數', desc: '了解伺服器啟動配置。', href: '/server/launcher-params' },
      { title: '網路協議', desc: '查看訊息和協定設計。', href: '/server/network-proto' },
      { title: 'Docker', desc: '使用容器建置和部署。', href: '/docker/' },
      { title: '配置系統', desc: '使用基於 LuBan 的配置流程。', href: '/config/' },
    ],
  },
  community: {
    metrics: [
      { value: '開源', label: 'Apache-2.0 框架' },
      { value: '2', label: '用戶端引擎' },
      { value: '1', label: '用戶端到伺服器的語言' },
    ],
    ctaTitle: '3 分鐘啟動你的遊戲伺服器',
    ctaSubtitle: '加入越來越多使用 GameFrameX 的開發者社群。',
    primary: '開始使用',
    secondary: '在 GitHub 上查看',
    socialTitle: '加入社群',
  },
};

const ja: LandingTranslations = {
  hero: {
    eyebrow: '// 統一 C# ゲームスタック',
    title: 'ひとつの C# 契約で、すべてのエンジンとサーバーを動かす',
    tagline: 'マルチプレイ対応のためにバックエンド言語をもう 1 つ学び、プロトコルを 2 つ保守したいですか？ひとつの C# 契約と ProtoBuf 両端自動生成が、個人プロトタイプから正式運用まで伴走します。',
    actions: [
      { theme: 'brand', text: 'クイックスタート', link: '/client/unity/' },
      { theme: 'alt', text: 'アーキテクチャ', link: '/server/' },
    ],
    pathsLabel: 'ドキュメント',
    paths: [
      { text: 'Unity クライアント', href: '/client/unity/' },
      { text: 'サーバー', href: '/server/' },
      { text: 'ProtoBuf', href: '/protobuf/' },
      { text: '設定', href: '/config/' },
      { text: 'Docker', href: '/docker/' },
      { text: 'ツール', href: '/tools/' },
    ],
    busTitle: '.proto',
    busLabel: '共有プロトコル',
    busCaption: '一度の定義で、両端を生成。',
    enginesLabel: 'クライアントエンジン',
    serversLabel: 'サーバー側',
  },
  featuresSection: {
    eyebrow: '// なぜ gameframex か',
    title: '3 つの統一、ひとつのスタック',
    architectureTitle: 'プログレッシブアーキテクチャ',
    architectureSubtitle: '単機プロトタイプから本番運用まで、同じフレームワークが成長に寄り添います。',
  },
  features: [
    { icon: 'link', question: 'マルチプレイのために、バックエンドをもう 1 つ学ぶ？', pain: '典型的な構成ではクライアントは C#、サーバーは Node / Go / Java —— 言語もエコシステムもツールチェインも 2 倍になり、すべてのタスクで二重のコストを払います。', gain: 'GameFrameX は両端とも C#。C# が書ければフルスタックでゲームを作れます。コンテキストスイッチは不要。' },
    { icon: 'signal', question: 'フィールド 1 つの変更が、両端 3 ヶ所の修正に？', pain: 'クライアントとサーバーにそれぞれメッセージ定義があり、シリアライズは 2 回手書き。同期は手作業で、見落とした箇所が結合時にバグとして発覚します。', gain: '.proto を 1 ヶ所で定義すれば両端を自動生成 —— 型安全・前方互換、プロトコルがそのままドキュメントに。' },
    { icon: 'ruler', question: '10 人目が参加しても、コードは読めますか？', pain: '規約のないプロジェクトでは、ディレクトリ構造・命名・メッセージの書き方が人それぞれ。オンボーディングはドキュメントではなく口伝で回ります。', gain: 'ディレクトリ・命名・メッセージパターンを強く規約 —— 1 人でも 10 人でも同じコードスタイル、新人は初日から戦力に。' },
  ],
  architecture: {
    phases: [
      {
        title: '単機プロトタイプ',
        audience: '学習者',
        capabilities: ['任意エンジン', 'クライアントのみ', '高速プロトタイピング'],
      },
      {
        title: 'マルチプレイゲーム',
        audience: 'インディー開発者',
        capabilities: ['+ ProtoBuf', '+ C# Server', '+ MongoDB'],
      },
      {
        title: '本番運用',
        audience: '小規模チーム',
        capabilities: ['+ Docker', '+ ホットリロード', '+ 運用ツール'],
      },
    ],
    baseline: '常に変わらない：C# + ProtoBuf + 強い規約',
  },
  stack: {
    eyebrow: '// マルチエンジン · ひとつのプロトコル',
    title: '一度の定義で、両端を生成',
    subtitle: '使い慣れたエンジンをどうぞ — サーバーは変わりません。',
    protocolBadge: '共有プロトコル',
    clientLabel: 'クライアント',
    serverLabel: 'サーバー',
  },
  engines: [
    { name: 'Unity', desc: '業界トップのエンジン、HybridCLR ホットリロード完全対応' },
    { name: 'Godot', desc: 'オープンソースエンジン、C# エコシステム拡大中' },
  ],
  quickStart: {
    eyebrow: '// クイックスタート',
    title: 'クイックスタート',
    subtitle: '3 分でゲームサーバーを起動しましょう。',
    prerequisitesTitle: '実行前の準備',
    prerequisites: ['.NET SDK', 'MongoDB または Docker Compose', 'Unity クライアントプロジェクト', 'ProtoBuf ワークフロー'],
    sourceLabel: 'ソース',
    dockerLabel: 'Docker',
    sourceLines: [
      { text: '# リポジトリをクローン', isComment: true },
      { text: 'git clone https://github.com/GameFrameX/GameFrameX.Server.git', isComment: false },
      { text: 'cd GameFrameX.Server', isComment: false },
      { text: '', isComment: false },
      { text: '# ビルド', isComment: true },
      { text: 'dotnet restore && dotnet build', isComment: false },
      { text: '', isComment: false },
      { text: '# ゲームサーバーを起動', isComment: true },
      { text: 'dotnet run --project GameFrameX.Launcher \\', isComment: false },
      { text: '  --ServerType=Game --ServerId=1000', isComment: false },
    ],
    dockerLines: [
      { text: '# Docker Compose で起動', isComment: true },
      { text: 'docker compose up -d', isComment: false },
      { text: '', isComment: false },
      { text: '# サービス一覧:', isComment: true },
      { text: '#   MongoDB    → localhost:27017', isComment: true },
      { text: '#   TCP        → localhost:29100', isComment: true },
      { text: '#   WebSocket  → localhost:29110', isComment: true },
      { text: '#   HTTP       → localhost:28080', isComment: true },
    ],
    copy: 'コピー',
    copied: 'コピー済み!',
    guideText: '完全なクイックスタートを読む',
  },
  ecosystem: {
    eyebrow: '// エコシステム',
    title: 'リポジトリと次のステップ',
    subtitle: 'クイックスタートの裏側にあるソースとドキュメント。',
    repositoriesTitle: '主要リポジトリ',
    repositories: [
      { title: 'メインリポジトリ', desc: 'フレームワークソースとプロジェクト概要。', href: 'https://github.com/GameFrameX/gameframex' },
      { title: 'サーバーソース', desc: 'クイックスタートで使用する C# ゲームサーバー。', href: 'https://github.com/GameFrameX/GameFrameX.Server' },
      { title: 'Unity クライアント docs', desc: 'クライアント統合とコンポーネントガイド。', href: '/client/unity/' },
      { title: 'ドキュメントリポジトリ', desc: 'ドキュメントソースと貢献入口。', href: 'https://github.com/AlianBlank/GameFrameX.Docs' },
    ],
    nextTitle: 'おすすめの次の文書',
    next: [
      { title: 'クイックスタート', desc: '最初のサーバー起動を完了します。', href: '/guide/start' },
      { title: 'Unity クライアント', desc: 'クライアントプロジェクトをフレームワークへ接続します。', href: '/client/unity/' },
      { title: '起動パラメータ', desc: 'サーバー起動オプションを理解します。', href: '/server/launcher-params' },
      { title: 'ネットワークプロトコル', desc: 'メッセージとプロトコル設計を確認します。', href: '/server/network-proto' },
      { title: 'Docker', desc: 'コンテナでビルドとデプロイを行います。', href: '/docker/' },
      { title: '設定', desc: 'LuBan ベースの設定パイプラインを使用します。', href: '/config/' },
    ],
  },
  community: {
    metrics: [
      { value: 'オープンソース', label: 'Apache-2.0 フレームワーク' },
      { value: '2', label: 'クライアントエンジン' },
      { value: '1', label: 'クライアントからサーバーまで言語は 1 つ' },
    ],
    ctaTitle: '3 分でゲームサーバーを起動',
    ctaSubtitle: 'GameFrameX を利用する成長中の開発者コミュニティに参加しましょう。',
    primary: '始める',
    secondary: 'GitHub で見る',
    socialTitle: 'コミュニティに参加',
  },
};

const ko: LandingTranslations = {
  hero: {
    eyebrow: '// 통합 C# 게임 스택',
    title: '하나의 C# 계약으로, 모든 엔진과 서버를 움직입니다',
    tagline: '멀티플레이를 위해 백엔드 언어를 하나 더 배우고 프로토콜을 두 벌 유지하고 싶으신가요? 하나의 C# 계약과 ProtoBuf 양쪽 자동 생성이 1인 프로토타입부터 정식 운영까지 함께합니다.',
    actions: [
      { theme: 'brand', text: '빠른 시작', link: '/client/unity/' },
      { theme: 'alt', text: '아키텍처', link: '/server/' },
    ],
    pathsLabel: '문서',
    paths: [
      { text: 'Unity 클라이언트', href: '/client/unity/' },
      { text: '서버', href: '/server/' },
      { text: 'ProtoBuf', href: '/protobuf/' },
      { text: '설정', href: '/config/' },
      { text: 'Docker', href: '/docker/' },
      { text: '도구', href: '/tools/' },
    ],
    busTitle: '.proto',
    busLabel: '공유 프로토콜',
    busCaption: '한 번 정의하면 양쪽 끝에서 생성됩니다.',
    enginesLabel: '클라이언트 엔진',
    serversLabel: '서버',
  },
  featuresSection: {
    eyebrow: '// 왜 gameframex인가',
    title: '세 가지 통일, 하나의 스택',
    architectureTitle: '프로그레시브 아키텍처',
    architectureSubtitle: '싱글 프로토타입에서 라이브 서비스까지, 같은 프레임워크가 성장을 함께합니다.',
  },
  features: [
    { icon: 'link', question: '멀티플레이를 위해 백엔드를 하나 더 배우나요?', pain: '일반적인 구성에서는 클라이언트는 C#, 서버는 Node / Go / Java — 언어·생태계·도구 체인이 2벌이고 모든 작업에 비용이 두 배로 듭니다.', gain: 'GameFrameX는 양쪽 모두 C#입니다. C#을 알면 풀스택 게임을 만들 수 있습니다. 컨텍스트 전환도 없습니다.' },
    { icon: 'signal', question: '필드 하나 바꾸는 데 세 군데를 고치나요?', pain: '클라이언트와 서버에 각각 메시지 정의가 있고 직렬화도 두 번 손으로 작성합니다. 동기화는 수작업이라 놓친 한 곳이 연동 단계에서 버그로 드러납니다.', gain: '.proto 한 곳에서 정의하면 양쪽을 자동 생성 — 타입 안전, 전방 호환, 프로토콜이 곧 문서입니다.' },
    { icon: 'ruler', question: '10번째 개발자가 와도 코드가 읽히나요?', pain: '규약 없는 프로젝트에서는 디렉터리 구조·명명·메시지 작성법이 제각각. 온보딩은 문서가 아니라 구전에 의존합니다.', gain: '디렉터리·명명·메시지 패턴을 강력히 규약 — 1명이든 10명이든 같은 코드 스타일, 신규 인원은 첫날부터 투입됩니다.' },
  ],
  architecture: {
    phases: [
      {
        title: '싱글 프로토타입',
        audience: '학습자',
        capabilities: ['임의 엔진', '클라이언트 전용', '빠른 프로토타이핑'],
      },
      {
        title: '멀티플레이어 게임',
        audience: '인디 개발자',
        capabilities: ['+ ProtoBuf', '+ C# Server', '+ MongoDB'],
      },
      {
        title: '라이브 서비스',
        audience: '소규모 팀',
        capabilities: ['+ Docker', '+ 핫 리로드', '+ DevOps 도구'],
      },
    ],
    baseline: '항상 동일: C# + ProtoBuf + 강력한 규약',
  },
  stack: {
    eyebrow: '// 멀티 엔진 · 하나의 프로토콜',
    title: '한 번 정의, 양쪽 생성',
    subtitle: '익숙한 엔진을 선택하세요 — 서버는 그대로입니다.',
    protocolBadge: '공유 프로토콜',
    clientLabel: '클라이언트',
    serverLabel: '서버',
  },
  engines: [
    { name: 'Unity', desc: '업계 최고 엔진, HybridCLR 핫 리로드 완전 지원' },
    { name: 'Godot', desc: '오픈소스 엔진, C# 생태계 지속 성장 중' },
  ],
  quickStart: {
    eyebrow: '// 빠른 시작',
    title: '빠른 시작',
    subtitle: '3 분 안에 게임 서버를 시작하세요.',
    prerequisitesTitle: '실행 전 준비',
    prerequisites: ['.NET SDK', 'MongoDB 또는 Docker Compose', 'Unity 클라이언트 프로젝트', 'ProtoBuf 워크플로'],
    sourceLabel: '소스 코드',
    dockerLabel: 'Docker',
    sourceLines: [
      { text: '# 저장소 복제', isComment: true },
      { text: 'git clone https://github.com/GameFrameX/GameFrameX.Server.git', isComment: false },
      { text: 'cd GameFrameX.Server', isComment: false },
      { text: '', isComment: false },
      { text: '# 빌드', isComment: true },
      { text: 'dotnet restore && dotnet build', isComment: false },
      { text: '', isComment: false },
      { text: '# 게임 서버 실행', isComment: true },
      { text: 'dotnet run --project GameFrameX.Launcher \\', isComment: false },
      { text: '  --ServerType=Game --ServerId=1000', isComment: false },
    ],
    dockerLines: [
      { text: '# Docker Compose로 시작', isComment: true },
      { text: 'docker compose up -d', isComment: false },
      { text: '', isComment: false },
      { text: '# 서비스 목록:', isComment: true },
      { text: '#   MongoDB    → localhost:27017', isComment: true },
      { text: '#   TCP        → localhost:29100', isComment: true },
      { text: '#   WebSocket  → localhost:29110', isComment: true },
      { text: '#   HTTP       → localhost:28080', isComment: true },
    ],
    copy: '복사',
    copied: '복사됨!',
    guideText: '전체 빠른 시작 읽기',
  },
  ecosystem: {
    eyebrow: '// 에코시스템',
    title: '저장소와 다음 단계',
    subtitle: '빠른 시작 뒤에 있는 소스와 문서.',
    repositoriesTitle: '핵심 진입점',
    repositories: [
      { title: '메인 저장소', desc: '프레임워크 소스와 프로젝트 개요입니다.', href: 'https://github.com/GameFrameX/gameframex' },
      { title: '서버 소스', desc: '빠른 시작에서 사용하는 C# 게임 서버입니다.', href: 'https://github.com/GameFrameX/GameFrameX.Server' },
      { title: 'Unity 클라이언트 문서', desc: '클라이언트 통합과 컴포넌트 가이드입니다.', href: '/client/unity/' },
      { title: '문서 저장소', desc: '문서 소스와 기여 진입점입니다.', href: 'https://github.com/AlianBlank/GameFrameX.Docs' },
    ],
    nextTitle: '추천 문서',
    next: [
      { title: '빠른 시작', desc: '첫 서버 실행을 완료합니다.', href: '/guide/start' },
      { title: 'Unity 클라이언트', desc: '클라이언트 프로젝트를 프레임워크에 연결합니다.', href: '/client/unity/' },
      { title: '실행 매개변수', desc: '서버 시작 옵션을 이해합니다.', href: '/server/launcher-params' },
      { title: '네트워크 프로토콜', desc: '메시지와 프로토콜 설계를 확인합니다.', href: '/server/network-proto' },
      { title: 'Docker', desc: '컨테이너로 빌드하고 배포합니다.', href: '/docker/' },
      { title: '설정', desc: 'LuBan 기반 설정 파이프라인을 사용합니다.', href: '/config/' },
    ],
  },
  community: {
    metrics: [
      { value: '오픈소스', label: 'Apache-2.0 프레임워크' },
      { value: '2', label: '클라이언트 엔진' },
      { value: '1', label: '클라이언트부터 서버까지 하나의 언어' },
    ],
    ctaTitle: '3 분 안에 게임 서버 시작하기',
    ctaSubtitle: 'GameFrameX를 사용하는 성장하는 개발자 커뮤니티에 참여하세요.',
    primary: '시작하기',
    secondary: 'GitHub에서 보기',
    socialTitle: '커뮤니티 참여',
  },
};

export const landingI18n: Record<string, LandingTranslations> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
};
