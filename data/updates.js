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
      { h: '第一部', s: 0, p: '2023 年 11 月上线，加入新过场影片、Carnival 区域与其中的 Mercantile 任务，并把老兵的技能树重做为基石（Keystone）结构。过场首次交代第六团为何倒向混沌。' },
      { h: '第二部', s: 0, p: '2023 年 12 月上线，继续推进 Carnival 剧情线，为紧接着的 Orthus 攻势做铺垫。' }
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
    patch: '1.2.x',
    brief: '补完「废弃者」的身份叙事，扩展惩戒（Penance）系统。',
    sections: [
      { h: '内容', s: 0, p: '以「赎罪」为主题的大版本，扩充惩戒进度与相关奖励，强化玩家角色从囚犯到审判庭成员的叙事线。' },
      { h: '备注', s: 0, p: '版本号未在公告中给出唯一值，标注为 1.2.x；补丁编号需按官方 patch notes 复核。' }
    ],
    keyFigures: ['rannick', 'zola'],
    missions: [],
    related: ['orthus-offensive', 'secrets-of-machine-god'],
    sources: ['Fatshark 官方公告（2024-04）', 'Path of Redemption 补丁说明'],
    note: 'patch 显示为 1.2.x，具体编号待核。',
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
    missions: [],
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
    note: 'Mortis Trials 的中文官方译名待核，暂用音译「莫提斯试炼」并保留英文。',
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
      { h: '口径', s: 0, p: '职业上线与剧情更新的日期同为 2025-06-23，合并为一条版本条目，具体补丁号标注 1.8.x。' }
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
    patch: '1.12.x',
    brief: 'Spillway 关卡与「腐朽先知」Boss 登场，战线下沉到巢都底层。',
    sections: [
      { h: '内容', s: 1, p: '免费更新，新增 Spillway 关卡与 Prophet of Decay（腐朽先知）Boss，配套新武器与限时活动。' },
      { h: '备注', s: 0, p: '职业条目单独收录：护教军（2026-06-23）、见习修女（2026-12-07）。' }
    ],
    keyFigures: ['grendyl'],
    missions: ['spillway'],
    related: ['beyond-the-hive', 'skitarii'],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Depths of the Damned 补丁说明'],
    updated: '2026-12-14'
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
      { h: '内容', s: 0, p: '2026 年 6 月上线的新职业，代表机械神教的义体步兵（Skitarii）。拥有机械教专属武器与伺服颅骨随从，是职业线里第一次把机械教从 NPC 侧搬到玩家侧。' },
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
    brief: '第八个职业、第四个职业 DLC（2026-12-07）：修女会见习者，信仰资源 + 六选二「信仰之举」。',
    sections: [
      { h: '内容', s: 0, p: '2026-11-12 公布、12-07 上线。见习修女是尚未获准穿动力甲的修女会新人，靠「信仰」（Faith）资源驱动六种「信仰之举」（Acts of Faith），每次可装备其中两种；专属武器与「信仰之举」体系全部围绕支援与前线韧性设计。' },
      { h: '同期', s: 0, p: '同日免费补丁 1.14.0 把热熔枪（Meltagun）加入军械库，由见习修女与老兵共用；另有「Defend the Faithful」限时活动与 +25% 经验周末（12-11 至 12-14）。' },
      { h: '口径', s: 1, p: '本条按上线事实归档：日期 2026-12-07、补丁 1.14.0，此前「2026-12 待上线」的月份占位已作废。' }
    ],
    keyFigures: ['prine'],
    missions: [],
    related: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-11-12 公布 / 2026-12-07 上线）', '免费补丁 1.14.0 说明'],
    note: '上线后细节以补丁说明与职业页为准。',
    updated: '2026-12-15'
  }
);
