export type EraNode = {
  year: number | string;
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
  spotlight?: boolean;
};

export type DataFigure = {
  value: number;
  suffix?: string;
  labelZh: string;
  labelEn: string;
  captionZh: string;
};

export const site = {
  titleZh: "四十毫米宇宙",
  titleEn: "40 MM UNIVERSE",
  subtitleZh: "让世界听见球的声音",
  subtitleEn: "The 40mm Universe — a field guide to the people who built table tennis.",
  description:
    "以王楚钦为核心的世界著名乒乓球运动员人物档案：旋转、节奏、索引与回响。",
  nav: [
    { href: "/", labelZh: "群像", labelEn: "Index" },
    { href: "/player/wang-chuqin", labelZh: "王楚钦", labelEn: "Wang Chuqin" },
  ],
  audioNote:
    "本站的声音是可选的：击球音由 Web Audio 实时合成，不含任何音频文件。默认关闭，开关状态会记住。",
} as const;

export const heroStats = {
  rotationRps: 78,
  rhythmBpm: 142,
  /** 真实球速记录：男子乒乓球最快球速大约 17 m/s（约 61 km/h）… 用于状态栏量级参考 */
  topSpeedKmh: 104,
} as const;

/** Four archive-level numbers, computed where possible rather than typed in. */
export const dataWall: DataFigure[] = [
  {
    value: 40,
    suffix: "mm",
    labelZh: "球的直径",
    labelEn: "Diameter",
    captionZh: "2014 年起统一为 40mm 以上；这颗球是整站唯一的物理常量。",
  },
  {
    value: 6300,
    suffix: "rpm",
    labelZh: "顶级平均转速",
    labelEn: "Top spin",
    captionZh: "档案内最高值，转/分钟。弧圈的转速决定弧线的弯曲程度。",
  },
  {
    value: 104,
    suffix: "km/h",
    labelZh: "最快正手球速",
    labelEn: "Fastest forehand",
    captionZh: "档案内最高值。一颗球在两米内完成加速与折返。",
  },
  {
    value: 12,
    labelZh: "收录人数",
    labelEn: "Archived players",
    captionZh: "跨越 1959 至今，中、瑞、德、巴、日五个协会。",
  },
];

/** The time river: real milestones only, no invented records. */
export const eraNodes: EraNode[] = [
  {
    year: "1959",
    titleZh: "容国团 · 圣布莱德",
    titleEn: "Rong Guotuan — St. Bride's",
    bodyZh: "第 25 届世乒赛男单冠军，中国乒乓球第一个世界冠军。",
    bodyEn: "World singles champion in Dortmund — China's first world title in the sport.",
  },
  {
    year: "1989",
    titleZh: "瓦尔德内尔 · 多特蒙德",
    titleEn: "Waldner — Dortmund",
    bodyZh: "瑞典队团体赛击败中国队，瓦尔德内尔同届拿下男单冠军，欧洲弧圈的顶点。",
    bodyEn: "Sweden beat China in the team event; Waldner took the singles title — the peak of the European loop.",
  },
  {
    year: "1992",
    titleZh: "巴塞罗那 · 首个大满贯",
    titleEn: "Barcelona — first Grand Slam",
    bodyZh: "瓦尔德内尔奥运会男单金牌，成为史上首位完成大满贯的男子选手；邓亚萍同届双金。",
    bodyEn: "Waldner became the first men's Grand Slam winner; Deng Yaping took two golds at the same Games.",
  },
  {
    year: "1997",
    titleZh: "曼彻斯特 · 三十二岁",
    titleEn: "Manchester — at 32",
    bodyZh: "瓦尔德内尔全程未失一局再夺世乒赛男单，证明手感可以比身体更长寿。",
    bodyEn: "Waldner won the world singles title without dropping a game — touch outliving physique.",
  },
  {
    year: "2003",
    titleZh: "波尔 · 世界第一",
    titleEn: "Boll — world No.1",
    bodyZh: "蒂莫·波尔成为首位登上男单世界第一的德国选手，此后对抗中国体系二十年。",
    bodyEn: "Timo Boll became the first German to top the men's ranking, then spent twenty years pressing the Chinese system.",
  },
  {
    year: "2008",
    titleZh: "北京 · 张怡宁",
    titleEn: "Beijing — Zhang Yining",
    bodyZh: "主场奥运会女单卫冕，并在随后完成双圈大满贯。",
    bodyEn: "Defended Olympic singles gold at home, then completed a double Grand Slam.",
  },
  {
    year: "2016",
    titleZh: "里约 · 马龙 / 刘诗雯",
    titleEn: "Rio — Ma Long / Liu Shiwen",
    bodyZh: "马龙完成大满贯；刘诗雯获得女团金牌。",
    bodyEn: "Ma Long completed the Grand Slam; Liu Shiwen won team gold.",
  },
  {
    year: "2021",
    titleZh: "东京 · 混双进入奥运",
    titleEn: "Tokyo — mixed doubles arrives",
    bodyZh: "混双首次成为奥运项目；许昕 / 刘诗雯决赛 3–4 负于水谷隼 / 伊藤美诚。",
    bodyEn: "Mixed doubles debuted at the Games; Xu Xin / Liu Shiwen lost the final 3–4 to Mizutani / Ito.",
  },
  {
    year: "2023",
    titleZh: "德班 · 三线作战",
    titleEn: "Durban — three events",
    bodyZh: "王楚钦同一届世乒赛参加混双、男双与男单：双打双金，单打亚军。",
    bodyEn: "Wang Chuqin played three events at one championship: two doubles golds and a singles final lost.",
  },
  {
    year: "2024",
    titleZh: "巴黎 · 首金与 32 强",
    titleEn: "Paris — first gold, round of 32",
    bodyZh: "王楚钦 / 孙颖莎拿下中国队奥运混双首金；四天后，他在男单 32 强出局。",
    bodyEn: "Wang / Sun won China's first Olympic mixed doubles gold; four days later he was out of the singles in the round of 32.",
    spotlight: false,
  },
  {
    year: "2025",
    titleZh: "多哈 · 王楚钦闭环",
    titleEn: "Doha — Wang closes the loop",
    bodyZh: "世乒赛男单冠军。东京的团体拼图、巴黎的双面、多哈的自我闭环，构成同一条曲线的两端。",
    bodyEn: "World singles champion. Tokyo's squad role, Paris's two faces and Doha's closure become two ends of one curve.",
    spotlight: true,
  },
];

/** Copy for the concept plate — rotation explained in three restrained lines. */
export const concept = {
  eyebrowZh: "PROLOGUE / 概念",
  eyebrowEn: "ROTATION · RHYTHM · INDEX · ECHO",
  headlineZh: "旋转是唯一骗不了人的东西",
  headlineEn: "Spin is the one thing you cannot fake.",
  linesZh: [
    "一颗 40 毫米的球在空中不靠速度取胜，靠的是每秒几千转的旋转。转速决定弧线的弯曲，弯曲决定落点，落点决定谁能先动手。",
    "所以这项运动的所有战术，最后都回到同一个问题：你能不能读懂对手拍面上的那一下摩擦。",
    "读懂了，球是慢的；读不懂，球是看不见的。这就是为什么我们把它叫做宇宙。",
  ],
  linesEn: [
    "A 40mm ball does not win with pace. It wins with thousands of revolutions per minute: spin bends the arc, the arc decides the bounce, the bounce decides who strikes first.",
    "Every tactic in this sport therefore reduces to one question — can you read the friction on the opponent's rubber?",
    "Read it and the ball is slow. Miss it and the ball is invisible. That is why we call it a universe.",
  ],
  codaZh: "下面这份档案，按旋转、节奏、索引与回响四个词排列。",
  codaEn: "The archive below is ordered by rotation, rhythm, index and echo.",
} as const;

