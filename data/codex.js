/* 词条：敌人图鉴（category: 'enemy'）+ 术语表（category: 'term'）。只写能确认的识别特征，不写数值。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [] };
window.DB.codex = window.DB.codex || [];

window.DB.codex.push(
  /* ---------------- 敌人 ---------------- */
  {
    id: 'dreg',
    type: 'codex', category: 'enemy',
    name: '渣滓',
    en: 'Dreg',
    aliases: ['Dreg', '教派暴徒'],
    camp: 'chaos', faction: 'admonition',
    badge: '渣',
    brief: '告诫会的教派暴徒：人数多、偏近战，靠人海把小队磨死。',
    sections: [
      { h: '识别', s: 0, p: '衣衫褴褛、装备杂乱的教派信徒，武器以简陋的近战与粗制枪械为主。整体定位偏近战、数量多。' },
      { h: '定位', s: 0, p: '官方在「阴森协议」补丁说明中明确过两派的分化方向：Dreg 会越来越偏近战，Scab 则维持精英卫队的定位。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明（两派定位）'],
    updated: '2026-12-14'
  },
  {
    id: 'scab',
    type: 'codex', category: 'enemy',
    name: '血痂',
    en: 'Scab',
    aliases: ['Scab', '叛军卫队', '莫比亚叛军'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '痂',
    brief: '莫比亚第六团的叛军卫队：装甲更好、远程更凶，像正规军。',
    sections: [
      { h: '识别', s: 0, p: '仍穿着帝国卫队制式装备的叛军，防具与枪械明显优于教派暴徒，远程压制与精英单位比例更高。' },
      { h: '定位', s: 0, p: '官方将其定位为「精英卫队」：与 Dreg 的近战人海形成两种威胁。补丁里对两者射程与硬直的处理也是分开调的。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明（两派定位）'],
    updated: '2026-12-14'
  },
  {
    id: 'poxwalker',
    type: 'codex', category: 'enemy',
    name: '痘疫行者',
    en: 'Poxwalker',
    aliases: ['Poxwalker', '瘟疫行者'],
    camp: 'chaos', faction: 'admonition',
    badge: '痘',
    brief: '被纳垢瘟疫驱动的行尸，单体很弱、成群就难缠。',
    sections: [
      { h: '识别', s: 0, p: '行动迟缓、以数量和抓挠为主的瘟疫造物，通常成批出现，负责拖住队形与消耗资源。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    note: '中文译名未见于官方，用「痘疫行者」与通行译法，待官方中文核对。',
    updated: '2026-12-14'
  },
  {
    id: 'rager',
    type: 'codex', category: 'enemy',
    name: '狂怒者',
    en: 'Rager',
    aliases: ['Rager', 'Dreg Rager', 'Scab Rager'],
    camp: 'chaos',
    badge: '怒',
    brief: '高攻速的近战精英，冲上来就不讲道理。',
    sections: [
      { h: '识别', s: 0, p: '体型明显大于杂兵、攻击欲望极强的近战精英，两派各有版本；补丁说明曾单独调整其护甲类型与连击速度。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'pox-hound',
    type: 'codex', category: 'enemy',
    name: '痘疫猎犬',
    en: 'Pox Hound',
    aliases: ['Pox Hound', '猎犬'],
    camp: 'chaos',
    badge: '犬',
    brief: '扑倒型敌人：被它按住就得靠队友救。',
    sections: [
      { h: '识别', s: 0, p: '高速突进的犬形瘟疫造物，命中后会把玩家压制在地，需要队友介入解除。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'trapper',
    type: 'codex', category: 'enemy',
    name: '捕兽者',
    en: 'Trapper',
    aliases: ['Trapper', '网手'],
    camp: 'chaos',
    badge: '捕',
    brief: '远程束缚型：一张网把人和队伍切开。',
    sections: [
      { h: '识别', s: 0, p: '远程投网束缚玩家的特殊敌人，被网住后无法行动，需队友解救；威胁在于把落单的人从队形里摘出去。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'bulwark',
    type: 'codex', category: 'enemy',
    name: '盾卫',
    en: 'Bulwark',
    aliases: ['Bulwark', '盾牌兵'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '盾',
    brief: '重甲持盾，正面几乎打不动，只能破防或绕后。',
    sections: [
      { h: '识别', s: 0, p: '前排重甲盾兵，正面抗伤能力极强，逼迫队伍换位、绕侧或用控制与破甲手段处理。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'reaper',
    type: 'codex', category: 'enemy',
    name: '收割者',
    en: 'Reaper',
    aliases: ['Reaper', '欧格林重机枪手'],
    camp: 'chaos',
    badge: '收',
    brief: '欧格林体型的重机枪手，压得整条走廊抬不起头。',
    sections: [
      { h: '识别', s: 0, p: '持重机枪的欧格林单位，持续压制火力强；补丁中曾移除其后坐推退效果并调整射程衰减。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'mutant',
    type: 'codex', category: 'enemy',
    name: '变异体',
    en: 'Mutant',
    aliases: ['Mutant', '冲锋怪'],
    camp: 'chaos',
    badge: '变',
    brief: '高速冲锋并抓取投掷的变异体，专治站桩。',
    sections: [
      { h: '识别', s: 0, p: '高速直线冲锋的特殊敌人，抓到人后会拖走或投掷，逼迫队伍离开舒服的射击位。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'daemonhost',
    type: 'codex', category: 'enemy',
    name: '恶魔宿主',
    en: 'Daemonhost',
    aliases: ['Daemonhost', '宿主'],
    camp: 'chaos',
    badge: '魔',
    brief: '被唤醒就极其难缠的 Boss 级特殊敌人，能不打就不打。',
    sections: [
      { h: '识别', s: 1, p: '被束缚的恶魔宿主，触发条件与唤醒机制特殊；一旦激活，威胁等级接近 Boss。属于「可以绕开」的遭遇设计。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'plague-ogryn',
    type: 'codex', category: 'enemy',
    name: '瘟疫欧格林',
    en: 'Plague Ogryn',
    aliases: ['Plague Ogryn', '瘟疫欧格林'],
    camp: 'chaos', faction: 'admonition',
    badge: '欧',
    brief: '被瘟疫腐化的欧格林，Boss 级近战威胁。',
    sections: [
      { h: '识别', s: 1, p: '体型巨大的腐化欧格林，属于任务终局常客的怪物型 Boss，以近战范围伤害为主。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'beast-of-nurgle',
    type: 'codex', category: 'enemy',
    name: '纳垢之兽',
    en: 'Beast of Nurgle',
    aliases: ['Beast of Nurgle', '纳垢兽'],
    camp: 'chaos',
    badge: '兽',
    brief: '纳垢的巨型恶魔，出场就是「快跑」两个字。',
    sections: [
      { h: '识别', s: 1, p: '纳垢麾下的巨型恶魔，Boss 级敌人，行动缓慢但范围与生命值都极高。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    updated: '2026-12-14'
  },
  {
    id: 'prophet-of-decay',
    type: 'codex', category: 'enemy',
    name: '腐朽先知',
    en: 'Prophet of Decay',
    aliases: ['Prophet of Decay', '先知'],
    camp: 'chaos', faction: 'admonition',
    badge: '先',
    brief: '2026 年新 Boss，随「受诅咒的深处」下到泄洪道。',
    sections: [
      { h: '识别', s: 1, p: '2026 年 9 月「受诅咒的深处」加入的 Boss，与 Spillway 关卡配套；官方另有专门的功能介绍。' }
    ],
    updates: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Prophet of Decay 功能介绍'],
    note: '机制细节以官方功能介绍为准，本条目只做识别层收录。',
    updated: '2026-12-14'
  },

  /* ---------------- 术语 ---------------- */
  {
    id: 'rejects',
    type: 'codex', category: 'term',
    name: '废弃者',
    en: 'Rejects',
    aliases: ['Rejects', '弃儿', '流放者', '囚犯兵'],
    badge: '弃',
    brief: '审判庭从囚犯里征召的消耗品，玩家就是其中之一。',
    sections: [
      { h: '含义', s: 0, p: '被审判庭从死刑或苦役里挑出来的囚犯，以服役换取活命。格伦迪尔不指望他们活着回来——这是整部游戏的身份底色。' }
    ],
    updates: ['launch'],
    sources: ['游戏内序章与台词'],
    updated: '2026-12-14'
  },
  {
    id: 'wyrmwood',
    type: 'codex', category: 'term',
    name: '苦艾',
    en: 'Wyrmwood',
    aliases: ['Wyrmwood', '苦艾特工', '怀姆伍德', '线人网'],
    badge: '网',
    brief: '格伦迪尔布在莫比亚域与帝国各地的匿名线人网，成员称「苦艾特工」。',
    sections: [
      { h: '含义', s: 0, p: '审判官的秘密线人体系，成员匿名潜伏，负责刺探异端、传递情报、物色可用之人。告诫会的存在最早就是由 Wyrmwood 线人上报的。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词', 'Lexicanum'],
    updated: '2026-12-14'
  },
  {
    id: 'walking-pox',
    type: 'codex', category: 'term',
    name: '行尸痘疫',
    en: 'Walking Pox',
    aliases: ['Walking Pox', '疫病'],
    badge: '疫',
    brief: '莫比亚第六团回防后爆发的纳垢瘟疫，腐化的起点之一。',
    sections: [
      { h: '含义', s: 0, p: '特提恩下层爆发的纳垢疫病，与第六团叛变、告诫会扩散「赐福」交织在一起，是整条主线的病理背景。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与任务简报', 'Lexicanum'],
    updated: '2026-12-14'
  },
  {
    id: 'havoc',
    type: 'codex', category: 'term',
    name: 'Havoc（终局模式）',
    en: 'Havoc',
    aliases: ['Havoc', '浩劫'],
    badge: '浩',
    brief: '阴森协议加入的终局玩法，逐级加难、给老手准备的天花板。',
    sections: [
      { h: '含义', s: 1, p: '2024 年 12 月随「阴森协议」上线的终局模式，以逐级递增的难度修正为核心。属于玩法层，不进剧情线。' }
    ],
    updates: ['grim-protocols'],
    sources: ['Fatshark 官方公告（2024-12-03）', 'Havoc 开发者问答'],
    updated: '2026-12-14'
  },
  {
    id: 'auspex',
    type: 'codex', category: 'term',
    name: '鸟卜仪',
    en: 'Auspex',
    aliases: ['Auspex', '扫描仪'],
    badge: '卜',
    brief: '帝国标准扫描设备，调查类任务的核心道具。',
    sections: [
      { h: '含义', s: 0, p: '帝国通用的探测与扫描装置，在游戏里承担扫描取证的任务目标，也是海德昂收集瘟疫数据的技术手段。' }
    ],
    updates: ['launch'],
    sources: ['游戏内任务', '40K 通用设定'],
    updated: '2026-12-14'
  },
  {
    id: 'penance',
    type: 'codex', category: 'term',
    name: '苦修',
    en: 'Penance',
    aliases: ['Penance', '赎罪'],
    badge: '苦',
    brief: '以苛刻条件换取奖励的挑战系统，2024 年「救赎之路」被扩写。',
    sections: [
      { h: '含义', s: 0, p: '游戏内的成就式挑战：用限定条件完成任务换外观与奖励。2024 年 4 月的「救赎之路」把这条线扩成叙事与奖励双轨。' }
    ],
    updates: ['path-of-redemption'],
    sources: ['Fatshark 官方公告（2024-04）'],
    updated: '2026-12-14'
  },
  {
    id: 'moebian-domain',
    type: 'codex', category: 'term',
    name: '莫比亚域',
    en: 'Moebian Domain',
    aliases: ['Moebian Domain', '莫比亚星域'],
    badge: '域',
    brief: '亚托玛主星所在的星域，格伦迪尔战帮的作战范围。',
    sections: [
      { h: '含义', s: 0, p: '帝国的一个星域，亚托玛主星与特提恩巢都都在其中。战帮来此之前，已在另外四个星系镇压过异端起事。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词', 'Lexicanum'],
    updated: '2026-12-14'
  },
  {
    id: 'atoma-prime',
    type: 'codex', category: 'term',
    name: '亚托玛主星',
    en: 'Atoma Prime',
    aliases: ['Atoma Prime', '亚托玛', '阿托玛', '阿托玛主星'],
    badge: '主',
    brief: '暗潮的舞台行星：帝国重要的黎曼·鲁斯坦克产地。',
    sections: [
      { h: '含义', s: 0, p: '莫比亚域内的巢都世界，行星上的制造厂生产黎曼·鲁斯坦克——这也解释了审判庭为何不肯直接灭绝令了事。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与简报', 'Lexicanum'],
    updated: '2026-12-14'
  },
  {
    id: 'tertium',
    type: 'codex', category: 'term',
    name: '特提恩',
    en: 'Hive Tertium',
    aliases: ['Hive Tertium', '特提恩巢都', '特提乌姆', '特提乌姆巢都'],
    badge: '巢',
    brief: '亚托玛主星的首都巢都，玩家所有任务都在这座城里。',
    sections: [
      { h: '含义', s: 0, p: '行星首府巢都，从上层王座区到下层泄洪道构成纵向战场。腐化从下层开始，一路向上蔓延到贵族与档案馆。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词', '官方区域说明'],
    updated: '2026-12-14'
  },
  {
    id: 'personality',
    type: 'codex', category: 'term',
    name: '性格（语音档案）',
    en: 'Personality',
    aliases: ['Personality', '语音档案', 'Voice Profile'],
    badge: '性',
    brief: '创建角色时挑的「语音性格」：决定你在任务里怎么说话、怎么骂人。',
    sections: [
      { h: '是什么', s: 0, p: '每个职业自带 3–4 个可选性格（如老兵的尖兵 / 兵油子 / 割喉者，见习修女的圣徒 / 士兵 / 殉道者 / 幸存者），本质是一套配音与台词档案。官方原话：性格是职业的一部分（"the Personalities are part of the Class"）。' },
      { h: '和背景的区别', s: 0, p: '家园世界、童年、成长、决定性时刻四段背景只影响人设、少量台词语气与个别外观；不改变数值。真正实质影响语音、对话与互动的，是职业 + 性格。' },
      { h: '数量', s: 0, p: '老兵、狂信徒、灵能者、仲裁官、巢都渣滓各 3 个；欧格林 4 个（2025-12-02 追加 The Heavy）；护教军、见习修女各 4 个。' }
    ],
    updates: ['launch', 'no-mans-land'],
    sources: ['官方开发者日志（VOICES OF THE 41ST MILLENNIUM）', '官方公告（Hive Scum / Novitiate / Skitarii 职业页）'],
    updated: '2026-12-15'
  },
  {
    id: 'banter',
    type: 'codex', category: 'term',
    name: '队内对话',
    en: 'Banter',
    aliases: ['Banter', '闲聊', '互呛'],
    badge: '聊',
    brief: '任务途中角色之间自动触发的闲聊与互呛，按「谁和谁」的关系写。',
    sections: [
      { h: '是什么', s: 0, p: '跑图时队友之间自己聊起来的台词，官方称有「成千上万条」。角色会按职业与性格互相起绰号：对喜欢的职业和讨厌的职业用不同叫法，这些称呼决定了大部分对话的底色。' },
      { h: '行为触发', s: 0, p: '除了性格组合，行为也会触发台词：有人抢弹药、误伤队友、倒地不救、站位太远，或灵能者过度用灵能时，队友会开口提醒甚至骂人。' },
      { h: '和 NPC 场景对话的区别', s: 0, p: 'Banter 只指玩家角色之间的台词。NPC（舰上人员、任务控制）的台词按触发场景另收在「对话」视图：舰上待机、任务简报、任务中插话、信任里程碑、限时活动、外部广播。' }
    ],
    updates: ['launch'],
    sources: ['官方开发者日志（PLAYER CHARACTERS & VO）', '官方 Hive Scum / Novitiate 开发者日志'],
    updated: '2026-12-15'
  },
  {
    id: 'modifier',
    type: 'codex', category: 'term',
    name: '任务修正',
    en: 'Mission Modifier',
    aliases: ['Modifier', 'Condition', '修正词条'],
    badge: '修',
    brief: '任务板上附加的环境与敌情修正，改变战斗条件，也是语音氛围的一部分。',
    sections: [
      { h: '是什么', s: 0, p: '任务卡上附带的条件修饰，改变这一局的战斗环境或敌情构成。社区常见整理包括：通风净化（Ventilation Purge）、电源中断（Power Supply Interruption）、高强度（Hi-Intensity）、突击队试炼（Shock Troop Gauntlet）、怪物（Monstrous）、纳垢赐福（Nurgle-Blessed）等。' },
      { h: '与 Havoc 的关系', s: 1, p: '2024 年 12 月「阴森协议」加入的终局模式 Havoc 有自己独立的修正池，逐级叠加难度修正——与普通任务板的修正不是同一套。' },
      { h: '和对话的关系', s: 0, p: '玩家社区认为不同修正会带来对应氛围台词，但官方未逐条说明；本站只记「修正是体验变量」，不把「修正必改某句台词」写成事实。' }
    ],
    updates: ['launch', 'grim-protocols'],
    sources: ['游戏内任务板', '玩家社区修正整理（Steam 指南 / 苦修合集）'],
    note: '修正名单与台词关系来自社区整理，官方未逐条公示，待核。',
    updated: '2026-12-15'
  },
  {
    id: 'trust',
    type: 'codex', category: 'term',
    name: '信任等级',
    en: 'Path of Trust',
    aliases: ['Path of Trust', '信任', '等级'],
    badge: '信',
    brief: '1 到 30 级的角色成长线：等级就是审判庭对你的信任，节点解锁过场、功能与难度。',
    sections: [
      { h: '是什么', s: 0, p: '信任等级（最高 30）既是账号等级也是剧情进度：升到节点会触发舰上过场，由不同 NPC 出面（1 级格伦迪尔全息入役、4 级海德昂评估、14 级兰尼克查内鬼、30 级正式成为侍僧等），并解锁军械库、灵能室、梅尔克合约、Havoc 终端等功能。' },
      { h: '和难度', s: 0, p: '不同难度档随信任等级解锁，具体档位见「难度等级」词条。' }
    ],
    updates: ['launch'],
    sources: ['游戏内 Path of Trust', 'Fandom（Path of Trust 条目）'],
    note: '具体节点以游戏内为准；社区整理的等级表偶有出入。',
    updated: '2026-12-15'
  },
  {
    id: 'difficulty',
    type: 'codex', category: 'term',
    name: '难度等级',
    en: 'Difficulty Tiers',
    aliases: ['Uprising', 'Malice', 'Heresy', 'Damnation', 'Auric'],
    badge: '难',
    brief: '任务板上的四档常规难度（另加金级变体），随信任等级逐步解锁。',
    sections: [
      { h: '档位', s: 0, p: '常规四档：Uprising（起义）、Malice（恶意）、Heresy（异端）、Damnation（天罚），后者另有金级（Auric）变体。中文名为通行译法，游戏内中文以官方为准。' },
      { h: '解锁', s: 0, p: '随信任等级逐步开放：Uprising 在 1 级、Malice 约 6–7 级、Heresy 约 15–16 级、Damnation 约 24 级。' }
    ],
    updates: ['launch'],
    sources: ['游戏内任务板', 'Fandom（Path of Trust 条目）'],
    note: '中文难度名未见于官方中文资料，标为通行译法待核；解锁等级以游戏内为准。',
    updated: '2026-12-15'
  },
  {
    id: 'blessing',
    type: 'codex', category: 'term',
    name: '祝福与专长',
    en: 'Blessings & Perks',
    aliases: ['Blessings', 'Perks', '军械改造'],
    badge: '祝',
    brief: '武器与圣物上的两条改造线：祝福是特殊词条，专长是数值词条；在圣所由海德昂处理。',
    sections: [
      { h: '是什么', s: 0, p: '每把武器可带祝福（Blessings，带独特效果，如击杀爆炸、换弹加速）与专长（Perks，基础数值词条，如伤害、暴击）；圣物（Curios）另有自己的词条。2024-09「解锁与装填」对这套系统做过大改。' },
      { h: '在哪做', s: 0, p: '在哀星号圣所（Shrine of the Omnissiah）由海德昂处操作；具体规则随补丁调整，此处不抄数值。' }
    ],
    updates: ['launch', 'unlocked-and-loaded'],
    sources: ['游戏内圣所', 'Fatshark 公告（Unlocked and Loaded）'],
    updated: '2026-12-15'
  },
  {
    id: 'mortis-trials',
    type: 'codex', category: 'term',
    name: '死灵试炼',
    en: 'Mortis Trials',
    aliases: ['Mortis Trials', '试炼', '波次生存'],
    badge: '试',
    brief: '塞弗妮主持的波次生存模式：没有路线与目标，守住阵地撑过一波波敌人。',
    sections: [
      { h: '是什么', s: 0, p: '2025-03-25「噩梦与幻象」加入的生存模式：队伍在塞弗妮编织的幻境里顶住递增的敌潮，奖励与增益以「放纵」（indulgence）命名。' },
      { h: '入口', s: 0, p: '信任 13 解锁，在灵能室（Psykhanium）进入；「舰长的秘密」也在这套模式里放进了布拉姆斯的记忆回声。' }
    ],
    updates: ['nightmares-and-visions'],
    sources: ['Fatshark 官方公告（Nightmares & Visions / Mortis Trials 介绍）', '游戏内模式'],
    updated: '2026-12-15'
  },
  {
    id: 'expeditions',
    type: 'codex', category: 'term',
    name: '远征',
    en: 'Expeditions',
    aliases: ['Expeditions', 'Expedition', 'Deadside Run'],
    badge: '征',
    brief: '2026-03「巢都之外」加入的远行玩法：比常规任务更长、更远，带着自己的节奏与奖励。',
    sections: [
      { h: '是什么', s: 0, p: '比常规任务板更长的远行行动（如 Deadside Run），把战线拉出特提恩、扩展到亚托玛主星其他区域；官方定位是「延伸的远征行动」，有自己的节奏与奖励。' },
      { h: '和任务板的区别', s: 0, p: 'Expeditions 是玩法模式，不按 strike / raid 那七类归档，所以版本的 missions 字段留空，单独成条。' }
    ],
    updates: ['beyond-the-hive'],
    sources: ['Fatshark 官方公告（2026-03-17，Beyond the Hive / 1.11.0）', '社区模式整理'],
    updated: '2026-12-15'
  }
);
