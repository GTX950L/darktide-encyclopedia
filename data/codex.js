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
      { h: '定位', s: 0, p: '官方在「阴森协议」补丁说明中明确过两派的分化方向：Dreg 会越来越偏近战，Scab 则维持精英卫队的定位。' },
      { h: '变体', s: 0, p: '常见变体：近战蛮兵（Bruiser）、射击手（Shooter）、潜行者（Stalker）、自爆者、毒气喷火兵/毒气投弹兵，以及带队的 Dreg 连长；各自条目见本页。' }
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
      { h: '定位', s: 0, p: '官方将其定位为「精英卫队」：与 Dreg 的近战人海形成两种威胁。补丁里对两者射程与硬直的处理也是分开调的。' },
      { h: '变体', s: 0, p: '常见变体：射击手（Shooter）、潜行者（Stalker）、狙击手、等离子枪手、霰弹手、枪手、重锤兵（Mauler）、重甲兵（Crusher）、带队的 Scab 连长；各自条目见本页。' }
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
    aliases: ['Prophet of Decay', '先知', '罗丁·卡纳克'],
    camp: 'chaos', faction: 'admonition',
    badge: '先',
    brief: '泄洪道终点 Boss；官方开发者日志明确：腐朽先知不是别人，正是复活的罗丁·卡纳克。',
    sections: [
      { h: '识别', s: 0, p: '随「受诅咒的深处」登场的 Boss，与泄洪道关卡配套；纳垢的灵能者，战斗分三阶段，会化作蝇群瞬移，被官方形容为「更像其他游戏里的 raid boss」。' },
      { h: '身份', s: 1, p: '官方开发者日志原话：腐朽先知 Boss 不是别人，正是罗丁·卡纳克——「黑暗圣餐」里只被半途打断的仪式让他占据了一具臃肿腐烂的新躯体，并获得灵能。人物条目见「罗丁·卡纳克」。' }
    ],
    updates: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Fatshark 开发者日志（Feature Highlight: Prophet of Decay Boss）'],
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
      { h: '含义', s: 1, p: '随「阴森协议」登场的终局模式，以逐级递增的难度修正为核心。属于玩法层，不进剧情线。' }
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
    brief: '以苛刻条件换取奖励的挑战系统，「救赎之路」版本将其扩写。',
    sections: [
      { h: '含义', s: 0, p: '游戏内的成就式挑战：用限定条件完成任务换外观与奖励。「救赎之路」把这条线扩成叙事与奖励双轨。' }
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
      { h: '数量', s: 0, p: '老兵、狂信徒、灵能者、仲裁官、巢都渣滓各 3 个；欧格林 4 个（后来追加 The Heavy）；护教军、见习修女各 4 个。' }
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
      { h: '与 Havoc 的关系', s: 1, p: '「阴森协议」加入的终局模式 Havoc 有自己独立的修正池，逐级叠加难度修正——与普通任务板的修正不是同一套。' },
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
      { h: '是什么', s: 0, p: '每把武器可带祝福（Blessings，带独特效果，如击杀爆炸、换弹加速）与专长（Perks，基础数值词条，如伤害、暴击）；圣物（Curios）另有自己的词条。「解锁与装填」对这套系统做过大改。' },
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
      { h: '是什么', s: 0, p: '随「噩梦与幻象」加入的生存模式：队伍在塞弗妮编织的幻境里顶住递增的敌潮，奖励与增益以「放纵」（indulgence）命名。' },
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
    brief: '随「巢都之外」加入的远行玩法：比常规任务更长、更远，带着自己的节奏与奖励。',
    sections: [
      { h: '是什么', s: 0, p: '比常规任务板更长的远行行动（如 Deadside Run），把战线拉出特提恩、扩展到亚托玛主星其他区域；官方定位是「延伸的远征行动」，有自己的节奏与奖励。' },
      { h: '场景与玩法', s: 0, p: '战场离开特提恩，进入巢都外的荒野 Deadside（官方介绍：无情荒野、无尽辐射沙漠）；在网格地图上从起始节点推进，靠收集 Tech-Remnants 开启新节点；后来引入地图轮换——旧节点清空、换上新节点与新修正，Tech-Remnants 与轮换绑定。' },
      { h: '和任务板的区别', s: 0, p: 'Expeditions 是玩法模式，不按 strike / raid 那七类归档，所以版本的 missions 字段留空，单独成条。' }
    ],
    updates: ['beyond-the-hive'],
    sources: ['Fatshark 官方公告（2026-03-17，Beyond the Hive / 1.11.0）', '社区模式整理'],
    updated: '2026-12-15'
  },
  {
    id: 'warp',
    type: 'codex', category: 'term',
    name: '亚空间',
    en: 'Warp',
    aliases: ['Warp', 'Immaterium', '非物质界'],
    badge: '亚',
    brief: '混沌诸神所在的非物质界；灵能者的力量与风险都来自它。',
    sections: [
      { h: '是什么', s: 0, p: '与实体宇宙平行的灵魂/精神领域，又称非物质界。灵能者从亚空间汲取力量，也随时可能被它反噬；飞船靠盖勒场在亚空间航行，风暴能把船吞掉几个世纪。' },
      { h: '在暗潮里', s: 0, p: '特提恩的瘟疫、「低语」、莫罗年龄之谜的传闻都绕不开亚空间；灵能试炼与死灵试炼都在灵能者编织的幻境里进行。' }
    ],
    updates: ['launch'],
    sources: ['游戏内设定与台词', '40K 通用设定'],
    updated: '2026-12-15'
  },
  {
    id: 'nurgle',
    type: 'codex', category: 'term',
    name: '纳垢',
    en: 'Nurgle',
    aliases: ['Nurgle', '瘟疫之主', '腐朽之主', '赐福'],
    badge: '瘟',
    brief: '混沌四神之一：瘟疫、腐朽与扭曲的「爱」；特提恩这场瘟疫的源头。',
    sections: [
      { h: '是什么', s: 0, p: '混沌邪神之一，被称为瘟疫之主、腐朽之主：以疾病与腐朽表达他扭曲的「爱」，信徒把瘟疫称作他的「赐福」。' },
      { h: '在暗潮里', s: 0, p: '告诫会（Admonition）把行尸痘等纳垢「赐福」注入特提恩的水循环，行尸痘、腐烂的瘟疫产物与终局 Boss 都源自于此。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与设定', 'Fatshark 官方公告'],
    updated: '2026-12-15'
  },
  {
    id: 'cicatrix',
    type: 'codex', category: 'term',
    name: '大裂隙与不屈纪元',
    en: 'Cicatrix Maledictum / Indomitus Era',
    aliases: ['Cicatrix Maledictum', 'Great Rift', '大裂隙', '不屈纪元', '黑暗帝国', '卡迪亚陨落'],
    badge: '裂',
    brief: '卡迪亚陨落 → 大裂隙撕开银河 → 不屈纪元（黑暗帝国）开始；卡迪亚出身的玩家就活在这条伤口上。',
    sections: [
      { h: '是什么', s: 0, p: '卡迪亚毁灭之后，亚空间大裂隙「灾厄之痕」撕裂银河，帝国进入被称为「不屈纪元」的时代，常被叫作黑暗帝国。' },
      { h: '在暗潮里', s: 0, p: '创建角色的家园世界可选卡迪亚：选它才解锁紫色瞳色（PC Gamer 报道），用老兵游玩时对话会提及卡迪亚的陨落。' }
    ],
    updates: ['launch'],
    sources: ['PC Gamer（Darktide 设定报道）', '40K 通用设定'],
    updated: '2026-12-15'
  },
  {
    id: 'inquisition-orders',
    type: 'codex', category: 'term',
    name: '审判庭三大修会',
    en: 'Inquisition Orders',
    aliases: ['Ordo Hereticus', 'Ordo Malleus', 'Ordo Xenos', '异端审判庭', '恶魔审判庭', '异形审判庭'],
    badge: '审',
    brief: '异端、恶魔、异形三个修会；暗潮里出场的是异端审判庭。',
    sections: [
      { h: '是什么', s: 0, p: '审判庭按猎杀对象分三大修会：异端审判庭（Ordo Hereticus，猎巫与内患）、恶魔审判庭（Ordo Malleus，对抗混沌恶魔）、异形审判庭（Ordo Xenos，对抗异形）。' },
      { h: '在暗潮里', s: 0, p: '格伦迪尔属异端审判庭；队伍里的职阶如拷问官（Interrogator）、刑讯者（Explicator）都是审判庭的中层。其余两修会只在设定层面存在，剧情未正面涉及。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与设定', '40K 通用设定'],
    updated: '2026-12-15'
  },
  {
    id: 'ecclesiarchy',
    type: 'codex', category: 'term',
    name: '国教与修女会',
    en: 'Ecclesiarchy & Adepta Sororitas',
    aliases: ['Ecclesiarchy', 'Adepta Sororitas', '国教', '修女会', '帝国国教'],
    badge: '教',
    brief: '帝国的国教；修女会是它的武装修会，「见习修女」职业即出自此。',
    sections: [
      { h: '是什么', s: 0, p: '帝国国教掌管对帝皇的崇拜；修女会（Adepta Sororitas）是其全女性武装修会——穿动力甲的才是正式修女，尚未获准穿甲的新人便是见习修女（Novitiate）。' },
      { h: '在暗潮里', s: 0, p: '普莱恩是赎罪圣所的圣梅塞利纳修女；见习修女职业登舰时，带来专属「信仰之举」与信仰资源。' }
    ],
    updates: ['launch', 'sister-novitiate'],
    sources: ['Fatshark 官方公告（Sisters Novitiate）', '游戏内设定'],
    updated: '2026-12-15'
  },
  {
    id: 'astra-militarum',
    type: 'codex', category: 'term',
    name: '星界军与政委',
    en: 'Astra Militarum',
    aliases: ['Astra Militarum', 'Imperial Guard', '星界军', '帝国卫队', '政委', 'Commissar'],
    badge: '军',
    brief: '帝国的常规军：莫比亚第六团叛变、第 53 团仍在效忠，政委杜坎就在舰上。',
    sections: [
      { h: '是什么', s: 0, p: '星界军（旧称帝国卫队）是帝国规模最大的常规军；政委（Commissar）负责督战、纪律与士气。' },
      { h: '在暗潮里', s: 0, p: '莫比亚第六团回防特提恩后叛变；第 53 团（钢头团）仍在效忠，政委杜坎带 Havoc 模式进驻哀星号；莫罗是哈米吉多顿出身的军士长。' }
    ],
    updates: ['launch', 'grim-protocols'],
    sources: ['游戏内台词与设定', 'Fatshark 官方公告'],
    updated: '2026-12-15'
  },
  {
    id: 'astartes',
    type: 'codex', category: 'term',
    name: '阿斯塔特与灰骑士',
    en: 'Adeptus Astartes',
    aliases: ['Space Marines', 'Adeptus Astartes', '星际战士', '灰骑士', 'Grey Knights'],
    badge: '战',
    brief: '基因改造的超人战士；暗潮里没有他们的正戏，只在玩家闲聊里被提起。',
    sections: [
      { h: '是什么', s: 0, p: '阿斯塔特（星际战士）是基因改造的超人战士，帝国最精锐的打击力量；灰骑士是对抗恶魔的审判庭秘密修会。' },
      { h: '在暗潮里', s: 0, p: '玩家闲聊会拿他们打趣：该让星际战士来干这活、帝皇的天使们有更重要的活、要不找灰骑士——言下之意是这摊烂仗轮不到他们。' }
    ],
    updates: ['launch'],
    sources: ['游戏内玩家对话（社区手打整理）', '40K 通用设定'],
    note: '玩家口语转写，措辞以游戏内为准。',
    updated: '2026-12-15'
  },
  {
    id: 'omnissiah',
    type: 'codex', category: 'term',
    name: '万机之神与机魂',
    en: 'Omnissiah / Machine Spirit',
    aliases: ['Omnissiah', 'Machine Spirit', '机魂', '万机之神', '欧姆尼赛亚'],
    badge: '械',
    brief: '机械教的信仰核心：帝皇即万机之神，每一台机器里都有机魂。',
    sections: [
      { h: '是什么', s: 0, p: '机械教相信帝皇是万机之神（Omnissiah）的化身；每一台机器里都寄宿着机魂，需要祷文与仪式去安抚。' },
      { h: '在暗潮里', s: 0, p: '海德昂把装备称作神圣遗物、斥责「渎神」的抱怨；凯克斯用仪式安抚机魂；祝福与专长也在圣所由海德昂处理。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与设定', '40K 通用设定'],
    updated: '2026-12-15'
  },
  {
    id: 'lex-imperialis',
    type: 'codex', category: 'term',
    name: '帝国法',
    en: 'Lex Imperialis',
    aliases: ['Lex Imperialis', '帝国法', 'Lex'],
    badge: '律',
    brief: '帝国的根本法典；法务部仲裁官就是拿它砸人的执法者。',
    sections: [
      { h: '是什么', s: 0, p: '帝国法（Lex Imperialis）是帝国的根本法典，法务部（Adeptus Arbites）负责执行它——目的不是保护弱小，而是让帝国机器不停转。' },
      { h: '在暗潮里', s: 0, p: '仲裁官职业登舰时，随队的是沃滕元帅与驻舰代表佐林；官方法务部传记点明法务部与审判庭之间存在管辖权摩擦。' }
    ],
    updates: ['battle-for-tertium'],
    sources: ['Fatshark 开发者日志（Behind the Arbitrators）', '游戏内设定'],
    updated: '2026-12-15'
  },
  {
    id: 'blighted-stimm',
    type: 'codex', category: 'term',
    name: '污染兴奋剂',
    en: 'Blighted Stimm',
    aliases: ['Blighted Stimm', 'Stimm', '兴奋剂'],
    badge: '剂',
    brief: '被纳垢腐化的兴奋剂：狂欢区的战争经济，也是「窄巷 6-19」与「黑暗圣餐」的任务核心。',
    sections: [
      { h: '是什么', s: 0, p: '官方公告把「黑暗圣餐」的背景写作 Blighted Stimm operation；狂欢区（The Carnival）的兴奋剂产业被异端接手后，被纳垢腐化。' },
      { h: '在暗潮里', s: 0, p: '窄巷 6-19：搜寻并摧毁生产设施；黑暗圣餐：调查并打断仪式。' }
    ],
    updates: ['traitor-curse', 'grim-protocols'],
    sources: ['Fatshark 官方公告（The Traitor Curse / Grim Protocols）', 'Fandom（Warren 6-19 条目）'],
    updated: '2026-12-15'
  },
  {
    id: 'rejects-rumours',
    type: 'codex', category: 'term',
    name: '废弃者流言',
    en: "Rejects' Rumours",
    aliases: ['Rumours', '流言', '莫罗传闻'],
    badge: '谣',
    brief: '玩家角色在任务途中议论莫罗的传闻合集——整座站里背景信息最密集的一块口头材料。',
    sections: [
      { h: '是什么', s: 0, p: '玩家角色之间的随机闲聊，主题几乎都是莫罗：他打过第二次哈米吉多顿、在哈迪斯巢都战斗过；参加过萨纳特罗斯肃清（基因窃取者几乎吞掉三个团加一支星际战士连队，他活着走了出来）；在考斯/马库拉格击杀「老独眼」、救过卡尔加领主；在巴达布打过黑心休伦；在莫里格被太空死灵塞了「脑虫」。' },
      { h: '口径', s: 0, p: '这些是废弃者之间越传越离谱的都市传说，官方从未判定真假；对话本身还借「亚空间时间错位」解释他为何比传闻中的年龄年轻。' },
      { h: '别的说法', s: 0, p: '此外 53 团钢头团的赫凯特军士（Sergeant Hekite）声称自己与莫罗在诺克斯 A 并肩作过战，莫罗一口否掉，说她「肯定是认错人了」。' }
    ],
    updates: ['launch'],
    sources: ['B 站《人物志：军士长莫罗》（流言与传说段落）', 'Fandom（Sergeant Major Morrow 条目英文原段）'],
    note: '玩家对话题材，不是 NPC 台词，所以不放进 lines.js。',
    updated: '2026-12-15'
  },
  {
    id: 'chaos-spawn',
    type: 'codex', category: 'enemy',
    name: '混沌孽生',
    en: 'Chaos Spawn',
    aliases: ['Chaos Spawn', '孽生'],
    camp: 'chaos', faction: 'admonition',
    badge: '孽',
    brief: '第四种巨兽（Monstrosity），随「废弃者联合」加入：狂暴、动作快、会抓取，抓取不被打断还会回血。',
    sections: [
      { h: '识别', s: 0, p: '狂暴型巨兽，没有瘟疫欧格林或纳垢巨兽那么肉，但攻击快、行为发疯，带抓取；抓取若不被打断会给自己回血。' },
      { h: '来历', s: 0, p: '官方公告说它源自续作《末世鼠疫2》的熟悉面孔，但重做了跃击、连招与适配欧格林的抓取动画。' }
    ],
    updates: ['rejects-unite'],
    sources: ['Steam 官方公告（Content Drop - Rejects Unite / Patch #10）'],
    updated: '2026-12-15'
  },
  {
    id: 'emperor',
    type: 'codex', category: 'term',
    name: '帝皇',
    en: 'The Emperor',
    aliases: ['The Emperor', 'God-Emperor', '神皇', '人类帝皇', '帝皇'],
    badge: '帝',
    brief: '人类帝国的至高统治者与神；黄金王座上坐了一万年，暗潮里每个人的口头禅都绕着他。',
    sections: [
      { h: '是什么', s: 0, p: '人类帝国的缔造者与最高统治者，被国教当作神崇拜；身受重伤后坐在黄金王座上，维系帝国对亚空间的存续。' },
      { h: '在暗潮里', s: 0, p: '「帝皇护佑」「帝皇之光」「帝皇的审判」贯穿全站台词；审判庭自称替帝皇行事；兰尼克的名言是「帝皇也许无暇垂目，但格伦迪尔在看着」；普莱恩的圣龛与圣髑也归于对帝皇及其圣人的崇拜。' }
    ],
    updates: ['launch'],
    sources: ['游戏内台词与设定', '40K 通用设定'],
    updated: '2026-12-15'
  },
  {
    id: 'tyranids',
    type: 'codex', category: 'term',
    name: '泰伦虫族与基因窃取者',
    en: 'Tyranids & Genestealers',
    aliases: ['Tyranids', 'Genestealers', '基因窃取者', '泰伦', '虫族'],
    badge: '虫',
    brief: '来自银河外的虫群与它的渗透型教派；只出现在废弃者流言里，却是莫罗传闻的常客。',
    sections: [
      { h: '是什么', s: 0, p: '泰伦虫族是来自银河外的群体意识虫群，以吞噬生物质扩张；基因窃取者是它们渗透人类社会的先锋，会催生崇拜「四臂帝皇」的混血教派。' },
      { h: '在暗潮里', s: 0, p: '流言里的莫罗：萨纳特罗斯肃清中，基因窃取者几乎吃光三个莫迪安团加一支星际战士连队，他活着走了出来；考斯/马库拉格一战，有人用等离子一枪打穿「老独眼」的头骨。这些都只是废弃者之间的传闻，官方未判定真假。' }
    ],
    updates: ['launch'],
    sources: ['B 站《人物志：军士长莫罗》（流言段落）', '40K 通用设定'],
    note: '传闻内容详见「废弃者流言」词条。',
    updated: '2026-12-15'
  },
  {
    id: 'ogryn',
    type: 'codex', category: 'term',
    name: '欧格林与亚人',
    en: 'Ogryn & Abhumans',
    aliases: ['Ogryn', 'Abhuman', '亚人', '欧格林'],
    badge: '格',
    brief: '帝国认可的亚人种：块头大、心性单纯、极度忠诚——也是游戏里四个可选职业之一。',
    sections: [
      { h: '是什么', s: 0, p: '亚人（Abhuman）是基因偏离标准人类、却仍被帝国承认的种群；欧格林（Ogryn）是其中最显眼的一支：身形巨大、心智朴素、对帝皇极度忠诚。' },
      { h: '在暗潮里', s: 0, p: '欧格林是可玩职业，四个可选性格（含后来追加的 The Heavy）；语音里常见「帝皇保佑狠人」式的朴素信仰，以及对「大老板」的依赖。' }
    ],
    updates: ['launch', 'no-mans-land'],
    sources: ['Fatshark 官方公告（No Man\'s Land / 新性格 The Heavy）', '游戏内台词'],
    updated: '2026-12-15'
  },
  {
    id: 'moebian-21st',
    type: 'codex', category: 'term',
    name: '莫比亚第 21 团',
    en: 'Moebian 21st',
    aliases: ['Moebian 21st', 'Infected Moebian 21sts', '第21团'],
    badge: '廿',
    brief: '被感染的莫比亚第 21 团：Havoc 修正里顶替行尸痘出场的「感染者」。',
    sections: [
      { h: '是什么', s: 0, p: '莫比亚第 21 团；另有一套以它命名的外观包（Vanguard Bundle）。' },
      { h: '在暗潮里', s: 0, p: '「阴森协议」Havoc 的修正「被感染的莫比亚第 21 团」（Infected Moebian 21sts）会让它们替换行尸痘与新感染者出场——同是莫比亚人，同是「赐福」的产物。' }
    ],
    updates: ['grim-protocols'],
    sources: ['1.6.0 补丁说明（Grim Protocols 的 Havoc 修正）', 'Fandom Version History（Vanguard Bundle）'],
    note: '外观包上架时间未精确到日。',
    updated: '2026-12-15'
  },
  {
    id: 'moebian-steel',
    type: 'codex', category: 'term',
    name: '莫比亚钢',
    en: 'Moebian Steel',
    aliases: ['Moebian Steel', '莫比亚钢材'],
    badge: '钢',
    brief: '莫比亚域出产的特种钢，是哀星号上从海德昂到兰尼克都在催的军需物资。',
    sections: [
      { h: '是什么', s: 0, p: '莫比亚域出产的特种钢材，支撑着特提恩的战事与帝国军工。' },
      { h: '在暗潮里', s: 0, p: '舰上对话反复催「莫比亚钢的产量实在必须加快」（海德昂）、「运输是否按期」（兰尼克）——一头是战线消耗，一头是工造产能，后勤线紧张可见一斑。' }
    ],
    updates: ['launch'],
    sources: ['游戏内舰上对话（Fandom Sergeant Major Morrow 条目）'],
    updated: '2026-12-15'
  },
  {
    id: 'sky-reavers',
    type: 'codex', category: 'term',
    name: '掠天者',
    en: 'Sky Reavers',
    aliases: ['Sky Reavers'],
    badge: '掠',
    brief: '只在舰上对话里被提过的空中掠袭者：马佐齐空投时「被咬了尾巴」。',
    sections: [
      { h: '线索', s: 0, p: '马佐齐对佐拉说，上次空投「被一群不速之客盯上了」；佐拉答：「我们的老朋友掠天者？我会禀报兰尼克。」' },
      { h: '口径', s: 0, p: '官方只有这一处对话，没有展开他们是土匪还是异端；仅作线索收录，待后续剧情。' }
    ],
    updates: ['launch'],
    sources: ['游戏内舰上对话（Fandom Explicator Zola 条目）'],
    note: '资料极少，别当成正式势力。',
    updated: '2026-12-15'
  },
  {
    id: 'saint-messelina',
    type: 'codex', category: 'term',
    name: '圣梅塞利纳',
    en: 'Saint Messelina Gloriana',
    aliases: ['Saint Messelina', 'Messelina Gloriana', '圣梅塞利纳·荣光女王', '梅塞利纳', '断头日'],
    badge: '圣',
    brief: '特提恩崇敬的国教圣人；普莱恩的修会、赎罪日与「守护信徒」活动都绕着她转。',
    sections: [
      { h: '是谁', s: 0, p: '国教圣人，称号「荣光女王」。官方活动公告提到断头日（Severance Day）：圣梅塞利纳曾斩下一颗布朗克斯卫星上腐化统治者的头颅，信徒在这一天以斩首敌人为纪念。狂欢区分区还有一座以她命名的教堂（Cathedrum of Messelina Vengeant）。' },
      { h: '在暗潮里', s: 0, p: '普莱恩是赎罪圣所的圣梅塞利纳修女；「赎罪日」要玩家在她的赐福祭坛前祈祷、搜集圣髑；「守护信徒」里她的神龛遍布街巷，而异端正盯上这些圣地。' }
    ],
    updates: ['launch', 'decollation-crusade', 'day-of-atonement', 'defend-the-faithful'],
    sources: ['官方公告（Hestia\'s Decollation Crusade / The Day of Atonement / Defend the Faithful）', '游戏内台词与设定'],
    updated: '2026-12-15'
  },
  {
    id: 'water-cartel',
    type: 'codex', category: 'term',
    name: '水帮',
    en: 'Water Cartel',
    aliases: ['Water Cartel', '水卡特尔'],
    badge: '水',
    brief: '特提恩的犯罪辛迪加之一，起家于管理巢都的水循环与净化设施；现任首领是褴褛王。',
    sections: [
      { h: '是什么', s: 0, p: '社区译自官方设定文：水帮原本负责管理特提恩的水循环与净化设施（这些设施大多在激流区 HL-18-66），后来沦为横征暴敛的犯罪辛迪加，在内斗中四分五裂。' },
      { h: '在暗潮里', s: 0, p: '告诫会早年假扮下巢帮派，向当时号称「破烂王」的水帮头目提供军援，助其扫平对手后翻脸政变、接管水帮，把纳垢「赐福」注进供水系统；「受诅咒的深处」里，水帮残部在褴褛王带领下成了审判庭有条件的盟友。巢都渣滓职业也可出身水帮。' }
    ],
    updates: ['traitor-curse', 'no-mans-land', 'depths-of-the-damned'],
    sources: ['B 站（fandom 翻译：特提恩巢都设定·激流区）', '官方公告（Depths of the Damned / Spillway 关卡设计）'],
    note: '「破烂王」为旧设译名，「褴褛王」为现行社区译名；两处设定存在矛盾，见褴褛王条目。',
    updated: '2026-12-15'
  },
  {
    id: 'campaigns',
    type: 'codex', category: 'term',
    name: '战役与特别行动',
    en: 'Campaigns & Special Assignments',
    aliases: ['Special Assignments', 'Campaign', '战役', '特别行动'],
    badge: '役',
    brief: '把几张任务按章节串成剧情线的玩法；后来改名为「特别行动」，战役常驻可玩。',
    sections: [
      { h: '是什么', s: 0, p: '原本叫「战役播放列表」（Campaign Playlist），后改名「特别行动」（Special Assignments），收录两条剧情线：「泰特乌姆之战」（Battle for Tertium）与「通往无人之境之路」（The Road to No Man\'s Land，三章：钢铁疾驰 → Excise Vault Spireside-13 → 无人之境行动）。' },
      { h: '在暗潮里', s: 0, p: '按章节推进、依次解锁，剧情是新内容的主要载体；战役为常驻内容，不随赛季下线。' }
    ],
    updates: ['launch', 'no-mans-land'],
    sources: ['1.10.0 补丁说明（Free Update: No Man\'s Land - Out Now!）'],
    updated: '2026-12-15'
  },
  {
    id: 'poxburster',
    type: 'codex', category: 'enemy',
    name: '自爆者',
    en: 'Poxburster',
    aliases: ['Poxburster', '自爆兵'],
    camp: 'chaos', faction: 'admonition',
    badge: '爆',
    brief: '纳垢系自爆兵：锁定玩家冲上来引爆，靠近前会发出喘息与铃声预警。',
    sections: [
      { h: '识别', s: 0, p: '臃肿腐烂的纳垢躯体，会锁定玩家突进后引爆，造成大范围伤害；听到喘息或铃声、看到它冲来时要立刻拉开距离，或把它推开。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人', 'Fatshark 公告（Pox Burster 修正记录）'],
    updated: '2026-12-15'
  },
  {
    id: 'tox-flamer',
    type: 'codex', category: 'enemy',
    name: '毒气喷火兵',
    en: 'Tox Flamer',
    aliases: ['Tox Flamer', '毒火兵'],
    camp: 'chaos', faction: 'admonition',
    badge: '焰',
    brief: '背负喷罐、喷吐绿色毒焰的纳垢喷火兵，用毒焰封锁区域。',
    sections: [
      { h: '识别', s: 0, p: '装备背负式喷罐与喷火器，喷出绿色毒焰；和普通喷火兵的区别主要看火焰颜色与纳垢化外观。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    updated: '2026-12-15'
  },
  {
    id: 'tox-bomber',
    type: 'codex', category: 'enemy',
    name: '毒气投弹兵',
    en: 'Tox Bomber',
    aliases: ['Tox Bomber'],
    camp: 'chaos', faction: 'admonition',
    badge: '弹',
    brief: '抛掷毒瓶/毒弹的纳垢远程兵，落地留下绿色毒云封锁区域。',
    sections: [
      { h: '识别', s: 0, p: '携带成串毒瓶或毒弹，投掷弧线明显；落地形成绿色毒云或毒液区域。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    updated: '2026-12-15'
  },
  {
    id: 'sniper',
    type: 'codex', category: 'enemy',
    name: '狙击手',
    en: 'Sniper',
    aliases: ['Sniper', 'Scab Sniper', 'Dreg Sniper'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '狙',
    brief: '占据高处或长视线的远程精英，开火前有红色激光瞄准线。',
    sections: [
      { h: '识别', s: 0, p: '持长枪，常蹲远处高点；开火前会亮起红色激光瞄准线，看到就先找掩体。有 Scab（第六团军装）与 Dreg（帮派造型）两种阵营变体。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '两阵营都有；阵营字段归入第六团便于归类，并非只属第六团。',
    updated: '2026-12-15'
  },
  {
    id: 'plasma-gunner',
    type: 'codex', category: 'enemy',
    name: '等离子枪手',
    en: 'Scab Plasma Gunner',
    aliases: ['Plasma Gunner', 'Scab Plasma Gunner'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '离',
    brief: '随「职责所系」加入的新精英：扛等离子枪，高伤害、瞄准动作与发光枪身是最好的预警。',
    sections: [
      { h: '识别', s: 0, p: '第六团制服、携带发光等离子武器；开火前有明显瞄准动作。官方在 1.9.2 热修调整过它的瞄准时间、射击冷却、威力与穿墙等表现。' },
      { h: '来历', s: 0, p: '官方年度总结称它 "quickly began to terrorize players"；「走私军火」活动里，叛徒第六团洗劫的正是等离子武器库。' }
    ],
    updates: ['bound-by-duty'],
    sources: ['官方公告（Bound by Duty Update）', '官方 2025 Wrap-up'],
    updated: '2026-12-15'
  },
  {
    id: 'captain',
    type: 'codex', category: 'enemy',
    name: '连长',
    en: 'Captain',
    aliases: ['Captain', 'Scab Captain', 'Dreg Captain'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '座',
    brief: '带队的阵营精英：比杂兵壮、甲更厚，持近战重武器，常带小队推进。',
    sections: [
      { h: '识别', s: 0, p: '体型与护甲都高于普通杂兵，携重近战武器；Scab 连长穿第六团军装，Dreg 连长更像帮派头目。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-15'
  },
  {
    id: 'mauler',
    type: 'codex', category: 'enemy',
    name: '重锤兵（Mauler）',
    en: 'Mauler',
    aliases: ['Mauler'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '锤',
    brief: '重型近战精英：出手慢但一下很重，蓄力与破韧能力都很强。',
    sections: [
      { h: '识别', s: 0, p: '持大型动力锤一类重武器，护甲较厚；攻击前蓄力动作明显，硬吃一下代价很大。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '中文名为本站描述性暂译（通行叫法不一）。',
    updated: '2026-12-15'
  },
  {
    id: 'crusher',
    type: 'codex', category: 'enemy',
    name: '重甲兵（Crusher）',
    en: 'Crusher',
    aliases: ['Crusher'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '甲',
    brief: '重甲近战精英：一身厚板甲，移动压迫感强，普通火力不易打穿。',
    sections: [
      { h: '识别', s: 0, p: '全身厚重甲板，冲锋压迫感强；通常要靠穿甲或爆炸手段处理。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '中文名为本站描述性暂译（通行叫法不一）。',
    updated: '2026-12-15'
  },
  {
    id: 'gunner',
    type: 'codex', category: 'enemy',
    name: '枪手（Gunner）',
    en: 'Gunner',
    aliases: ['Gunner', 'Scab Gunner', 'Dreg Gunner'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '枪',
    brief: '阵营化远程火力单位：中远距离持续压制。',
    sections: [
      { h: '识别', s: 0, p: '持自动枪或激光枪一类远程武器，在中远距离持续点射压制；Scab 穿第六团制服，Dreg 穿帮派化服装。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-15'
  },
  {
    id: 'shotgunner',
    type: 'codex', category: 'enemy',
    name: '霰弹手（Shotgunner）',
    en: 'Shotgunner',
    aliases: ['Shotgunner', 'Scab Shotgunner', 'Dreg Shotgunner'],
    camp: 'chaos', faction: 'moebian-6th',
    badge: '霰',
    brief: '近距离霰弹火力敌：贴近后一枪很疼，开火前有明显抬枪/泵动动作。',
    sections: [
      { h: '识别', s: 0, p: '持短管霰弹枪，喜欢贴近或中近距离扇形开火；看到抬枪与泵动就赶紧横向移动。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-15'
  },
  {
    id: 'memory-echoes',
    type: 'codex', category: 'term',
    name: '记忆回声',
    en: 'Memory Echoes',
    aliases: ['Memory Echoes', '回声', '记忆回响'],
    badge: '回',
    brief: '死灵试炼通关后，塞弗妮压力过载而泄漏的思绪碎片——关于哀星号同伴与她自己过往的隐秘回响。',
    sections: [
      { h: '是什么', s: 0, p: '官方开发者日志：试炼把塞弗妮逼到极限，游离的思绪与记忆会不自觉漏出来；有心人能从碎片里窥见哀星号关键成员不为人知的一面，以及塞弗妮自己的过去——「不只是她的过去」，总之是兰尼克不想让人知道的东西。' },
      { h: '怎么听', s: 0, p: '通关后把死灵遗物带回「遐思」（Reverie）交给塞弗妮；多打几轮会解锁新的对话。官方另说明：想重听已解锁的回声，到绞肉机里柱子后面去。' },
      { h: '都关于谁', s: 0, p: '随「噩梦与幻象」首发基础回声；「泰特乌姆之战」追加「舰长的秘密」（The Secrets of the Shipmistress）——她如何继承哀星号、隐瞒了什么、是否真与格伦迪尔同路；「职责所系」再追加数章，涉及莫罗、佐拉，以及首席执法官佐林。' },
      { h: '本站口径', s: 0, p: '这些回声的逐句英文公开转录尚未成册（Fandom 的 Mortis Trials 页只有空标题），本条目只记结构与人物指向，不编台词；塞弗妮在日常训练里的低语另见「灵能室低语」场景。' }
    ],
    updates: ['nightmares-and-visions', 'battle-for-tertium', 'bound-by-duty'],
    sources: ['Fatshark 开发者日志（Dev Blog: Mortis Trials）', '官方公告（泰特乌姆之战 / 职责所系）'],
    updated: '2026-12-16'
  }
,
  {
    id: 'warp-echoes',
    type: 'codex', category: 'term',
    name: '亚空间回响',
    en: 'Warp Echoes',
    aliases: ['Warp Echoes', '殉道者之颅', 'Echoes'],
    badge: '响',
    brief: '德雷科居住区拾获的「殉道者之颅」里录着诺克斯 A 战役中莫比亚第六团低阶官兵的残响——一百多条语录，拼出忠诚者如何走向殉道。',
    sections: [
      { h: '是什么', s: 0, p: '一具莫比亚第六团激光枪兵的「殉道者之颅」，在德雷科居住区被发现；捡起时会随机播放逾百条对话，合称「亚空间回响」。语录多从吉伦中士（Sergeant Geeren）等低阶军官与新兵的视角讲述。' },
      { h: '讲的是什么', s: 0, p: '诺克斯 A 战役：新兵在亚托玛被强征入伍、阅兵与对沃尔弗连长的崇拜、抵达诺克斯 A 后与信仰纳垢的居民作战、陷入瘟疫与疯狂、缺援少粮，逐渐觉得自己被帝国高层背叛；最终连队离心、指挥混乱，忠诚者尽成殉道者。' },
      { h: '收录口径', s: 0, p: '中文取自 B 站专栏《玉石俱焚——殉道者之颅》（其素材为 110+ 条语录中 59 条的视频合集整理）。本站摘录数条，英文原句未逐条核对，故不放进中英对照台词库。' },
      { h: '语录·新兵与阅兵', s: 0, p: '「你也是德雷克的老鼠吗？我也是。世界真小……不，军团真大。」「执法者抓到我在砸开一间住所，对吧？要么参军，要么去矿区的辐射苦役送死。」「我本不该在这儿。征兵名额没满，所以他们从王座区抓人来充数。我就这么被网住了。」「你不会是想家了吧？赶紧振作起来，不然你可活不长。」「敬特提恩！愿她的城墙永不倒塌，愿她的光芒永不消逝！」「我依然记得他们为我们举办的游行。我们是真正的英雄，为边境的黑暗带去光明。」' },
      { h: '语录·沃尔弗', s: 0, p: '「我告诉你，没人能像沃尔弗连长那样演讲。我愿意跟随他去任何地方。」「新兵，想提高你的近战技巧？去找沃尔弗吧，他精通所有的招数。」「沃尔弗严厉，但公正。无论是新兵还是老兵：只要惹到他，你就完了。」「没错，沃尔弗上尉是个混蛋——但他是我们的混蛋。」「别在意沃尔弗的伤疤，新兵。很快你也会有自己的。」「沃尔弗在哪儿？当然在战斗最激烈的地方，还能在哪儿？」「指挥部刚刚传来消息。沃尔弗叛变了……神圣王座啊……」「沃尔弗、卡纳克双子……半个该死的军官团都叛变了……」' },
      { h: '语录·军官团', s: 0, p: '「赫尔玛格上尉太依赖沃尔弗了。一个领袖得自己领导，对吧？」「赫尔玛格上尉在尼希尔山脊中了一枪。情况不妙。」「卡纳克双子？优秀的战士，但如果你知道好歹，就别背对他们。」「王座啊，卡纳克双子突围了！我们可能要赢了！」「罗丹·卡纳克不适合当军官……但他确实能打，我得承认。」「昨晚在努门锚点又发生了斗殴。罗丹·卡纳克把一个新兵打得半死。」「我不喜欢琳达·卡纳克看我的眼神，一点也不喜欢。」「公理何在？数百人死于诺克斯腐病，而琳达·卡纳克还活着。神圣王座啊……」「马格森今天杀死的自己人比敌人还多……」「该死的，戈顿上校哪儿去了？已经好几周没人见过他了。」「长官？我是驻约霍姆锚点的中士吉伦。沃尔弗所属正在屠杀所有人！我们需要支援！」' },
      { h: '语录·诺克斯 A 与战斗', s: 0, p: '「我们要去诺克斯 A？那简直是送死。」「病态的天空、哭泣的树木，还有那气味……诺克斯 A 可不是什么天堂世界。」「无论别人怎么说：空气不该是这个味道。」「你有没有注意到，这里的光线总是不对劲？阴影一直在移动。」「记住：我们是为亚托玛而战。让我们好好表现。」「第六团只征服，绝不后退！」「他们撤退了！上刺刀，追击！」「我们继续前进，不管发生什么。如果有人倒下，就留下他们！」「三小时内损失了五千人。这不是战争，是屠杀。」「我们在空降时与卡拉丹连队失去联系，长官！我们只能靠自己了！」' },
      { h: '语录·瘟疫、噩梦与叛徒', s: 0, p: '「长官？士兵们病倒了，很严重。」「昨晚又死了三个人，死于诺克斯腐病。为什么医疗兵什么都做不了？」「你还记得丹纳总抱怨肚子疼吗？昨天他直接……爆开了……到处都是蛆虫。」「昨晚做了个梦。特提恩在燃烧。第六团在那儿，但我们无法阻止。我们只能和它一起燃烧。」「有没有人闭上眼睛时也能听到声音？」「停火！他们是第六团的人，和我们一样！快开门！」「长官？我是锚点约霍姆的吉伦中士。沃尔弗的人在屠杀所有人！我们需要支援！」「我们都是殉道者，但我们将死得其所。」' },
      { h: '语录·祈祷', s: 0, p: '「我们这样赢不了。帝皇啊，救救我们吧！」「圣梅塞利纳，请见证我所行。请将我引荐给帝皇。」「愿圣梅塞利纳的光辉庇护我们……」「帝皇与我们同在，如果我们配得上的话。」「神皇，我将尽我的职责，哪怕以生命为代价。」' }
    ],
    updates: ['launch'],
    sources: ['B 站专栏《玉石俱焚——殉道者之颅》（opus/1043802513250189334）', 'Fandom（Hab Dreyko 任务页提及的殉道者之颅事件）'],
    note: '中文语录为 B 站翻译整理；英文原句未逐条对照。',
    updated: '2026-12-16'
  },
  {
    id: 'loading-quotes',
    type: 'codex', category: 'term',
    name: '加载界面箴言',
    en: 'Loading Screen Quotes',
    aliases: ['Loading Screen Quotes', '箴言', '加载引言'],
    badge: '箴',
    brief: '加载界面轮换的帝国箴言与训诫：从「憎恶异形」到「职责即回报」，三百余条官方文本里的极权美学。',
    sections: [
      { h: '是什么', s: 0, p: '任务加载界面随机轮换的帝国训诫与格言，属界面文本而非剧情对白。社区从游戏数据中提取，Gist 记录现行共 308 条不同文本（用 Limn 0.7.1 抽取）。' },
      { h: '风格', s: 0, p: '帝皇崇拜、仇外、苦修、战争训诫与冷峻的黑色幽默——既是帝国意识形态的浓缩，也是 40K 式讽刺的集中展示。' },
      { h: '精选（英文 + 本站译）', s: 0, p: 'Abhor the mutant. ——憎恶变种人。 / A suspicious mind is a healthy mind. ——多疑之心才是健康之心。 / A small mind is a tidy mind. ——头脑越小，心里越干净。 / Blessed is the mind too small for doubt. ——怀疑装不下的头脑有福了。 / Burn the heretic! Kill the mutant! Purge the unclean! ——烧死异端！杀死变种人！净化不洁者！ / Duty is its own reward. ——职责本身就是回报。 / Faith needs no excuse. ——信仰无需借口。 / Death brings peace to the unfaithful. ——死亡赐不忠者以安宁。 / Carry your scars with honour. ——带着伤疤，保持荣誉。 / Faith. Honour. Vigilance. ——信仰。荣誉。警觉。 / For Holy Terra Eternal. ——神圣泰拉永存。 / All mortal life is folly that does not feed the spirit. ——凡不滋养灵魂的凡俗生命，皆是蠢行。 / As the Emperor protects, so must we. ——帝皇护佑我们，我们也须护佑彼此。 / Be not merciful. ——不要仁慈。 / Better to die with honour than live as a traitor. ——宁带荣誉而死，勿作叛徒而生。 / Beware the corruption of men\x27s souls. ——当心人心的腐化。 / Doubt not the Emperor\x27s wrath. ——勿疑帝皇之怒。 / Duty first, duty last. ——职责在先，职责在后。 / Faith conquers all. ——信仰征服一切。 / Faith leaves no room for doubt. ——信仰容不下怀疑。 / Death is preferable to failure. ——宁死勿败。 / Curse the traitor, condemn the weak. ——诅咒叛徒，谴责懦夫。 / Be a bulwark for Humanity. ——做人类的壁垒。 / Cleanse the mutant; burn the heretic; purge the xenos. ——净化变种人，烧死异端，肃清异形。 / Faith and fury serve the righteous. ——信仰与狂怒，为义者效力。 / Death comes for us all. ——死亡终会降临我们所有人。 / Endure the present, so those who follow may continue your endeavours. ——忍耐当下，让后来者继续你的事业。 / Even the greatest hero is but a ripple on the surface of space. ——再伟大的英雄，也不过是太空表面的一圈涟漪。 / Aim true and strike deep. ——瞄得准，扎得深。 / Abhorrence is a gift; use it well. ——憎恶是恩赐，善加利用。 / A coward\x27s only reward is to live in fear another day. ——懦夫唯一的奖赏，是多活一天恐惧。 / A dagger in the dark is worth a thousand swords at dawn. ——暗处一匕首，抵得黎明千柄剑。 / A glorious death in service is worth ten lifetimes in ignominy. ——光荣殉职，胜过十世耻辱偷生。 / A single act of leniency is akin to a lifetime\x27s betrayal. ——一次宽纵，等同终生背叛。 / A swift execution is worth a hundred interrogations. ——一次迅速处决，抵得百次审讯。 / Abhor the Night, it is the Light that Endures! ——憎恶长夜——唯有光长存！ / Aim without mercy. ——毫不留情地瞄准。 / All hail the Emperor of Mankind. ——人类帝皇万岁。 / An informed opinion must be dismissed with the resolute certainty of faith! ——有根有据的见解，必须以信仰的坚定予以驳斥！ / Arise for vengeance. ——起来复仇。 / Avenge Mankind. ——为人类复仇。 / Be assured and without mercy. ——坚定，且毫不留情。 / Be steadfast in defence. ——坚守不退。 / Be the Emperor\x27s reaper. ——做帝皇的收割者。 / Be thou the scourge of traitors. ——做叛徒的灾星。 / Become righteousness made manifest. ——化身昭彰的正义。 / Become the fist of the Emperor. ——成为帝皇之拳。 / Cleave to the Emperor\x27s light. ——紧贴帝皇之光。 / Courage is the Emperor\x27s gift. ——勇气是帝皇的恩赐。 / Death before defilement. ——宁死不受玷污。 / Despise the weak, for they shall flock to the call of the renegade. ——鄙视弱者，他们终将聚到叛徒旗下。 / Destroy corruption wherever it is found. ——腐化无论何处，见之即毁。 / Do your part for the Master of Mankind. ——为人类之主尽你的本分。 / Draw strength from the Emperor\x27s will. ——从帝皇的意志中汲取力量。 / Duty demands sacrifice. ——职责要求牺牲。 / Existence is the xenos\x27 greatest crime. ——存在，即是异形最大的罪。 / Faith and zeal can defeat all foes. ——信仰与热忱可克一切敌。 / Fear not obliteration, for it awaits us all. ——别怕毁灭，它等着我们每一个人。 / Fear the wrath of the righteous. ——敬畏义者之怒。 / Foolish are those who fear nothing, yet claim to know everything. ——那些什么都不怕、却自称什么都知道的人，才是愚蠢的。 / A pity it is that we can die but once in the Emperor\x27s service. ——可惜我们只能为帝皇效死一次。 / Be the Emperor\x27s reaper of souls. ——做帝皇的收魂者。' }
    ],
    updates: ['launch'],
    sources: ['GitHub Gist（pmarreck：Darktide loading-screen quotes，Limn 0.7.1 从游戏数据抽取）'],
    note: '英文取自 Gist 整理；中文为本站译。',
    updated: '2026-12-16'
  },
  {
    id: 'long-dialogues',
    type: 'codex', category: 'term',
    name: '加长版对话',
    en: 'Extended Reject Banter',
    aliases: ['加长版对话', 'Extended Banter'],
    badge: '长',
    brief: '特定人格组合才会触发的整段玩家闲聊：卡迪亚老兵、欧格林与狂信徒之间关于帝皇、灭绝令的长篇对答。',
    sections: [
      { h: '是什么', s: 0, p: '游戏里除了短句拌嘴，还有需要特定职业人格组合（如残酷派卡迪亚老兵 × 孤狼/学者灵能者 × 狂信徒）才能触发的加长版对话；持续时间长、极易被战斗或任务对白打断，任何一方倒地也会中断。' },
      { h: '例子（中文玩家手打转写）', s: 0, p: '「帝皇是人还是神？」「你可以去问问帝国真理，一定会有一场很有趣的对话。」「（警觉）唯一滴神！」「有一个正确答案和一个能让你吃花生米的答案……」 / 「如果星球 boom 了，那到底我们算赢了还是输了？」「俺寻思我们应该是更好的选择而非更廉价的选择。」 / 「很快他们就会用灭绝令来解决问题了。」「一发旋风鱼雷在大气层内爆炸，然后火焰会烧尽一切。」「也有可能是改变一颗小行星的轨道。」' },
      { h: '口径', s: 0, p: '中文来自贴吧/NGA 玩家手打（NGA tid=34535524 与贴吧《暗潮语音汇总贴，加长版对话篇》）；英文原文未逐条核对，因此只作词条示例，不放进中英对照台词库。' }
    ],
    updates: ['launch'],
    sources: ['NGA 玩家社区（tid=34535524 暗潮对话收集）', '百度贴吧《暗潮语音汇总贴，加长版对话篇》'],
    note: '发言人格（残酷老兵 / 孤狼 / 学者 / 狂信等）为玩家手打标注，待进一步核对。',
    updated: '2026-12-16'
  }

);
