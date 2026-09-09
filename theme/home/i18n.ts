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
    platformsLabel: string;
    platforms: string[];
  };
  versus: {
    eyebrow: string;
    title: string;
    beforeLabel: string;
    beforeItems: string[];
    afterLabel: string;
    afterItems: string[];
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
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prev: string;
    next: string;
    games: {
      name: string;
      sub: string;
      company: string;
      desc: string;
    }[];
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
    platformsLabel: 'Ship to',
    platforms: [
      'iOS',
      'Android',
      'Windows',
      'macOS',
      'Linux',
      'WebGL',
      'WeChat Mini Games',
      'Douyin Mini Games',
      'Kuaishou Mini Games',
      'Alipay Mini Games',
    ],
  },
  versus: {
    eyebrow: '// the usual way vs gameframex',
    title: 'One feature, two ways to build it',
    beforeLabel: 'The usual way',
    beforeItems: [
      'Two message definitions — Item.cs (client) + item.ts (server)',
      'Serialization hand-written twice',
      'One field change, manual sync across both ends',
      'The spot you miss blows up during integration',
    ],
    afterLabel: 'GameFrameX',
    afterItems: [
      'One Bag_100.proto, shared by both ends',
      'Client / server code generated automatically',
      'Change a field once — both ends stay in sync',
      'Type-safe: mismatches surface at compile time',
    ],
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
      { title: 'Admin Console', desc: 'Operations admin panel — with a live demo.', href: 'https://game.admin.web.vue.alianblank.com' },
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
      { value: '646★', label: 'Stars on the main repo' },
      { value: '100+', label: 'open-source repos' },
      { value: 'Apache-2.0', label: 'fully open license' },
    ],
    ctaTitle: 'Launch Your Game Server in 3 Minutes',
    ctaSubtitle: 'Join the growing community of developers using GameFrameX.',
    primary: 'Quick Start',
    secondary: 'View on GitHub',
    socialTitle: 'Join the Community',
  },
  showcase: {
    eyebrow: '// production',
    title: 'Built with GameFrameX',
    subtitle: 'Real games, live in production — swipe through the lineup.',
    prev: 'Scroll left',
    next: 'Scroll right',
    games: [
      {
        name: 'Animal Garden · どうぶつの花屋',
        sub: 'JP & KR editions · Simulation',
        company: 'GARDA PTE. LTD. / Shenzhen Tianfu Technology',
        desc: 'A cozy flower-shop management sim with a real-flower delivery hook — run your shop in-game, then order actual bouquets. Live on the Japanese App Store and Korean Google Play.',
      },
      {
        name: '深夜的烧烤店',
        sub: 'Late-Night BBQ · Idle Simulation',
        company: 'Shanghai Smart Dog Technology Co., LTD',
        desc: 'Run a tiny BBQ joint in a quiet town — craft the menu, mind the grill, hire staff. A cozy idle management sim on TapTap, the App Store, and Google Play.',
      },
      {
        name: '连续黑白',
        sub: 'Endless Loop · Strategy',
        company: 'Hainan Shanhai Heming Technology Co., Ltd',
        desc: 'Trapped in a time loop, lead time travelers to grow the economy, push technology forward, and rewrite a doomed ending.',
      },
      {
        name: '异次元防线',
        sub: 'Dimensional Defense · Tower Defense',
        company: 'GOGO YOO',
        desc: 'A strategy tower-defense where magic meets machinery — live on Google Play.',
      },
    ],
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
    platformsLabel: '发布目标平台',
    platforms: [
      'iOS',
      'Android',
      'Windows',
      'macOS',
      'Linux',
      'WebGL',
      '微信小游戏',
      '抖音小游戏',
      '快手小游戏',
      '支付宝小游戏',
    ],
  },
  versus: {
    eyebrow: '// 传统做法对比',
    title: '同一个功能，两种做法',
    beforeLabel: '传统做法',
    beforeItems: [
      '消息定义写两份 — Item.cs（客户端）+ item.ts（服务端）',
      '序列化代码手写两遍',
      '改一个字段，人肉同步两端',
      '漏改的那处，联调时才炸出来',
    ],
    afterLabel: 'GameFrameX',
    afterItems: [
      '一份 Bag_100.proto，双端共享',
      '客户端 / 服务端代码自动生成',
      '改字段只改一处，两端同步',
      '类型安全，编译期暴露问题',
    ],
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
      { title: 'Admin 管理后台', desc: '运营管理后台，附在线演示。', href: 'https://game.admin.web.vue.alianblank.com' },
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
      { value: '646★', label: '主仓库 GitHub Stars' },
      { value: '100+', label: '开源仓库' },
      { value: 'Apache-2.0', label: '完全开源协议' },
    ],
    ctaTitle: '3 分钟启动你的游戏服务器',
    ctaSubtitle: '加入越来越多使用 GameFrameX 的开发者社区。',
    primary: '开始使用',
    secondary: '在 GitHub 上查看',
    socialTitle: '加入社区',
  },
  showcase: {
    eyebrow: '// 实际项目',
    title: '谁在用 GameFrameX',
    subtitle: '这些游戏已经上线运营，左右滑动查看。',
    prev: '向左滚动',
    next: '向右滚动',
    games: [
      {
        name: 'どうぶつの花屋 · 动物花店',
        sub: '日韩双版本 · 模拟经营',
        company: '深圳市天苻科技有限公司',
        desc: '花店经营模拟 × 真实鲜花配送联动：玩家在游戏里经营自己的花店，还能下单收到真正的鲜花。已上线日本 App Store 与韩国 Google Play。',
      },
      {
        name: '深夜的烧烤店',
        sub: '放置经营 · 模拟',
        company: 'Shanghai Smart Dog Technology Co., LTD',
        desc: '在小城开一家属于自己的烧烤店：制定菜单、掌控火候、雇佣员工，休闲又上头的放置经营。',
      },
      {
        name: '连续黑白',
        sub: '无限轮回 · 策略',
        company: 'Hainan Shanhai Heming Technology Co., Ltd',
        desc: '陷入无限轮回的时间线，带领穿越者发展经济、推动科技，改写世界注定毁灭的结局。',
      },
      {
        name: '异次元防线',
        sub: '異次元防線 · 塔防策略',
        company: 'GOGO YOO',
        desc: '魔法与齿轮交织的策略塔防，指尖主宰文明存续。已上线 Google Play。',
      },
    ],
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
    platformsLabel: '發布目標平台',
    platforms: [
      'iOS',
      'Android',
      'Windows',
      'macOS',
      'Linux',
      'WebGL',
      '微信小遊戲',
      '抖音小遊戲',
      '快手小遊戲',
      '支付寶小遊戲',
    ],
  },
  versus: {
    eyebrow: '// 傳統做法對比',
    title: '同一個功能，兩種做法',
    beforeLabel: '傳統做法',
    beforeItems: [
      '訊息定義寫兩份 — Item.cs（用戶端）+ item.ts（伺服器）',
      '序列化程式碼手寫兩遍',
      '改一個欄位，人工同步兩端',
      '漏改的那處，聯調時才炸出來',
    ],
    afterLabel: 'GameFrameX',
    afterItems: [
      '一份 Bag_100.proto，雙端共享',
      '用戶端 / 伺服器程式碼自動生成',
      '改欄位只改一處，兩端同步',
      '型別安全，編譯期暴露問題',
    ],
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
      { title: 'Admin 管理後台', desc: '營運管理後台，附線上演示。', href: 'https://game.admin.web.vue.alianblank.com' },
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
      { value: '646★', label: '主儲存庫 GitHub Stars' },
      { value: '100+', label: '開源儲存庫' },
      { value: 'Apache-2.0', label: '完全開源授權條款' },
    ],
    ctaTitle: '3 分鐘啟動你的遊戲伺服器',
    ctaSubtitle: '加入越來越多使用 GameFrameX 的開發者社群。',
    primary: '開始使用',
    secondary: '在 GitHub 上查看',
    socialTitle: '加入社群',
  },
  showcase: {
    eyebrow: '// 實際專案',
    title: '誰在用 GameFrameX',
    subtitle: '這些遊戲已經上線營運，左右滑動查看。',
    prev: '向左滾動',
    next: '向右滾動',
    games: [
      {
        name: 'どうぶつの花屋 · 動物花店',
        sub: '日韓雙版本 · 模擬經營',
        company: '深圳市天苻科技有限公司',
        desc: '花店經營模擬 × 真實鮮花配送聯動：玩家在遊戲裡經營自己的花店，還能下單收到真正的鮮花。已上線日本 App Store 與韓國 Google Play。',
      },
      {
        name: '深夜的燒烤店',
        sub: '放置經營 · 模擬',
        company: 'Shanghai Smart Dog Technology Co., LTD',
        desc: '在小城開一家屬於自己的燒烤店：制定菜單、掌控火候、雇用員工，休閒又上頭的放置經營。',
      },
      {
        name: '連續黑白',
        sub: '無限輪迴 · 策略',
        company: 'Hainan Shanhai Heming Technology Co., Ltd',
        desc: '陷入無限輪迴的時間線，帶領穿越者發展經濟、推動科技，改寫世界注定毀滅的結局。',
      },
      {
        name: '異次元防線',
        sub: 'Dimensional Defense · 塔防策略',
        company: 'GOGO YOO',
        desc: '魔法與齒輪交織的策略塔防，指尖主宰文明存續。已上線 Google Play。',
      },
    ],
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
    platformsLabel: 'リリース対象プラットフォーム',
    platforms: [
      'iOS',
      'Android',
      'Windows',
      'macOS',
      'Linux',
      'WebGL',
      'WeChat ミニゲーム',
      'Douyin ミニゲーム',
      'Kuaishou ミニゲーム',
      'Alipay ミニゲーム',
    ],
  },
  versus: {
    eyebrow: '// 従来のやり方との比較',
    title: 'ひとつの機能、2 つの作り方',
    beforeLabel: '従来のやり方',
    beforeItems: [
      'メッセージ定義が 2 本 — Item.cs（クライアント）+ item.ts（サーバー）',
      'シリアライズコードを 2 回手書き',
      'フィールド 1 つの変更で両端を手動同期',
      '見落とした箇所は結合時に発覚',
    ],
    afterLabel: 'GameFrameX',
    afterItems: [
      'Bag_100.proto 1 つを両端で共有',
      'クライアント / サーバーのコードを自動生成',
      '変更は 1 ヶ所だけ、両端が常に同期',
      '型安全で、不整合はコンパイル時に発覚',
    ],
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
      { title: 'Admin 管理コンソール', desc: '運用管理コンソール、オンラインデモあり。', href: 'https://game.admin.web.vue.alianblank.com' },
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
      { value: '646★', label: 'メインリポジトリのスター' },
      { value: '100+', label: 'オープンソースリポジトリ' },
      { value: 'Apache-2.0', label: '完全オープンなライセンス' },
    ],
    ctaTitle: '3 分でゲームサーバーを起動',
    ctaSubtitle: 'GameFrameX を利用する成長中の開発者コミュニティに参加しましょう。',
    primary: '始める',
    secondary: 'GitHub で見る',
    socialTitle: 'コミュニティに参加',
  },
  showcase: {
    eyebrow: '// 導入実績',
    title: 'GameFrameX で作られたゲーム',
    subtitle: '正式運用中のタイトル。左右にスクロールできます。',
    prev: '左へスクロール',
    next: '右へスクロール',
    games: [
      {
        name: 'どうぶつの花屋',
        sub: '日韓同時展開 · 経営シミュレーション',
        company: 'GARDA PTE. LTD.',
        desc: '花屋経営シミュレーション × 本物のお花をお届け。ゲーム内で自分の花屋を経営して、実際にお花が届きます。日本の App Store と韓国の Google Play で配信中。',
      },
      {
        name: '深夜的烧烤店',
        sub: '放置経営 · シミュレーション',
        company: 'Shanghai Smart Dog Technology Co., LTD',
        desc: '小さな町で自分だけの串焼き店を経営。メニューづくり、火加減、スタッフ雇用までこなす、お手軽で夢中になる放置系経営シミュレーション。',
      },
      {
        name: '连续黑白',
        sub: '無限ループ · 策略',
        company: 'Hainan Shanhai Heming Technology Co., Ltd',
        desc: '無限ループする時間の中で、経済を発展させ技術を進め、滅びゆく世界の結末を書き換える策略シミュレーション。',
      },
      {
        name: '異次元防線',
        sub: 'タワーディフェンス · 戦略',
        company: 'GOGO YOO',
        desc: '魔法と歯車が交差する戦略タワーディフェンス。Google Play で配信中。',
      },
    ],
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
    platformsLabel: '배포 대상 플랫폼',
    platforms: [
      'iOS',
      'Android',
      'Windows',
      'macOS',
      'Linux',
      'WebGL',
      'WeChat 미니게임',
      'Douyin 미니게임',
      'Kuaishou 미니게임',
      'Alipay 미니게임',
    ],
  },
  versus: {
    eyebrow: '// 기존 방식 비교',
    title: '하나의 기능, 두 가지 방식',
    beforeLabel: '기존 방식',
    beforeItems: [
      '메시지 정의가 두 벌 — Item.cs(클라이언트) + item.ts(서버)',
      '직렬화 코드를 두 번 손으로 작성',
      '필드 하나 바꾸면 양쪽을 수동 동기화',
      '놓친 곳은 연동 단계에서야 드러남',
    ],
    afterLabel: 'GameFrameX',
    afterItems: [
      'Bag_100.proto 하나로 양쪽 공유',
      '클라이언트 / 서버 코드 자동 생성',
      '한 곳만 고치면 양쪽이 동기화',
      '타입 안전, 불일치는 컴파일 시점에 드러남',
    ],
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
      { title: 'Admin 관리 콘솔', desc: '운영 관리 콘솔, 온라인 데모 제공.', href: 'https://game.admin.web.vue.alianblank.com' },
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
      { value: '646★', label: '메인 저장소 스타' },
      { value: '100+', label: '오픈소스 저장소' },
      { value: 'Apache-2.0', label: '완전한 오픈소스 라이선스' },
    ],
    ctaTitle: '3 분 안에 게임 서버 시작하기',
    ctaSubtitle: 'GameFrameX를 사용하는 성장하는 개발자 커뮤니티에 참여하세요.',
    primary: '시작하기',
    secondary: 'GitHub에서 보기',
    socialTitle: '커뮤니티 참여',
  },
  showcase: {
    eyebrow: '// 실제 프로젝트',
    title: 'GameFrameX로 만든 게임',
    subtitle: '정식 서비스 중인 게임들. 좌우로 스크롤해 보세요.',
    prev: '왼쪽으로 스크롤',
    next: '오른쪽으로 스크롤',
    games: [
      {
        name: '애니멀 가든 · どうぶつの花屋',
        sub: '한일 동시 출시 · 경영 시뮬레이션',
        company: 'GARDA PTE. LTD.',
        desc: '꽃집 경영 시뮬레이션 × 진짜 꽃다발 배달. 게임에서 꽃집을 운영하고 실제 꽃다발을 주문할 수 있습니다. 일본 App Store와 한국 Google Play에서 서비스 중.',
      },
      {
        name: '深夜的烧烤店',
        sub: '방치형 · 경영 시뮬레이션',
        company: 'Shanghai Smart Dog Technology Co., LTD',
        desc: '조용한 작은 마을에서 나만의 꼬치 구이 가게를 경영하는 힐링 방치형 시뮬레이션.',
      },
      {
        name: '连续黑白',
        sub: '무한 루프 · 전략',
        company: 'Hainan Shanhai Heming Technology Co., Ltd',
        desc: '무한히 반복되는 시간 속에서 경제를 일으키고 기술을 발전시켜, 멸망으로 정해진 세계의 운명을 바꾸는 전략 게임.',
      },
      {
        name: '异次元防线',
        sub: 'Dimensional Defense · 타워 디펜스',
        company: 'GOGO YOO',
        desc: '마법과 기어가 어우러진 전략 타워 디펜스. Google Play 출시.',
      },
    ],
  },
};

export const landingI18n: Record<string, LandingTranslations> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
};

// 默认语言 en 的路由不带 /en 前缀（Rspress 默认语言落在根路径），其余语言加 /<lang> 前缀。
// 外链（不以 / 开头）原样返回。
export function localeHref(lang: string, href: string) {
  if (!href.startsWith('/')) {
    return href;
  }
  return lang === 'en' ? href : `/${lang}${href}`;
}
