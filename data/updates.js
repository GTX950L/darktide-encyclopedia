/* 版本 / 剧情线。暗潮是 live-service，剧情随更新推进，时间轴按现实更新日期排序。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [] };

window.DB.updates.push(
  {
    id: 'launch',
    type: 'update',
    name: '本体发售',
    en: 'Launch',
    date: '2022-11-30',
    sort: 20221130,
    mode: 'launch',
    patch: '1.0',
    aliases: ['本体', '首发', 'Tancred Bastion'],
    brief: '囚船被劫、沃尔弗逃脱、废弃者入伍——整条主线的起点。',
    sections: [
      { h: '开局', s: 0, p: '玩家角色作为囚犯被押上运输船坦瑞德堡号，船上同时押送着莫比亚第六团的指挥层。第六团突袭劫船，救走指挥官比隆·沃尔弗上尉，玩家在混乱中救出刑讯者佐拉，以此换取免死，被征召进格伦迪尔的战帮。' },
      { h: '战役结构', s: 0, p: '玩家以「废弃者」身份在哀星号接受任务，逐步取得战帮信任：夺取补给、调查恶魔瘟疫、刺杀沃尔弗的心腹。中途发现舰上有内鬼，拷问官兰尼克主导排查，最终揪出并处决叛徒。' },
      { h: '结局', s: 1, p: '战役终局击杀沃尔弗的两名心腹——卡纳克双胞胎，玩家被正式接纳为审判庭成员。此后新任务以季度更新形式持续加入，各自独立成篇但共享同一条元叙事。' }
    ],
    keyFigures: ['grendyl', 'zola', 'rannick', 'brahms', 'morrow', 'hadron', 'wolfer', 'karnak-twins'],
    missions: [],
    related: ['traitor-curse'],
    sources: ['Warhammer 40,000: Darktide 游戏内任务简报与台词', '官方发售公告'],
    updated: '2026-12-14'
  },
  {
    id: 'traitor-curse',
    type: 'update',
    name: '叛徒诅咒（第一 / 第二部）',
    en: 'The Traitor Curse Part I & II',
    date: '2023-11-13',
    sort: 20231113,
    mode: 'major',
    patch: '1.2.x',
    aliases: ['Traitor Curse', '一周年更新'],
    brief: '一周年两部曲：开 Carnival 新区域，第一次正面讲莫比亚六团的动机。',
    sections: [
      { h: '第一部', s: 0, p: '第一部上线，加入新过场影片、Carnival 区域与其中的 Mercantile 任务，并把老兵的技能树重做为基石（Keystone）结构。过场首次交代第六团为何倒向混沌。' },
      { h: '第二部', s: 0, p: '第二部紧随其后上线，继续推进 Carnival 剧情线，为紧接着的 Orthus 攻势做铺垫。' }
    ],
    keyFigures: ['wolfer', 'rannick'],
    missions: ['mercantile'],
    related: ['launch', 'orthus-offensive'],
    sources: ['Fatshark 官方公告（2023-11）', 'Traitor Curse 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'orthus-offensive',
    type: 'update',
    name: 'Orthus 攻势',
    en: 'The Orthus Offensive',
    date: '2023-12-14',
    sort: 20231214,
    mode: 'event',
    patch: '1.2.x',
    aliases: ['Orthus', '卡纳克双胞胎'],
    brief: '把卡纳克双胞胎做成独立 Boss 任务，正面收束沃尔弗的心腹线。',
    sections: [
      { h: '内容', s: 1, p: '新增以卡纳克双胞胎为对手的 Boss 任务。此前本体战役已击败二人，此版本把这场战斗独立成可重复挑战的关卡，并围绕「沃尔弗的副手」补完叙事。' },
      { h: '口径', s: 1, p: 'Boss 可重复挑战属游戏机制，不代表剧情上复活；人物状态仍按战役结果记为已死亡。' }
    ],
    keyFigures: ['karnak-twins', 'wolfer'],
    missions: ['orthus-offensive'],
    related: ['traitor-curse', 'path-of-redemption'],
    sources: ['Fatshark 官方公告（2023-12-14）', 'Orthus Offensive 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'path-of-redemption',
    type: 'update',
    name: '救赎之路',
    en: 'Path of Redemption',
    date: '2024-04-17',
    sort: 20240417,
    mode: 'major',
    patch: '1.3.0',
    brief: '补完「废弃者」的身份叙事，扩展惩戒（Penance）系统。',
    sections: [
      { h: '内容', s: 0, p: '以「赎罪」为主题的大版本，扩充惩戒进度与相关奖励，强化玩家角色从囚犯到审判庭成员的叙事线；新增赎罪圣所与苦修主管赫斯提亚·普莱恩（Hestia Prine），苦修奖励与「赫斯提亚的祝福」由她发放。' },
      { h: '备注', s: 0, p: '版本号未在公告中给出唯一值，标注为 1.2.x；补丁编号需按官方 patch notes 复核。' }
    ],
    keyFigures: ['rannick', 'zola', 'prine'],
    missions: [],
    related: ['orthus-offensive', 'secrets-of-machine-god'],
    sources: ['Fatshark 官方公告（2024-04）', 'Path of Redemption 补丁说明'],
    note: '补丁号 1.3.0（Patch #18；Version History 记 2024-04-16，官方页记 04-17）。',
    updated: '2026-12-14'
  },
  {
    id: 'secrets-of-machine-god',
    type: 'update',
    name: '机械神的秘密',
    en: 'Secrets of the Machine God',
    date: '2024-06-25',
    sort: 20240625,
    mode: 'major',
    patch: '1.4.0',
    brief: '新增任务 Clandestium Gloriana（此前称 Atelium Foundryplex Omega V）：唤醒沉睡的机械教铸造复合体。',
    sections: [
      { h: '任务', s: 0, p: '新增任务 Clandestium Gloriana——官方补丁说明写明它即此前预告的 Atelium Foundryplex Omega V：深入被遗忘的铸造复合体（Machinaria Gloriana 之一）并将其重新唤醒；冰冻环境、有发布者随队、终局事件可变。' },
      { h: '武器', s: 0, p: '加入爆弹手枪、双管霰弹枪、震击锤与欧格林镐类等武器。' }
    ],
    keyFigures: ['hadron'],
    missions: ['clandestium-gloriana'],
    related: ['path-of-redemption', 'unlocked-and-loaded'],
    sources: ['Fatshark 官方公告（2024-06-25）', '1.4.x 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'unlocked-and-loaded',
    type: 'update',
    name: '解锁与装填',
    en: 'Unlocked and Loaded',
    date: '2024-09-25',
    sort: 20240925,
    mode: 'major',
    patch: '1.5.0',
    brief: '物品系统重做：武器成长与打造链被整体改写。',
    sections: [
      { h: '内容', s: 0, p: '物品化（Itemization）大改，重做武器成长、打造与获取路径，是发售以来对装备系统影响最大的一次更新。' }
    ],
    keyFigures: ['melk', 'brunt'],
    missions: ['rolling-steel'],
    related: ['secrets-of-machine-god', 'grim-protocols'],
    sources: ['Fatshark 官方公告（2024-09-25）', '1.5.0 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'grim-protocols',
    type: 'update',
    name: '阴森协议',
    en: 'Grim Protocols',
    date: '2024-12-03',
    sort: 20241203,
    mode: 'major',
    patch: '1.6.0',
    brief: '加入终局模式 Havoc 与 Carnival 新任务「黑暗圣餐」，二周年更新。',
    sections: [
      { h: 'Havoc', s: 1, p: '新增终局玩法 Havoc：逐级递增的修正与更高难度，面向已熟悉特提恩的老手。' },
      { h: '任务与武器', s: 0, p: '新任务 Dark Communion 回到 Carnival 深处；新增双手动力剑、双手力场剑与欧格林重机枪三个武器族。' }
    ],
    keyFigures: ['grendyl', 'wolfer'],
    missions: ['dark-communion'],
    related: ['unlocked-and-loaded', 'nightmares-and-visions'],
    sources: ['Fatshark 官方公告（2024-12-03）', '1.6.0 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'nightmares-and-visions',
    type: 'update',
    name: '噩梦与幻象',
    en: 'Nightmares and Visions',
    date: '2025-03-25',
    sort: 20250325,
    mode: 'major',
    patch: '1.7.0',
    brief: 'Mortis 试炼上线，剧情向亚空间与幻象一侧偏移。',
    sections: [
      { h: '内容', s: 1, p: '新增 Mortis Trials 玩法，以试炼形式呈现灵能与亚空间幻象题材，是版本线第一次明显离开「清剿街区」的结构。' }
    ],
    keyFigures: ['sefoni'],
    missions: [],
    related: ['grim-protocols', 'battle-for-tertium'],
    sources: ['Fatshark 官方公告（2025-03-25）', '1.7.0 补丁说明'],
    note: 'Mortis Trials 中文按B站中文整理写作「死灵试炼」，见「死灵试炼」词条。',
    updated: '2026-12-14'
  },
  {
    id: 'battle-for-tertium',
    type: 'update',
    name: '特提恩之战',
    en: 'Battle for Tertium',
    date: '2025-06-23',
    sort: 20250623,
    mode: 'major',
    patch: '1.8.x',
    brief: '主线正面推进特提恩战局，同时开放仲裁官职业。',
    sections: [
      { h: '内容', s: 0, p: '免费更新推进特提恩战局，同期上线第五个职业「仲裁官」（Arbites），带警犬 Cyber-Mastiff 与防暴盾等专属装备。' },
      { h: '口径', s: 0, p: '职业上线与剧情更新同日推出，合并为一条版本条目，具体补丁号标注 1.8.x。' }
    ],
    keyFigures: ['grendyl', 'wolfer'],
    missions: [],
    related: ['nightmares-and-visions', 'bound-by-duty'],
    sources: ['Fatshark 官方公告（2025-06-23）', '1.8.x 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'bound-by-duty',
    type: 'update',
    name: '职责所系',
    en: 'Bound by Duty',
    date: '2025-09-23',
    sort: 20250923,
    mode: 'major',
    patch: '1.9.x',
    brief: '以审判庭职责为主题的免费更新，继续补完废弃者的身份线。',
    sections: [
      { h: '内容', s: 0, p: '免费更新，围绕「职责」与废弃者的效忠叙事展开，配套系统与奖励调整。具体任务清单以官方 patch notes 为准。' }
    ],
    keyFigures: ['rannick', 'morrow'],
    missions: [],
    related: ['battle-for-tertium', 'no-mans-land'],
    sources: ['Fatshark 官方公告（2025-09-23）', '1.9.x 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'no-mans-land',
    type: 'update',
    name: '无人之境',
    en: "No Man's Land",
    date: '2025-12-02',
    sort: 20251202,
    mode: 'major',
    patch: '1.10.0',
    brief: '开辟特提恩城墙外的新战区与无人之境行动，同时开放第六个职业「巢都渣滓」。',
    sections: [
      { h: '内容', s: 0, p: '新增无人之境战区与行动任务「无人之境行动」：护送骑士指挥官德拉戈与黎曼鲁斯战车「狮心」号攻入康索拉之愚；同线战役还有前两章 Rolling Steel 与 Excise Vault Spireside-13。同期上线巢都渣滓（Hive Scum）职业，代表亚托玛的犯罪集团「康克莱夫」，可双持武器并自制兴奋剂。' },
      { h: '口径', s: 0, p: '职业与地图同日上线，合并为一条版本条目；行动任务不属于常规七类目标，任务 obj 记「—」（见任务条目 note）。' }
    ],
    keyFigures: ['brahms', 'dragor'],
    missions: ['no-mans-land'],
    related: ['bound-by-duty', 'beyond-the-hive'],
    sources: ['Fatshark 官方公告（2025-12-02）', '1.10.0 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'beyond-the-hive',
    type: 'update',
    name: '巢都之外',
    en: 'Beyond the Hive',
    date: '2026-03-17',
    sort: 20260317,
    mode: 'major',
    patch: '1.11.0',
    brief: 'Expeditions 远征模式上线，战线正式离开特提恩。',
    sections: [
      { h: '内容', s: 0, p: '新增 Expeditions 远征玩法：比常规任务更长的远行行动（如 Deadside Run），带自己的节奏与奖励；配合亚托玛主星其他区域的关卡设计，把叙事从单座巢都扩展到星球尺度。' },
      { h: '口径', s: 0, p: 'Expeditions 是玩法模式而非任务板上的单张地图，因此本条 missions 留空，模式本身见词条「远征（Expeditions）」。' }
    ],
    keyFigures: ['morrow', 'masozi'],
    missions: [],
    related: ['no-mans-land'],
    sources: ['Fatshark 官方公告（2026-03-17）', '1.11.0 补丁说明'],
    updated: '2026-12-15'
  },
  {
    id: 'depths-of-the-damned',
    type: 'update',
    name: '受诅咒的深处',
    en: 'Depths of the Damned',
    date: '2026-09-29',
    sort: 20260929,
    mode: 'major',
    patch: '1.13.0',
    brief: '「Terrors of the Deep」迷你战役、Spillway 关卡与「腐朽先知」Boss 登场，战线下沉到巢都底层。',
    sections: [
      { h: '内容', s: 1, p: '免费更新，新增三关迷你战役「Terrors of the Deep」（Noble Prerogative / Lords and Lies / Honour among Thieves；前两关复用货运场与巴洛斯飞地，终章为新关卡 Spillway），以及 Spillway 关卡、Prophet of Decay（腐朽先知）Boss、新武器与限时活动。' },
      { h: '战役', s: 1, p: '巴奎特家族与叛军的旧账（首关）与普莱恩的马格莱夫身份线（次关与终章）并行：曼格林·马格莱夫爵士在舰上指控普莱恩，喝下布拉姆斯递来的毒茶身亡、由哈洛薇特压成失踪；褴褛王被普莱恩叫布鲁特制服后配合调查；终章揭示「腐朽先知」是借新躯壳复活的罗丁·卡纳克，兰尼克随后提到「枯萎兄弟会」并准备请「专家」，与下一版本登舰的见习修女呼应。' },
      { h: '备注', s: 0, p: '职业条目单独收录：护教军、见习修女。官方对战役名写法不一：1.13.0 补丁说明作 Terrors of the Deep，活动公告作 Terror in the Depths，官网文章作 Terrors in the Depths；三关与顺序一致。' }
    ],
    keyFigures: ['grendyl', 'prine', 'melk', 'ragged-king'],
    missions: ['noble-prerogative', 'lords-and-lies', 'honour-among-thieves', 'spillway'],
    related: ['beyond-the-hive', 'skitarii', 'sister-novitiate'],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Patch 1.13.0 补丁说明', 'Fandom Darktide Wiki（Terror in the Depths）'],
    note: '补丁号按官方 Patch 1.13.0（旧记 1.12.x 有误）。战役三关的剧情细节与人物独白主要来自社区整理（1d6chan、Steam 讨论、JoPlaysGames 视频转述），原句待游戏内文本复核。',
    updated: '2026-12-18'
  },
  {
    id: 'skitarii',
    type: 'update',
    name: '护教军职业',
    en: 'Skitarii Class',
    date: '2026-06-23',
    sort: 20260623,
    mode: 'class',
    patch: '1.12.0',
    aliases: ['Skitarii', '斯基塔里'],
    brief: '第七个职业：机械教的义体步兵，配伺服颅骨与机械教造物。',
    sections: [
      { h: '内容', s: 0, p: '新职业，代表机械神教的义体步兵（Skitarii）。拥有机械教专属武器与伺服颅骨随从，是职业线里第一次把机械教从 NPC 侧搬到玩家侧。' },
      { h: '口径', s: 0, p: '职业上线与 1.12.0 补丁同期；具体天赋与武器清单以官方职业页为准。' }
    ],
    keyFigures: ['hadron'],
    missions: [],
    related: ['beyond-the-hive', 'depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-06-23）', '1.12.0 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'sister-novitiate',
    type: 'update',
    name: '见习修女职业',
    en: 'Sister Novitiate',
    date: '2026-12-07',
    sort: 20261207,
    mode: 'class',
    patch: '1.14.0',
    brief: '第八个职业、第四个职业 DLC：修女会见习者，信仰资源 + 六选二「信仰之举」。',
    sections: [
      { h: '内容', s: 0, p: '见习修女是尚未获准穿动力甲的修女会新人，靠「信仰」（Faith）资源驱动六种「信仰之举」（Acts of Faith），每次可装备其中两种；专属武器与「信仰之举」体系全部围绕支援与前线韧性设计。' },
      { h: '同期', s: 0, p: '同日免费补丁 1.14.0 把热熔枪（Meltagun）加入军械库，由见习修女与老兵共用；另有「Defend the Faithful」限时活动与 +25% 经验周末（档期见口径备注）。' },
      { h: '口径', s: 1, p: '本条按上线事实归档：补丁 1.14.0；此前「待上线」的月份占位已作废（日期见元数据与口径备注）。' }
    ],
    keyFigures: ['prine'],
    missions: [],
    related: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-11-12 公布 / 2026-12-07 上线）', '免费补丁 1.14.0 说明'],
    note: '2026-11-12 公布、2026-12-07 上线（补丁 1.14.0）；+25% 经验周末 12-11 至 12-14。上线后细节以补丁说明与职业页为准。',
    updated: '2026-12-15'
  },
  {
    id: 'the-signal',
    type: 'update',
    name: '信号',
    en: 'The Signal',
    date: '2022-12-15',
    sort: 20221215,
    mode: 'content',
    patch: '1.0.20',
    aliases: ['The Signal', 'Community Update #6', '信号更新'],
    brief: '发售后首个内容更新：通讯复合体 154/2f 与新状况「狩猎时刻」。',
    note: '官方补丁号 1.0.20；原定 12-14 上线，因武器测试推迟到 12-15。',
    sections: [
      { h: '内容', s: 0, p: '新增任务 Comms-Plex 154/2f：潜入通讯复合体，登上 HL-19-24 档案馆屋顶，把情报传给帝国盟友。两把新武器：狂信徒双手动力锤 Indignatus Mk IVe Crusher、欧格林单手动力锤 Achlys Mk I Power Maul。锻造菜单加入「精炼」（Refine）；开放 2–4 人私人游戏；新状况 Hunting Grounds（瘟疫猎犬数量增加）；聊天、跳过开场动画等体验修补。' },
      { h: '口径', s: 0, p: '官方补丁号 1.0.20；原定档期因武器测试顺延一日（见口径备注）。' }
    ],
    keyFigures: [],
    missions: ['comms-plex-154-2f'],
    related: ['launch', 'traitor-curse'],
    sources: ['Steam 官方公告（Patch 1.0.20 The Signal）', 'Fatshark 论坛'],
    updated: '2026-12-15'
  },
  {
    id: 'blessings-of-omnissiah',
    type: 'update',
    name: '万机之神的祝福',
    en: 'Blessings of the Omnissiah',
    date: '2023-02-22',
    sort: 20230222,
    mode: 'patch',
    patch: '1.0.30',
    brief: '锻造收尾：获得与重铸祝福、战备栏，任务板扩到 16 个任务。',
    sections: [
      { h: '内容', s: 0, p: '加入武器祝福的获取与重铸；战备栏（Wargear Sets，最多 5 套）；布伦特军械库可按型号（Mk）直接买武器；西尔·梅尔克周合约重做；神龛费用按装备评分调整；任务板任务数 12→16；表情动作上线。' }
    ],
    keyFigures: ['brunt', 'melk', 'hadron'],
    missions: [],
    related: ['the-signal', 'tools-of-war'],
    sources: ['官方补丁说明（Patch #4 / 1.0.30）', 'devtrackers 存档'],
    updated: '2026-12-15'
  },
  {
    id: 'tools-of-war',
    type: 'update',
    name: '战争工具',
    en: 'Tools of War',
    date: '2023-03-22',
    sort: 20230322,
    mode: 'content',
    patch: '—',
    brief: '10 个新武器型号、新状况组合，灵能者「危机消除」重做。',
    sections: [
      { h: '内容', s: 0, p: '10 个新武器型号（含 Deimos Mk IV / Illisi Mk V 力场剑、雷霆锤、战斗霰弹枪、双联重机枪等）；新状况组合轮换（Shock Troop Gauntlet、Ventilation Purge with Snipers 等）；灵能者「危机消除」机制重做；军械交易所迁到神龛旁；AMD FSR 2.2 与 RTX 全局光照。' }
    ],
    keyFigures: ['hadron'],
    missions: [],
    related: ['blessings-of-omnissiah', 'rejects-unite'],
    sources: ['官方公告（Tools of War / Patch #6）'],
    note: '内容包的具体补丁号未逐位核对，记「—」。',
    updated: '2026-12-15'
  },
  {
    id: 'rejects-unite',
    type: 'update',
    name: '废弃者联合',
    en: 'Rejects Unite',
    date: '2023-05-29',
    sort: 20230529,
    mode: 'content',
    patch: '1.1.0',
    brief: '两张新任务（赛科拉克斯档案馆、升降机 31 号）与第四种巨兽「混沌孽生」。',
    sections: [
      { h: '内容', s: 0, p: '新任务 Archivum Sycorax（王座区档案馆：查证异端是否得到巢都内部协助）与 Ascension Riser 31（隘口枢纽：截获运往巢都盟友的棱晶水晶）；第四种怪物 Chaos Spawn（混沌孽生）加入敌人池；三场社区活动；军需官外观商店改版。' }
    ],
    keyFigures: [],
    missions: ['archivum-sycorax', 'ascension-riser-31'],
    related: ['tools-of-war', 'traitor-curse'],
    sources: ['Steam 官方公告（Content Drop - Rejects Unite / Patch #10）'],
    updated: '2026-12-15'
  },
  {
    id: 'into-the-maelstrom',
    type: 'update',
    name: '翻涌风暴',
    en: 'Into the Maelstrom',
    date: '2023-08-07',
    sort: 20230807,
    mode: 'patch',
    patch: '—',
    brief: 'Maelstrom 与金级（Auric）行动上线；任务板动态刷新、账号通用钱包。',
    sections: [
      { h: '内容', s: 0, p: '新任务类型 Maelstrom（风暴）与金级（Auric）行动；任务板动态刷新；快捷加入奖励；精炼可指定具体特质；武器可改两个特质/祝福；账号级通用钱包（合并各角色货币）；升级经验下调。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['class-overhaul', 'traitor-curse'],
    sources: ['官方公告（Patch #12 Into the Maelstrom）'],
    note: '补丁号未逐位核对，记「—」。',
    updated: '2026-12-15'
  },
  {
    id: 'class-overhaul',
    type: 'update',
    name: '职业重制',
    en: 'Class Overhaul',
    date: '2023-10-03',
    sort: 20231003,
    mode: 'major',
    patch: '—',
    brief: '发售以来最大更新：四职业改天赋树，并同步登陆 Xbox。',
    sections: [
      { h: '内容', s: 1, p: '四职业全面改为天赋树（每级成长加点至 30 级），新技能与基石；同步登陆 Xbox Series X/S。' },
      { h: '小卖部', s: 0, p: 'Patch 13/14 期间，哀星号小卖部（Commissary）由玛拉·文奇接手经营。' }
    ],
    keyFigures: ['mara-vinci'],
    missions: [],
    related: ['into-the-maelstrom', 'traitor-curse'],
    sources: ['官方公告（Patch #13 Class Overhaul）'],
    note: '补丁号未逐位核对，记「—」。',
    updated: '2026-12-15'
  },
  {
    id: 'decollation-crusade',
    type: 'update',
    name: '斩首远征',
    en: "Hestia's Decollation Crusade",
    date: '2024-05-23',
    sort: 20240523,
    mode: 'event',
    patch: '—',
    brief: 'SKULLS 活动：为圣梅塞利纳的「断头日」斩首异端，替灵魂赎罪。',
    note: '活动档期：5/23–5/30 12:00 UTC（限时一周）。',
    sections: [
      { h: '文案', s: 0, p: '官方公告：圣梅塞利纳曾斩下一颗布朗克斯卫星上腐化统治者的头颅，纪念日称为 Severance Day；赫斯提亚因此发起「斩首远征」——「像蒙福的梅塞利纳·荣光女王那样，今日我们痛击敌人；斩下他们的头颅，救赎其灵魂，献给伟大的圣徒。」' },
      { h: '玩法', s: 0, p: '限时一周（档期见口径备注）：完成对应条件的任务，靠爆头/斩首得分推进；奖励国库券、塑钢、金刚石。' }
    ],
    keyFigures: ['prine'],
    missions: [],
    related: ['path-of-redemption'],
    sources: ['Steam 公告（Hestia\'s Decollation Crusade - Skulls 2024 Live NOW）'],
    updated: '2026-12-15'
  },
  {
    id: 'day-of-atonement',
    type: 'update',
    name: '赎罪日',
    en: 'The Day of Atonement',
    date: '2025-12-04',
    sort: 20251204,
    mode: 'event',
    patch: '—',
    brief: '被窃口粮污染贫民区，普莱恩号召在圣梅塞利纳的祭坛前祈祷、搜集圣髑。',
    note: '活动档期 12/4–12/8，同期 Steam 免费周末。',
    sections: [
      { h: '文案', s: 0, p: '随 1.10.0 公告释出的信件（署名赫斯提亚·普莱恩）：「特提恩贫苦居住区传来令人不安的消息。近日发放给这些不幸居民、随后被追回的口粮似乎已受污染……我主国教的大人们发出了赎罪日的号令。向亲爱的圣梅塞利纳·荣光女王祈求宽恕与庇护……唯有虔敬，才能拯救这座城市。」' },
      { h: '玩法', s: 0, p: '带 Atonement 条件的任务里祈祷圣龛、击败激活后出现的敌人、沿途搜集圣髑；奖励档位从 200 到 4500（国库券/塑钢/金刚石/徽记，最终档 500 Aquilas）；同期另有 Steam 免费周末（档期见口径备注）。' }
    ],
    keyFigures: ['prine'],
    missions: [],
    related: ['no-mans-land'],
    sources: ['1.10.0 补丁说明', 'Fatshark 论坛（In-Game Live Event: The Day of Atonement）'],
    updated: '2026-12-15'
  },
  {
    id: 'cartels-favour',
    type: 'update',
    name: '卡特尔的恩惠',
    en: "Cartel's Favour",
    date: '2026-01-29',
    sort: 20260129,
    mode: 'event',
    patch: '—',
    brief: '卡特尔把强化针剂发遍特提恩：所有兴奋剂效果提升，并附带毒气抗性。',
    note: '官方活动页标 2026-03-13，正文却写「到 2 月 16 日」；Steam 活动预告显示 2026-01-29 至 02-16，本条目按 01-29 记。',
    sections: [
      { h: '文案', s: 0, p: '「卡特尔打开了他们的库房，放出强化兴奋剂帮我们对抗日益高涨的浪潮。不甘心上城区这副样子，也想证明自己的价值，卡特尔药剂师调了一批特殊强化兴奋剂，分发到特提恩各处。它们对告诫会近来对民众施放的毒气袭击尤其有效。带上它们去试试吧。」' },
      { h: '玩法', s: 0, p: '活动期间所有可用兴奋剂（含卡特尔特供）都被强化：效果提升，并附带毒气抗性层数；奖励国库券、塑钢、金刚石，最终档给全新徽记框。' },
      { h: '口径', s: 0, p: '官方活动页的日期与正文自相矛盾（页面所标日期晚于正文写的结束日）；Steam 活动预告与官方页也不一致。本条目按 Steam 活动预告的起始日归档（详见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['no-mans-land'],
    sources: ['官方活动页（Special Live Event: Cartel\'s Favour）', 'Steam 活动预告'],
    updated: '2026-12-15'
  },
  {
    id: 'rumbling-giants',
    type: 'update',
    name: '轰鸣巨人',
    en: 'Rumbling Giants',
    date: '2026-02-27',
    sort: 20260227,
    mode: 'event',
    patch: '—',
    brief: '带 Rumbling Giants 条件的任务：欧格林征召兵潮、连环爆炸与巨型怪物传闻，限时开放。',
    note: 'Steam 活动页显示档期 2026-02-27 至 03-17（比公告早一日）。',
    sections: [
      { h: '文案', s: 0, p: '「叛徒最新的猛攻要把巢都的地基都震松了——除非你们下去拦住他们。苦艾特工报告了空前的破坏：成群被征召的欧格林、大规模爆炸，以及多次目击到巨大的怪物。」' },
      { h: '玩法', s: 0, p: '完成带 Rumbling Giants 条件的任务；奖励国库券、塑钢、金刚石，最终档给纪念徽记。档期见口径备注。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['nurgles-might'],
    sources: ['官方公告（Special Live Event: Rumbling Giants Live Now）', 'Steam 活动页'],
    updated: '2026-12-15'
  },
  {
    id: 'nurgles-might',
    type: 'update',
    name: '纳垢之力',
    en: "Nurgle's Might",
    date: '2026-04-23',
    sort: 20260423,
    mode: 'event',
    patch: '—',
    brief: '精英潮：敌人数大减，几乎全是精英、专家与巨兽，而且异常抗打。',
    note: '活动至 5/10。',
    sections: [
      { h: '文案', s: 0, p: '「Rumbling Giants 的喧嚣混乱之后，特提恩的街道异常安静。别放松警惕：异端人数虽少，苦艾特工却报告敌军展现出异常的抗伤能力……这是纳垢之力的体现。」' },
      { h: '玩法', s: 0, p: '带 Indomitable Incursion 条件的任务：敌人数大幅减少，但几乎全是精英、专家与巨兽，且抗伤异常；仅在 Heresy、Damnation、Auric 难度开放，限时开放（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['rumbling-giants'],
    sources: ['官方公告（Special Live Event: Nurgle\'s Might）'],
    updated: '2026-12-15'
  },
  {
    id: 'dark-rites',
    type: 'update',
    name: '亵渎圣礼',
    en: 'Dark Rites',
    date: '2026-05-20',
    sort: 20260520,
    mode: 'event',
    patch: '—',
    brief: '纳垢神龛玩法：不拆则敌强，拆了触发代价事件，掉落的伺服颅骨能把「赐福」变成小队增益。',
    sections: [
      { h: '玩法', s: 0, p: '任务里刷出纳垢神龛（每区域至多 2 个、全图约 5 个）：不摧毁则持续强化周边敌人；摧毁会触发「代价事件」——尸潮、混沌卵、纳垢兽、瘟疫欧格林，甚至可能是连长；神龛碎后掉落伺服颅骨，回收后全队叠加「颅骨共鸣」增益——收集越多，刷怪越快、强敌越多。' },
      { h: '口径', s: 0, p: '官方公告页有该活动；具体数值与机制细节来自社区拆解。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['nurgles-might'],
    sources: ['官方新闻页', '社区拆解（233 乐园等）'],
    note: '玩法细节为社区拆解，数值以游戏内为准。',
    updated: '2026-12-15'
  },
  {
    id: 'shambling-horrors',
    type: 'update',
    name: '蹒跚惊惧',
    en: 'Shambling Horrors',
    date: '2026-08-20',
    sort: 20260820,
    mode: 'event',
    patch: '—',
    brief: '无尽尸潮：带 Endless Hordes 修正的任务，街区被感染者淹没。',
    note: '活动至 9/2。',
    sections: [
      { h: '文案', s: 0, p: '「不管告诫会在搞什么，看起来正在感染人口。尸潮目击在增加，有些街区已经彻底沦陷。这不是单个居住区陷落——是更黑暗的事，也许是更糟未来的先兆。」' },
      { h: '玩法', s: 0, p: '带 Endless Hordes 修正的任务；奖励国库券、塑钢、金刚石，最终档给纪念徽记；限时开放（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['arcane-ruin'],
    sources: ['官方公告（Special Live Event: Shambling Horrors）'],
    updated: '2026-12-15'
  },
  {
    id: 'arcane-ruin',
    type: 'update',
    name: '奥秘废墟',
    en: 'Arcane Ruin',
    date: '2026-10-22',
    sort: 20261022,
    mode: 'event',
    patch: '—',
    brief: '猎杀恶魔宿主：全服合力击杀终极宿主 Gormaggoth，逐级解锁 Dan Abnett 写的短篇故事。',
    note: '活动至 11/5。',
    sections: [
      { h: '文案', s: 0, p: '告诫会的学者在异端典籍里翻出古老仪式，把强大恶魔封进恶魔宿主的血肉；次级宿主已侵蚀街巷，只有大量肃清，终极宿主 Gormaggoth 才会撕裂现实降临。' },
      { h: '玩法', s: 0, p: '带 Hunted 词缀的任务里击杀恶魔宿主推进个人进度，换武器挂件等奖励；全服伤害累计池合力击杀 Gormaggoth 可解锁头像框，并逐级解锁由 Dan Abnett 撰写的背景短篇；限时开放（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['shambling-horrors', 'grandfathers-gifts'],
    sources: ['官方公告（Special Live Event: Arcane Ruin）', '中文报道（奥术废墟活动上线 / 1.13.4 热修）'],
    updated: '2026-12-15'
  },
  {
    id: 'grandfathers-gifts',
    type: 'update',
    name: '祖父的礼物',
    en: "The Grandfather's Gifts",
    date: '2026-11-12',
    sort: 20261112,
    mode: 'event',
    patch: '—',
    brief: '被亚空间能量畸变的敌人：带 Mutated Horrors 条件，爆头会爆炸。',
    note: '活动至 11/26。',
    sections: [
      { h: '玩法', s: 0, p: '带 Mutated Horrors 条件的任务：敌人被恶浊亚空间能量注入、长出触手，爆头会爆炸；指挥部额外配发弹药、手雷与燃烧弹；奖励国库券、塑钢、金刚石与纪念徽记；限时开放（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['arcane-ruin', 'defend-the-faithful'],
    sources: ['官方公告（The Grandfather\'s Gifts）'],
    updated: '2026-12-15'
  },
  {
    id: 'defend-the-faithful',
    type: 'update',
    name: '守护信徒',
    en: 'Defend the Faithful',
    date: '2026-12-07',
    sort: 20261207,
    mode: 'event',
    patch: '1.14.0',
    brief: '随见习修女上线的圣龛活动：在任务中祈祷圣龛、完成圣龛挑战，另有全服进度条。',
    sections: [
      { h: '文案', s: 0, p: '「随着见习修女的到来，整个特提恩都重燃信仰——至少表面上是这样。蒙福的圣梅塞利纳·荣光女王的神龛遍布街巷。见到就祈祷吧，我们如今比任何时候都更需要她的护佑。但要小心：异端正盯上这些圣地。」' },
      { h: '玩法', s: 0, p: '带 Defend the Faithful 条件的任务里祈祷并完成圣龛挑战，推进个人与全服进度；奖励国库券、塑钢、金刚石，最终档 500 Aquilas。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['sister-novitiate', 'grandfathers-gifts'],
    sources: ['1.14.0 补丁说明（Free Update! Patch 1.14.0 out now!）'],
    updated: '2026-12-15'
  },
  {
    id: 'cry-havoc',
    type: 'update',
    name: '放马过来！',
    en: 'Cry Havoc!',
    date: '2024-12-03',
    sort: 20241203,
    mode: 'event',
    patch: '—',
    brief: '二周年 / 阴森协议配套活动：杜坎要练新兵——打 Havoc，或带 30 级以下新兵出任务就能推进。',
    note: '活动档期 2024-12-03 至 2025-01-07。',
    sections: [
      { h: '文案', s: 0, p: '「杜坎政委要把没上过战场的新兵练成可靠的士兵，再把士兵练成可信赖的老兵。」' },
      { h: '玩法', s: 0, p: '完成 Havoc 任务，或完成任意至少带一名 30 级以下废弃者的任务来推进；奖励国库券、塑钢、金刚石，最终档给武器挂饰；档期见口径备注。' }
    ],
    keyFigures: ['dukane'],
    missions: [],
    related: ['grim-protocols'],
    sources: ['官方公告（Grim Protocols Free Update Out Now / 新活动 Cry Havoc!）'],
    updated: '2026-12-15'
  },
  {
    id: 'the-waking-giants',
    type: 'update',
    name: '苏醒的巨人',
    en: 'The Waking Giants',
    date: '2025-01-16',
    sort: 20250116,
    mode: 'event',
    patch: '—',
    brief: '叛徒第六团大批征召欧格林，队伍膨胀到夸张；限时开放。',
    note: '活动档期延长至 2/10。',
    sections: [
      { h: '文案', s: 0, p: '「叛徒第六团似乎大批征召了欧格林，人数真的膨胀到了夸张的地步。击败这堵腐肉之墙，把特提恩的街道夺回来。」' },
      { h: '玩法', s: 0, p: '在普通与 Auric 任务板完成带 Brute Conscripts 条件的任务；奖励国库券、塑钢、金刚石，最终档给「Killiest Frame」相框。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['day-of-atonement'],
    sources: ['官方公告（Special Live Event: The Waking Giants live through February 10）'],
    updated: '2026-12-15'
  },
  {
    id: 'unrelenting-hordes',
    type: 'update',
    name: '不退的尸潮',
    en: 'Unrelenting Hordes',
    date: '2025-02-20',
    sort: 20250220,
    mode: 'event',
    patch: '—',
    brief: '回归活动：被污染的第 21 团士兵成群压上，高强度尸潮。',
    sections: [
      { h: '口径', s: 0, p: '官方年度总结列名的回归活动（仅名称与年份有官方出处）；具体档期来自社区活动列表，正文未检到可靠一手资料，玩法不补写（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: [],
    sources: ['官方 2025 Wrap-up（活动名单）', '社区活动列表（IDC Games）'],
    note: '官方年度总结仅列名称与年份；社区活动列表记档期约 2025-02-20 前后。除名称外无一手正文，宁缺勿造。',
    updated: '2026-12-15'
  },
  {
    id: 'theatre-day',
    type: 'update',
    name: '剧场一日',
    en: 'A Day at the Theatre',
    date: '2025-03-25',
    sort: 20250325,
    mode: 'event',
    patch: '—',
    brief: '塞弗妮把小队送进「酷刑剧场」：在死灵试炼里连续推进 4 波计 1 分。',
    note: '活动至 4/14。',
    sections: [
      { h: '文案', s: 0, p: '「塞弗妮的新训练协议把你们送进酷刑剧场——在死灵试炼里尽情杀戮。」' },
      { h: '玩法', s: 0, p: '在死灵试炼里连续完成 4 波记 1 分，单轮最多记 3 分；限时开放（档期见口径备注），奖励国库券、塑钢、金刚石与徽记。' }
    ],
    keyFigures: ['sefoni'],
    missions: [],
    related: ['nightmares-and-visions'],
    sources: ['官方公告（A Day At The Theatre - Special Live Event）'],
    updated: '2026-12-15'
  },
  {
    id: 'communication-breakdown',
    type: 'update',
    name: '通讯中断',
    en: 'Communication Breakdown',
    date: '2025-04-24',
    sort: 20250424,
    mode: 'event',
    patch: '—',
    brief: '叛徒第六团用被污染的技术破坏巢都通讯：找到被污染通讯器、完成骇入并通关，每台设备 1 分。',
    note: '活动档期 2025-04-24 至 05-08。',
    sections: [
      { h: '文案', s: 0, p: '「叛徒第六团用被污染的技术破坏了巢都通讯。你得把这些技术异端揪出来，恢复巢都的正常通讯。」' },
      { h: '玩法', s: 0, p: '在任务中找到被污染的通讯设备（Tainted Communications Devices），完成骇入程序，再完成任务；每台设备记 1 点进度。限时开放（档期见口径备注）；奖励国库券、塑钢、金刚石与徽记。' }
    ],
    keyFigures: [],
    missions: [],
    related: [],
    sources: ['官方公告（Special Live Event - Communication breakdown）'],
    updated: '2026-12-15'
  },
  {
    id: 'admonition-ascendant',
    type: 'update',
    name: '告诫会升格',
    en: 'Admonition Ascendant',
    date: '2025-05-22',
    sort: 20250522,
    mode: 'event',
    patch: '—',
    brief: '以告诫会的黑暗仪式与颅骨收集为主题的限时活动（约 18 天）。',
    sections: [
      { h: '玩法（社区攻略）', s: 0, p: '任务带 Dark Ritual 标记：地图各处、箱子与敌人尸体上散落告诫会的颅骨；直接攻击颅骨无效，需靠近按 E 摧毁。地图上的纳垢图腾拆除后给 250 个颅骨，并会刷出混沌卵、告诫会勇士等强敌。' },
      { h: '奖励', s: 0, p: '巴哈姆特攻略帖称：累计 12,000 颅骨拿 500 Aquilas，另有 9,000 颅骨徽章。' },
      { h: '口径', s: 0, p: '官方新闻页有专属公告，但公开检索未取得官方一手正文；以上玩法与奖励为社区口径。' }
    ],
    keyFigures: [],
    missions: [],
    related: [],
    sources: ['官方公告（Special Live Event - Admonition Ascendant）', '巴哈姆特攻略帖（社区）'],
    note: '活动 2025-05-22 起约 18 天；玩法与奖励数字来自社区攻略，非官方公告原文。',
    updated: '2026-12-15'
  },
  {
    id: 'inferno',
    type: 'update',
    name: '烈焰',
    en: 'Inferno',
    date: '2025-06-23',
    sort: 20250623,
    mode: 'event',
    patch: '—',
    brief: '特提恩的街道在燃烧：带 Inferno 条件的任务，奖励最后档给头像框。',
    note: '官方页写 2025-06-23 起、到 07-07；Steam 活动页显示结束 07-14（口径不一，并存）。',
    sections: [
      { h: '文案', s: 0, p: '「特提恩的街道着火了。不管是异端的算计还是帝国执法者太过火，都无所谓了。任务还得跑，下去小心——你们是直接空降进火场。」' },
      { h: '玩法', s: 0, p: '完成带 Inferno 条件的任务；奖励国库券、塑钢、金刚石，最终档给头像框。官方页与 Steam 活动页所载结束日期不一（并存，详见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['battle-for-tertium'],
    sources: ['官方公告（Special Live Event - Inferno）', 'Steam 活动页'],
    updated: '2026-12-15'
  },
  {
    id: 'rotten-armour',
    type: 'update',
    name: '腐烂护甲',
    en: 'Rotten Armour',
    date: '2025-07-24',
    sort: 20250724,
    mode: 'event',
    patch: '—',
    brief: 'Rotten Armour 条件：重锤兵、重甲兵与第六团狂徒穿上「腐烂护甲」——变慢但更硬，流出的血也不干净。',
    note: '官方页写 2025-07-24 至 08-11（Steam 列表显示到 08-14 前后）；2025-09-23 又作为 Havoc 修正回归。',
    sections: [
      { h: '文案', s: 0, p: '「腐化变异了，连敌人身上的护甲都被扭曲。当心这些腐烂恶心的威胁：活动期间任务里的 Crusher、Mauler 与 Scab Rager 会披上被侵蚀的护甲，动作变慢但硬得多！也别碰他们流出的秽物——溅出来的血未必无害。」' },
      { h: '玩法', s: 0, p: '完成带 Rotten Armour 条件的任务，可与 Hunting Grounds、毒气等修正叠加；奖励国库券、塑钢、金刚石，最终档给头像框。官方页与 Steam 列表所载结束日期略有出入；此后又作为 Havoc 修正回归（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['bound-by-duty'],
    sources: ['官方公告（Special Event Live Now: Rotten Armor）', '官方公告（Bound by Duty Update）'],
    updated: '2026-12-15'
  },
  {
    id: 'light-the-fuse',
    type: 'update',
    name: '点燃引线',
    en: 'Light the Fuse!',
    date: '2025-08-21',
    sort: 20250821,
    mode: 'event',
    patch: '—',
    brief: 'Explosive Uprising 条件：苦艾特工报告降落区的爆炸物异常地多，限时开放。',
    note: '官方页写 2025-08-21 开始；Steam 活动列表显示至 2025-09-07。',
    sections: [
      { h: '文案', s: 0, p: '「特提恩的街道越来越劲爆了。苦艾特工报告，降落区出现异常多的爆炸物。」' },
      { h: '玩法', s: 0, p: '完成带 Explosive Uprising 条件的任务；奖励国库券、塑钢、金刚石，最终档给徽记。官方页与 Steam 活动列表所载结束日期不一（详见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: [],
    sources: ['官方公告（Special Live Event: Light the Fuse）', 'Steam 活动页'],
    updated: '2026-12-15'
  },
  {
    id: 'smuggled-munitions',
    type: 'update',
    name: '走私军火',
    en: 'Smuggled Munitions',
    date: '2025-09-23',
    sort: 20250923,
    mode: 'event',
    patch: '—',
    brief: '叛徒第六团突袭本地等离子武器库，要在低能见度里清剿这些等离子小队。',
    sections: [
      { h: '玩法', s: 0, p: '「叛徒第六团的部队洗劫了本地等离子武器库。玩家得把这些危险小队揪出来解决掉。手电筒会派上用场——活动固定附带低能见度条件（Ventilation Purge、Lights Out 或 Power Supply Interruption）。」' }
    ],
    keyFigures: [],
    missions: [],
    related: ['bound-by-duty'],
    sources: ['官方公告（Bound by Duty Update）'],
    updated: '2026-12-15'
  },
  {
    id: 'stolen-rations',
    type: 'update',
    name: '被窃的口粮',
    en: 'Stolen Rations',
    date: '2025-10-21',
    sort: 20251021,
    mode: 'event',
    patch: '—',
    brief: '社区对战活动：搜寻被劫口粮，决定销毁还是回收供养特提恩市民。',
    note: '活动档期 2025-10-21 至 11-10。',
    sections: [
      { h: '玩法', s: 0, p: '玩家在任务中搜寻被劫口粮，并在销毁或回收（用于供养特提恩市民）之间选择；社区每日的集体抉择会直接改变战局规则。限时开放（档期见口径备注）。' }
    ],
    keyFigures: [],
    missions: [],
    related: ['day-of-atonement'],
    sources: ['官方公告（Stolen Rations）', '中文报道（Tide 十周年活动路线图）'],
    updated: '2026-12-15'
  }
);
