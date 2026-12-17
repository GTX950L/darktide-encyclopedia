/* NPC 场景对话：按「触发场景」组织，不逐字抄台词库。人物条目里的 dialogue[] 引用这里的 scene id。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [], origins: [], scenes: [] };
window.DB.scenes = window.DB.scenes || [];

window.DB.scenes.push(
  {
    id: 'hub',
    type: 'scene',
    name: '舰上待机',
    en: 'Hub Vox Chatter',
    badge: '待',
    brief: '哀星号上的公开频道广播与随机闲聊：谁在说、说什么，随剧情推进和版本更新变化。',
    sections: [
      { h: '是什么', s: 0, p: '两类：一是全舰公开频道的通告式广播（多为 Rannick 的训话与 Morrow 的纪律/出勤提醒）；二是两个 NPC 在舰上面对面站着、走近就自动触发的闲聊（拌嘴、训话、工作交接）。不推进任务，但交代人物关系与眼下局势。' },
      { h: '谁在说', s: 0, p: 'Rannick 的广播句句带刺（「我宁愿现实一点」「我已经准备好牺牲你们所有人」）；Morrow 催出勤、警告别做 Krall 的副业、否认卡纳克双胞胎还活着的传言；Morrow 与 Hadron 为武器与 vox 效率拌嘴；Brahms 训 Masozi 违反舰规；Masozi 与 Hadron 为「谁维护风暴猛禽」吵；Prine 与 Melk 聊亚托玛政治和废弃者；Zola 到处催报表。' },
      { h: '会变', s: 0, p: '内容按版本增补：Patch 14 一次加了 40+ 条「Hub Announcements」与 450+ 条新对话；后续每个大更新也会追加（例如「无人之境」给欧格林加了「重装兵」性格）。所以这是一套活的台词池，不是固定脚本。' }
    ],
    who: ['rannick', 'morrow', 'hadron', 'masozi', 'brahms', 'zola', 'prine', 'melk', 'krall', 'hallowette', 'dukane', 'kayex', 'sefoni'],
    sources: ['游戏内舰上广播与闲聊', 'Fatshark 公告（Patch 14：40+ Hub Announcements）', '社区台词整理（Fandom / BreezeWiki）'],
    note: '台词为实时触发，同一段可能在别的舰上节点再次听到；按版本增补，不逐句抄录。',
    updated: '2026-12-15'
  },
  {
    id: 'briefing',
    type: 'scene',
    name: '任务简报',
    en: 'Mission Briefing',
    badge: '报',
    brief: '出发前交代目标：Morrow 讲常规任务，Zola 讲专属任务，Masozi 负责投送播报。',
    sections: [
      { h: '谁在说', s: 0, p: '常规任务由 Morrow 在任务终端/简报里讲目标；关键任务由 Zola 给专属简报（例如 Orthus 攻势开场：Wyrmwood 已确认卡纳克双胞胎的位置，要求「留一个喘气的」带回审问）；Masozi 在运输机上做投送与撤离播报。' },
      { h: '为什么不一样', s: 0, p: '简报按任务单独写，专属任务带剧情对话：Orthus 开场 Zola 未经 Rannick 批准就派队，Rannick 当场要求撤回，这段冲突是任务的一部分。' }
    ],
    who: ['morrow', 'zola', 'masozi', 'rannick'],
    sources: ['游戏内任务开场', '社区台词整理（Orthus Offensive 条目）'],
    updated: '2026-12-15'
  },
  {
    id: 'in-mission',
    type: 'scene',
    name: '任务中插话',
    en: 'In-Mission Vox',
    badge: '战',
    brief: '跑图途中任务控制方的语音插话：提醒、施压、线上争吵，或播报局势。',
    sections: [
      { h: '谁在说', s: 0, p: 'Morrow、Zola、Rannick 常驻；Hadron、Prine、Masozi、Melk（与 Hallowette 搭档）也会客串任务控制。例如黑暗圣餐里 Hadron 操作解码器、Zola 遇伏求援被 Rannick 压回去；Orthus 里 Zola 与 Rannick 在频道里一来一回地争。' },
      { h: '特殊形式', s: 0, p: 'Sefoni 在部分任务里以直接「脑内低语」出现（非 vox），内容多为不祥预兆；这类台词没有固定逐句表。' }
    ],
    who: ['morrow', 'zola', 'rannick', 'hadron', 'prine', 'masozi', 'melk', 'sefoni', 'kayex', 'rodin-karnak', 'rinda-karnak', 'brahms', 'dukane', 'wolfer'],
    sources: ['游戏内任务中语音', '社区台词整理（Orthus Offensive / Dark Communion 条目）'],
    updated: '2026-12-15'
  },
  {
    id: 'trust',
    type: 'scene',
    name: '信任里程碑',
    en: 'Path of Trust',
    badge: '信',
    brief: '信任等级（最高 30）解锁的舰上过场：从入役到正式成为侍僧，每个节点由不同 NPC 评估你。',
    sections: [
      { h: '是什么', s: 0, p: '信任等级即审判庭对废弃者的信任度，节点会触发舰上过场（Patch 13 后为 Hub Station 系列）。这些过场是 NPC 对玩家态度变化的主要载体：从「你不值得记住名字」到「正式侍僧」。' },
      { h: '节点', s: 0, p: '1：Grendyl 预录全息讯息主持入役；Prine 介绍赎罪圣所；Morrow 介绍任务终端。2：Zola 介绍军械库（Brunt 露面）。4：Hadron 第一次评估（因迟到而遗憾不能立即处决）。8：Morrow 讲装备并激将。11：Zola 讲情报网与 Melk 的合约。14：Rannick 查到舰上有人向地面泄密。18：Masozi 在机库劝玩家更努力。21：Hadron 二次评估、评价转好。26：Morrow 承认玩家有进步。30：正式成为侍僧，叛徒被 Rannick 当众处置。' }
    ],
    who: ['grendyl', 'prine', 'morrow', 'zola', 'brunt', 'hadron', 'rannick', 'masozi', 'dukane'],
    sources: ['游戏内 Path of Trust 过场', '社区整理（Fandom Path of Trust 条目）'],
    note: '等级节点来自社区整理，实际触发以游戏内为准。',
    updated: '2026-12-15'
  },
  {
    id: 'event',
    type: 'scene',
    name: '限时活动与特殊模式',
    en: 'Events & Special Modes',
    badge: '活',
    brief: '节庆事件与 Mortis Trials 等模式的专属台词：主持者发声，随版本和活动轮换。',
    sections: [
      { h: '例子', s: 0, p: '「无人之境」期间的赎罪日事件由 Prine 署名发文（「我主国教的大人们对特提恩的苦难发出了赎罪日的号令……」）；死灵试炼由 Sefoni 主持，并在「舰长的秘密」里放进 Brahms 的记忆回声；此外还有以 Prine 名义的 Hestia\'s Decollation Crusade 等。' }
    ],
    who: ['prine', 'sefoni', 'brahms', 'morrow', 'rannick'],
    sources: ['Fatshark 公告（1.10.0 赎罪日 / Battle for Tertium 舰长的秘密）', '游戏内限时事件'],
    updated: '2026-12-15'
  },
  {
    id: 'vox',
    type: 'scene',
    name: '外部广播',
    en: 'Tertium Vox / Wyrmwood',
    badge: '波',
    brief: '不是舰上 NPC 的声音：Wyrmwood 线人的加密汇报与截获通讯，用来铺背景。',
    sections: [
      { h: '是什么', s: 0, p: 'Wyrmwood 传输（I–VII）：无名线人向哀星号汇报特提恩有异端、瘟疫不响应常规治疗、第六团在援助行动中倒戈等。Tertium Vox Intercept：截获的舰内通讯片段（如「别再把金级特工往王座区送了……告诉 Morrow 让他放废弃者进去」）。' },
      { h: '口径', s: 0, p: '这些发送者不是格伦迪尔随从里的任何一个 NPC，因此不计入人物条目的 dialogue；只作为场景类型与背景线索收录。' }
    ],
    who: [],
    sources: ['游戏内加载/任务开场', 'Fatshark 论坛玩家逐字转录（Wyrmwood Transmissions I–VII）'],
    updated: '2026-12-15'
  }
);

/* 人物 → 场景对话要点。由 index.html 在启动时并入 characters[].dialogue，人物源文件不必重复维护。
 * 没列出的人物 = 没有已核实的台词场景，原因见 CHAR_DIALOGUE_NOTES。 */

/* 死灵试炼与灵能室低语（后补） */
window.DB.scenes.push(
  {
    id: 'mortis',
    type: 'scene',
    name: '死灵试炼',
    en: 'Mortis Trials',
    badge: '试',
    brief: '塞弗妮主持的波次试炼：开局、波次间与交还遗物时都有她的旁白；试炼压力还会让她漏出关于哀星号同伴的「记忆回声」。',
    sections: [
      { h: '是什么', s: 0, p: '在塞弗妮编织的幻境「苦难剧场」里顶住十二波敌潮，第三、六、九波会出现目标任务；通关后把死灵遗物带回「遐思」交还给塞弗妮。属于灵能幻境训练，不是真的巢都任务。' },
      { h: '谁在说', s: 0, p: '塞弗妮：开场宣告、波次掉落的「放纵」（赦令）、交还遗物时的旁白；压力过载时还会漏出「记忆回声」——涉及布拉姆斯、佐拉、莫罗、佐林等人的心声碎片。' },
      { h: '本站口径', s: 0, p: '记忆回声的逐句英文公开转录尚未成册，本场景只记说话人指向与结构（见词条「记忆回声」）；塞弗妮在灵能室训练时冒出的低语另见「灵能室低语」场景。' }
    ],
    who: ['sefoni', 'brahms', 'zola', 'morrow', 'zorin'],
    sources: ['Fatshark 开发者日志（Dev Blog: Mortis Trials）', '官方公告（噩梦与幻象 / 泰特乌姆之战 / 职责所系）', 'Fandom（Mortis Trials 页为空壳，仅确认人物列表）'],
    note: '场景收录口径：结构与人物指向已收，逐句回声台词待公开转录。',
    updated: '2026-12-16'
  },
  {
    id: 'psykhanium',
    type: 'scene',
    name: '灵能室低语',
    en: "Sefoni's Whispers",
    badge: '灵',
    brief: '在灵能室训练时，塞弗妮偶尔对受训者冒出的「传言」：关于舰上同伴、特提恩贵族与异形势力的碎片式低语。',
    sections: [
      { h: '是什么', s: 0, p: '玩家在灵能室（塞弗妮的「绞肉机」）训练时，她会偶尔开口——Fandom 归纳为 Sefoni 的 Rumours。内容从对同伴的评价（佐拉、梅尔克、布拉姆斯、布朗特）到贵族阴谋、异形低语与末日预言。' },
      { h: '和死灵试炼的关系', s: 0, p: '同一套「塞弗妮能看穿人心」的设定：死灵试炼是她在压力下泄漏记忆回声，灵能室低语是她在日常训练里随口泄底。' }
    ],
    who: ['sefoni'],
    sources: ['Fandom（Sefoni 条目：Sefoni 的 Rumours 逐句转录）', 'Fatshark 论坛（Sefoni 的 whispers 讨论帖）'],
    note: '英文原句取自 Fandom 的 Sefoni 的 Rumours 整理；中文为本站译。B 站旧译把它归入「塞福尼传言」。',
    updated: '2026-12-16'
  }
);

window.CHAR_DIALOGUE = {
  grendyl: [
    { scene: 'trust', note: '信任 1「Circle of Trust I」：以预录全息讯息主持废弃者集体入役，影像在男、女、欧格林之间切换。' }
  ],
  rannick: [
    { scene: 'hub', note: '公开频道广播几乎全是训话：「Grendyl 对你们期望很高，我比较现实」「我已准备好牺牲你们所有人」。' },
    { scene: 'briefing', note: 'Orthus 攻势开场：发现 Zola 未经批准就派队，要求她立刻撤回（「Wyrmwood 特工 42 号已经暴露」）。' },
    { scene: 'trust', note: '信任 14 带队查密室、发现舰上有人向地面泄密；信任 30 当众处置叛徒（「真相、荣誉、正义、信任——你一样都没挣到」）。' },
    { scene: 'in-mission', note: 'Orthus 攻势里与 Zola 线上对线并解除她的指挥；黑暗圣餐里点评「沃尔弗上面还有主人」。' }
  ],
  zola: [
    { scene: 'briefing', note: '专属任务简报：Orthus 攻势开场宣布 Wyrmwood 已锁定卡纳克双胞胎，要求留活口。' },
    { scene: 'in-mission', note: '常驻任务控制；黑暗圣餐遇伏求援、与 Rannick 顶嘴；Orthus 里坚持打下去直到被解除指挥。' },
    { scene: 'trust', note: '信任 2 介绍军械库；信任 11 讲清情报网络与 Melk 的合约来源。' },
    { scene: 'hub', note: '到处催报表：催 Masozi 的事后报告、催 Hadron 的会、岔开 Morrow 的抱怨。' }
  ],
  brahms: [
    { scene: 'hub', note: '训 Masozi 违反舰规、催 Hallowette 别荒废管事职责，强调哀星号「从不低效」。' },
    { scene: 'event', note: 'Mortis Trials 的「舰长的秘密」里留下记忆回声：她怎么继承哀星号、在隐瞒什么。' }
  ],
  morrow: [
    { scene: 'hub', note: '公开频道通告：催出勤、警告别做 Krall 的副业、要求沃尔弗的目击只报给他、禁止传双胞胎还活着的谣言。' },
    { scene: 'briefing', note: '常规任务简报与任务终端说明由他主讲。' },
    { scene: 'trust', note: '信任 1 介绍任务终端；信任 8 讲装备并激将；信任 26 承认废弃者有进步。' },
    { scene: 'in-mission', note: '常驻任务控制，给目标概述与中途指令。' }
  ],
  hadron: [
    { scene: 'hub', note: '跟 Morrow 争武器是不是圣物、与 Masozi 吵谁维护风暴猛禽、嫌 Zola 开会迟到。' },
    { scene: 'trust', note: '信任 4 第一次评估（为不能立刻处决迟到者而遗憾）；信任 21 第二次评估，评价转好。' },
    { scene: 'in-mission', note: '黑暗圣餐里操作解码器；部分任务客串任务控制。' }
  ],
  melk: [
    { scene: 'hub', note: '与 Prine 聊亚托玛政治，劝她别对废弃者上心。' },
    { scene: 'in-mission', note: '与 Hallowette 搭档担任任务控制，互相拆台（狂欢区相关任务）。' }
  ],
  brunt: [
    { scene: 'trust', note: '信任 2 军械库过场露面、信任 14 随 Rannick 查密室；舰上固定台词很少，公开引语多来自武器描述。' }
  ],
  sefoni: [
    { scene: 'event', note: '灵能室试炼与 Mortis Trials 的主持者，把废弃者称作「玩物」。' },
    { scene: 'hub', note: '偶尔在舰上以低语提起别人（如「你可感受到莫罗的疲惫？」）——原字段标为「塞福尼传言」。' },
    { scene: 'in-mission', note: '部分任务里以脑内低语出现，多是不祥预兆；没有固定逐句台词表。' }
  ],
  masozi: [
    { scene: 'hub', note: '被 Brahms 训舰规、与 Hadron 为维护权吵架、和 Zola 交接任务与训练进度。' },
    { scene: 'briefing', note: '出发前的投送播报与口头禅（「Fire. Drop. Fire. Retrieve. Repeat as needed.」）。' },
    { scene: 'in-mission', note: '负责起飞/撤离的 vox 播报。' },
    { scene: 'trust', note: '信任 18 在机库见玩家，劝「再努力点」；叛徒仍在舰上。' }
  ],
  krall: [
    { scene: 'hub', note: '理发-外科服务与「人格净化」相关对白；Rannick 与 Morrow 的舰上闲聊提到他给废弃者提供人格净化，Rannick 默许留作后门。' }
  ],
  prine: [
    { scene: 'trust', note: '信任 1 介绍赎罪圣所：以圣梅塞利纳之名记录废弃者的赎罪事迹。' },
    { scene: 'hub', note: '与 Melk 谈亚托玛政治；与 Rannick 对答「他们至死方休」。' },
    { scene: 'event', note: '赎罪日（1.10.0）与 Hestia\'s Decollation Crusade 等活动的发文与动员者。' },
    { scene: 'in-mission', note: '部分任务中以 vox 出现，以圣言激励打击小队。' }
  ],
  hallowette: [
    { scene: 'hub', note: '与莫罗互相使绊：货被扣、人被挡、互相威胁上报舰长与审判官；对佐拉则谈「特殊订单」，给小队的额外训练也是她收钱办事。' }
  ],
  dukane: [
    { scene: 'hub', note: '盘问莫罗的哈米吉多顿过往与「大段缺失」的档案；催他交人、催佐拉来报到；嫌战帮打的「算什么仗」。' },
    { scene: 'trust', note: '信任 30 解锁她的 Havoc 终端——Havoc 是「由政委划归星界军管辖」的任务。' }
  ],
  kayex: [
    { scene: 'hub', note: '机库吊索与锚定器的维修纠纷绕到他头上；他嫌海德昂方法论「荒诞致命」，海德昂不满他插手实验。' },
    { scene: 'in-mission', note: '窄巷 6-19 里与海德昂同为任务控制之一。' }
  ],
  'rodin-karnak': [
    { scene: 'in-mission', note: 'Orthus 攻势里与琳达先后迎战的 Boss 台词：毒气、下锅、猎杀；后在「受诅咒的深处」以「腐朽先知」回归泄洪道。' }
  ],
  'rinda-karnak': [
    { scene: 'in-mission', note: 'Orthus 攻势里的挑衅与战败台词；后续下落官方未交代。' }
  ]
};

window.CHAR_DIALOGUE.zorin = window.CHAR_DIALOGUE.zorin || [];
[
  ['sefoni', { scene: 'mortis', note: '死灵试炼的主持者：开场、波次与交还遗物时的旁白；压力过载时漏出记忆回声（关于布拉姆斯、佐拉、莫罗、佐林）。' }],
  ['sefoni', { scene: 'psykhanium', note: '灵能室训练时随口冒出的传言：都有逐句英文原句收录在本站「灵能室低语」场景。' }],
  ['brahms', { scene: 'mortis', note: '记忆回声对象之一：回声中涉及她如何继承哀星号、隐瞒了什么、是否真与格伦迪尔同路。' }],
  ['zola', { scene: 'mortis', note: '记忆回声对象之一：「职责所系」追加的回声里可听到更多她的内容。' }],
  ['morrow', { scene: 'mortis', note: '记忆回声对象之一：「职责所系」追加的回声里可听到更多他的内容。' }],
  ['zorin', { scene: 'mortis', note: '记忆回声对象之一：「职责所系」追加的回声里「说不定能多了解一点佐林」。' }],
  ['brahms', { scene: 'in-mission', note: '任务中插话：与 Kayex 谈「疫病」研究，明确不信 Rannick 会纵容她的好奇心；嘲工程贤者的诗才、抱怨恶臭传不进 vox；并劝小队趁早离开某处。' }],
  ['dukane', { scene: 'in-mission', note: '任务中插话：以「杜坎政委呼叫审判庭打击小队」开场，随后改口称第 53 团欠你们人情、心怀感激；也讥讽「格伦迪尔那支吹上天的战帮，不过如此」。' }],
  ['wolfer', { scene: 'in-mission', note: '任务中插话（敌方通讯）：声称「他们到不了大教堂」「我的士兵会拦住他们」，喊「我不怕你」，并说已准备了「特别的」东西。' }],
  ['morrow', { scene: 'event', note: '限时活动「不退的尸潮」期间的舰上广播：通报第 21 团感染爆发、大批士兵变成呻吟者，警告「拿不准就先开枪」。' }],
  ['rannick', { scene: 'event', note: '限时活动「不退的尸潮」期间的舰上广播：多次提醒被疫病感染的莫比亚第 21 团仍在各打击区游荡，要求一律当作目标净化。' }]
].forEach(([id, item]) => { (window.CHAR_DIALOGUE[id] = window.CHAR_DIALOGUE[id] || []).push(item); });


window.CHAR_DIALOGUE_NOTES = {
  wolfer: '没有舰上场景台词，只在过场与战斗中出现。',
  'karnak-twins': '只有战斗/过场台词（Orthus 攻势里 Rodin 与 Rinda 的挑衅），无舰上场景。',
  kharib: '未见公开台词记录，场景对话待核。',
  borovitch: '公开台词记录极少，场景对话待核。',
  inigo: '公开台词记录极少，场景对话待核。',
  dragor: '在无人之境行动里随队作战；公开转录未见其台词。',
  vortern: '未在舰上出场；只见于开发者日志与事件文本，公开台词未收录。',
  'ragged-king': '在泄洪道任务内以通讯与过场出现；公开转录未见逐句台词。',
  'mara-vinci': '只在过场与小卖部柜台出现，没有场景台词要点。',
  'sister-superior': '只在见习修女序章出场；姓名未公开，逐句台词未见公开转录。'
};


Object.assign(window.CHAR_DIALOGUE_NOTES, {
  'captain-helmag': '只见于亚空间回响语录；已在「亚空间回响」词条摘录其相关语录。',
  'colonel-gortun': '只见于亚空间回响语录；已在「亚空间回响」词条摘录其相关语录。',
  'commissar-magsen': '只见于亚空间回响语录；已在「亚空间回响」词条摘录其相关语录。',
  'sergeant-geeren': '回响的主要讲述者之一；已在「亚空间回响」词条摘录其求救语录。'
});
