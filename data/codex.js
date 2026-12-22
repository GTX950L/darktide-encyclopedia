/* 词条：敌人图鉴（category: 'enemy'）+ 术语表（category: 'term'）+ 机制术语（category: 'mech'）。
   敌人写识别特征 + 硬直/压制、护甲/弱点、应对三段机制（不写血量与武器伤害数值）；
   机制术语写清怎么算、哪些词条吃它；数值为社区口径，随补丁变动，均标在 note。 */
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
      { h: '变体', s: 0, p: '常见变体：近战蛮兵（Bruiser）、射击手（Shooter）、潜行者（Stalker）、自爆者、毒气喷火兵/毒气投弹兵，以及带队的 Dreg 连长；各自条目见本页。' },
      { h: '硬直与压制', s: 0, p: '按变体分开：近战蛮兵、潜行者、自爆者、毒气喷火 / 投弹兵属纯近战或自爆单位，完全免疫压制，常规攻击都能打出踉跄；射击手（Shooter）属远程，可被压制、打断点射。整体质量低，单发轻击即可踉跄，几乎不需要积累踉跄池。' },
      { h: '护甲与弱点', s: 0, p: '杂兵以无甲（Unarmoured）为主，痘疫行者类为感染（Infested）；狂怒者、捕兽者、毒气兵属狂人（Maniac）；潜行者与射击手以无甲为主、部分变体带防弹甲（社区口径，待逐变体核对）。弱点普遍在头部，多为无头甲。' },
      { h: '应对', s: 0, p: '成片杂兵用劈裂清、被贴近先推击再重击；对射击手用压制或远程点掉。带甲的变体（如潜行者）按护甲类型换武器或先上撕裂。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明（两派定位）'],
    rel: ['armour-types', 'suppression', 'stagger', 'poxwalker', 'rager', 'scab'],
    updated: '2026-12-22'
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
      { h: '变体', s: 0, p: '常见变体：射击手（Shooter）、潜行者（Stalker）、狙击手、等离子枪手、霰弹手、枪手、重锤兵（Mauler）、重甲兵（Crusher）、带队的 Scab 连长；各自条目见本页。' },
      { h: '硬直与压制', s: 0, p: '远程变体（射击手 / 潜行者 / 狙击手 / 霰弹手 / 枪手 / 等离子枪手）可被压制，被压后停火找掩体；近战变体（重锤兵、重甲兵、盾卫）与连长属纯近战，完全免疫压制。重锤兵 / 重甲兵 / 盾卫出招时带高踉跄削减，普通攻击打不断（见各自条目）。' },
      { h: '护甲与弱点', s: 0, p: '卫队式装备：躯干多为防弹甲（Flak），头部无甲或硬壳甲；重锤兵躯干防弹甲、头部为硬壳甲头盔；重甲兵全身硬壳甲；盾卫本体不屈、盾牌硬壳甲。' },
      { h: '应对', s: 0, p: '按「对防弹甲 / 对硬壳甲」专长与撕裂、脆弱来打；重锤兵打头或绕背，重甲兵别用普通火力硬灌，盾卫绕后或推盾。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明（两派定位）'],
    rel: ['armour-types', 'suppression', 'crusher', 'mauler', 'bulwark', 'gunner'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '行动迟缓、以数量和抓挠为主的瘟疫造物，通常成批出现，负责拖住队形与消耗资源。' },
      { h: '硬直与压制', s: 0, p: '低阈值：轻击即可踉跄，踉跄抗性低于常人（社区口径约 0.75）。纯近战，完全免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '感染（Infested）甲，全身无甲；弱点是头部。' },
      { h: '应对', s: 0, p: '成片用劈裂武器清（「对感染敌人伤害 +25%」专长、火焰与爆炸都有效）；单只威胁低，别在它身上浪费重击。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    rel: ['cleave', 'armour-types', 'suppression'],
    note: '中文译名未见于官方，用「痘疫行者」与通行译法，待官方中文核对。',
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '体型明显大于杂兵、攻击欲望极强的近战精英，两派各有版本；补丁说明曾单独调整其护甲类型与连击速度。' },
      { h: '硬直与压制', s: 0, p: '出招时带约 +50 的踉跄削减（远程还需再 +20，社区拆包口径按攻击类型约 51 / 71 的量级），所以普通轻击打不断它的连砍；不靠单发、要靠连续命中在踉跄池里积累，或被电击链类效果定身，才能打断。纯近战，不惧压制；Dreg 与 Scab 两版的数值与甲可能不同。' },
      { h: '护甲与弱点', s: 0, p: '狂人（Maniac）甲为主；弱点头部（无头甲）。社区数据里两版变体的甲有出入（有记为无甲或防弹甲的），待核对。' },
      { h: '应对', s: 0, p: '别和它对砍：拉开距离打爆发，或先推击 / 重击打断；用「对狂人伤害 +25%」与撕裂。被贴上就格挡 / 闪避走位，别站桩换血。' }
    ],
    updates: ['launch'],
    note: '跨派系：Dreg 与 Scab 两派各有版本，不归单一势力，faction 留空为口径。',
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明'],
    rel: ['stagger-pool', 'stagger', 'suppression', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '高速突进的犬形瘟疫造物，命中后会把玩家压制在地，需要队友介入解除。' },
      { h: '硬直与压制', s: 0, p: '扑击前摇能被踉跄打断（听到低吼就推击或重击）；被躲开后陷入短暂硬直。纯近战，免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '感染 / 无甲为主，头部为弱点，无厚甲。' },
      { h: '应对', s: 0, p: '看准扑击时机侧闪，别往后拉（它会追）；队友被扑倒时优先救。霰弹或高冲击近战一发即可打断。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：两派任务均可出现，faction 留空为口径。',
    sources: ['游戏内敌人图鉴'],
    rel: ['stagger', 'push', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '远程投网束缚玩家的特殊敌人，被网住后无法行动，需队友解救；威胁在于把落单的人从队形里摘出去。' },
      { h: '硬直与压制', s: 0, p: '属远程特殊敌人，可被压制、被压制时停止靠近与举枪；自身血量低，单发重击或高冲击推击即可打断其举枪动作。' },
      { h: '护甲与弱点', s: 0, p: '狂人（Maniac）甲（社区口径，待核对）；弱点头部。' },
      { h: '应对', s: 0, p: '优先点掉；被网住时靠队友打网（自己挣扎无效）。别被它拉出连携，落单就是它的目标。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：两派任务均可出现，faction 留空为口径。',
    sources: ['游戏内敌人图鉴'],
    rel: ['suppression', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '前排重甲盾兵，正面抗伤能力极强，逼迫队伍换位、绕侧或用控制与破甲手段处理。' },
      { h: '硬直与压制', s: 0, p: '带盾时正面攻击几乎不会踉跄：社区数据盾牌为硬壳甲、正面伤害判定为 0；纯近战，免疫压制。盾牌可被推击打开，或被高冲击重击 / 爆炸类破盾，破盾后才有输出窗口；受击分轻挡 / 重挡 / 破盾几档（社区拆包为 shield_block / shield_heavy_block / shield_broken），破盾后本体可被正常踉跄。' },
      { h: '护甲与弱点', s: 0, p: '本体是不屈（Unyielding），盾牌是硬壳甲；头部为不屈（不是无甲）；背后与侧后没有盾保护。' },
      { h: '应对', s: 0, p: '绕侧 / 绕后；正面用推击破盾或高冲击重击砸盾；带「对硬壳甲 / 对不屈」专长与撕裂、脆弱。别用普通轻击灌盾，0 伤害。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    rel: ['push', 'stagger', 'armour-types', 'rending'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '持重机枪的欧格林单位，持续压制火力强；补丁中曾移除其后坐推退效果并调整射程衰减。' },
      { h: '硬直与压制', s: 0, p: '可被中高冲击攻击踉跄、打断机枪扫射（社区说法是「Stagger it or strike the head」）；正在开火时不吃压制，被压制也不会去找掩体，只会压低枪口。质量约 12.5，劈裂基本穿不动。' },
      { h: '护甲与弱点', s: 0, p: '头部与躯干为不屈（Unyielding），躯干另有防弹甲，上臂 / 小腿 / 肩甲为硬壳甲（社区数据分部位不同，待逐部位核对）；一般以打头为主。' },
      { h: '应对', s: 0, p: '找掩体绕侧；用高冲击重击 / 雷锤打断扫射，或直接打头（不屈）。带「对不屈」专长与撕裂，别站在开阔地跟它对枪。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：重型枪手，两派任务均可出现，faction 留空为口径。',
    sources: ['游戏内敌人图鉴', '阴森协议补丁说明'],
    rel: ['stagger', 'suppression', 'cleave', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '高速直线冲锋的特殊敌人，抓到人后会拖走或投掷，逼迫队伍离开舒服的射击位。' },
      { h: '硬直与压制', s: 0, p: '极难踉跄：冲锋与抓人动作几乎无法靠普通攻击打断，抓人后更难打断（社区口径）；个别高冲击重击 / 推击可在冲锋前打断。免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '无甲（Unarmoured）为主，但血量高（Boss 级血量条，社区数据待核）；弱点头部。' },
      { h: '应对', s: 0, p: '侧向闪避让它撞墙（撞墙后会有硬直窗口）；被抓住靠队友打断。别在直线走廊上和它赛跑。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：通用变异敌人，faction 留空为口径。',
    sources: ['游戏内敌人图鉴'],
    rel: ['stagger', 'armour-types', 'dodge'],
    updated: '2026-12-22'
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
      { h: '识别', s: 1, p: '被束缚的恶魔宿主，触发条件与唤醒机制特殊；一旦激活，威胁等级接近 Boss。属于「可以绕开」的遭遇设计。' },
      { h: '硬直与压制', s: 0, p: 'Boss 级：常规踉跄几乎无效，只有特定重击 / 特定技能能造成短暂硬直（社区口径「基本免疫普通踉跄」）；免疫压制，也不吃眩晕。' },
      { h: '护甲与弱点', s: 0, p: '不屈（Unyielding）为主（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '能不打就不打：别在它附近开枪或逗留。真要打就拉远、绕柱、集火头部，带「对不屈」与撕裂。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：通用召唤/遭遇类敌人，faction 留空为口径。',
    sources: ['游戏内敌人图鉴'],
    rel: ['stagger', 'suppression', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 1, p: '体型巨大的腐化欧格林，属于任务终局常客的怪物型 Boss，以近战范围伤害为主。' },
      { h: '硬直与压制', s: 0, p: 'Boss 级巨兽：质量约 20（全游戏最高一档），普通攻击基本踉跄不动，只有少数高冲击重击 / 爆炸类技能能让它短暂硬直；免疫压制与眩晕。' },
      { h: '护甲与弱点', s: 0, p: '不屈（Unyielding），全身；弱点头部（弱点倍率高于普通敌人，社区口径）。' },
      { h: '应对', s: 0, p: '别贴脸：绕背或拉距离打头；带「对不屈」专长、撕裂、脆弱。近战承伤极高（对韧性消耗极大），靠格挡与闪避躲重击。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人图鉴'],
    rel: ['stagger', 'stagger-pool', 'suppression', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 1, p: '纳垢麾下的巨型恶魔，Boss 级敌人，行动缓慢但范围与生命值都极高。' },
      { h: '硬直与压制', s: 0, p: 'Boss 级：常规踉跄无效；社区拆包指出它是少数带累积硬直字段的巨兽——反复打背部弱点可积累出一次硬直，正面基本打不出；免疫压制与眩晕。' },
      { h: '护甲与弱点', s: 0, p: '不屈（Unyielding）；弱点在背部（与其它巨兽的头部弱点不同，社区口径）。' },
      { h: '应对', s: 0, p: '绕背打弱点；不要正面硬顶它的拖拽与喷吐；带「对不屈」与撕裂。' }
    ],
    updates: ['launch'],
    note: '未归入单一势力：纳垢恶魔，按通用强力敌人收录，faction 留空为口径。',
    sources: ['游戏内敌人图鉴'],
    rel: ['stagger-pool', 'stagger', 'suppression', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '身份', s: 1, p: '官方开发者日志原话：腐朽先知 Boss 不是别人，正是罗丁·卡纳克——「黑暗圣餐」里只被半途打断的仪式让他占据了一具臃肿腐烂的新躯体，并获得灵能。人物条目见「罗丁·卡纳克」。' },
      { h: '硬直与压制', s: 0, p: 'Boss 级、三阶段灵能者：常规踉跄无效，只有特定重击 / 高冲击技能可造成短暂硬直；免疫压制。会化作蝇群瞬移（见识别段）。' },
      { h: '护甲与弱点', s: 0, p: '不屈（Unyielding）为主（社区口径，随阶段或有变化，待核对）；阶段转换期间不吃常规硬直。' },
      { h: '应对', s: 0, p: '看阶段与场地机制（官方称更像 raid boss）；优先清小怪、躲范围技能，等爆发窗口再输出。带「对不屈」与撕裂。' }
    ],
    updates: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Fatshark 开发者日志（Feature Highlight: Prophet of Decay Boss）'],
    rel: ['stagger', 'suppression', 'armour-types'],
    note: '机制细节以官方功能介绍为准，本条目只做识别层收录。',
    updated: '2026-12-22'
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
      { h: '来历', s: 0, p: '官方公告说它源自续作《末世鼠疫2》的熟悉面孔，但重做了跃击、连招与适配欧格林的抓取动画。' },
      { h: '硬直与压制', s: 0, p: '巨兽（Monstrosity）级：常规踉跄基本无效；抓取动作可被队友的高冲击重击打断（社区口径：抓取不被打断会回血）；免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '不屈（Unyielding）/ 狂人（Maniac）混搭（社区口径，待核对）；弱点头部。' },
      { h: '应对', s: 0, p: '它抓人时全队集火打断；别和它站一条线；血量低于另外两只巨兽但攻击更快、更疯，带「对狂人 / 对不屈」与撕裂。' }
    ],
    updates: ['rejects-unite'],
    sources: ['Steam 官方公告（Content Drop - Rejects Unite / Patch #10）'],
    rel: ['stagger', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '臃肿腐烂的纳垢躯体，会锁定玩家突进后引爆，造成大范围伤害；听到喘息或铃声、看到它冲来时要立刻拉开距离，或把它推开。' },
      { h: '硬直与压制', s: 0, p: '可被推击推开、被任何踉跄或击杀打断自爆（它飞扑过来时推或打死都行）；纯近战冲刺单位，免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '感染 / 无甲为主（社区口径）；血量低，头部为弱点。' },
      { h: '应对', s: 0, p: '听到喘息和铃声立刻拉开距离或推击；远程优先点掉，别让它冲进队伍。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人', 'Fatshark 公告（Pox Burster 修正记录）'],
    rel: ['push', 'stagger'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '装备背负式喷罐与喷火器，喷出绿色毒焰；和普通喷火兵的区别主要看火焰颜色与纳垢化外观。' },
      { h: '硬直与压制', s: 0, p: '属远程特殊敌人，可被压制与踉跄打断喷火；被压后停止喷火找掩体（社区口径与普通喷火兵同类）。' },
      { h: '护甲与弱点', s: 0, p: '狂人（Maniac）甲为主（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '别站在绿色毒焰里；先压制 / 点掉再推进；带「对狂人」与撕裂。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['suppression', 'stagger', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '携带成串毒瓶或毒弹，投掷弧线明显；落地形成绿色毒云或毒液区域。' },
      { h: '硬直与压制', s: 0, p: '属远程敌人，可被压制与踉跄打断投掷；被压后后撤。' },
      { h: '护甲与弱点', s: 0, p: '狂人（Maniac）/ 无甲为主（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '优先点掉；毒云落地别踩；高台抛射时优先压制。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['suppression', 'stagger', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '持长枪，常蹲远处高点；开火前会亮起红色激光瞄准线，看到就先找掩体。有 Scab（第六团军装）与 Dreg（帮派造型）两种阵营变体。' },
      { h: '硬直与压制', s: 0, p: '属远程精英：被压制后停火找掩体（社区把射击手 / 狙击手列为最易被压制的一档）；举枪瞄准阶段可被重击或压制打断；单发高伤，可穿透 / 溢出韧性（社区口径）。' },
      { h: '护甲与弱点', s: 0, p: '防弹甲（Flak）为主（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '看到红色瞄准线立刻找掩体或侧移，别直线跑；用压制逼他缩头，或先手点掉。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['suppression', 'toughness', 'armour-types'],
    note: '两阵营都有；阵营字段归入第六团便于归类，并非只属第六团。',
    updated: '2026-12-22'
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
      { h: '来历', s: 0, p: '官方年度总结称它 "quickly began to terrorize players"；「走私军火」活动里，叛徒第六团洗劫的正是等离子武器库。' },
      { h: '硬直与压制', s: 0, p: '属远程精英，可被压制与踉跄打断瞄准；开火前有明显瞄准动作（见识别段）。' },
      { h: '护甲与弱点', s: 0, p: '防弹甲（Flak）为主（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '看到枪身发光就找掩体或冲上去打断；先压制再推进；不要站着吃满蓄力。' }
    ],
    updates: ['bound-by-duty'],
    sources: ['官方公告（Bound by Duty Update）', '官方 2025 Wrap-up'],
    rel: ['suppression', 'stagger', 'armour-types'],
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '体型与护甲都高于普通杂兵，携重近战武器；Scab 连长穿第六团军装，Dreg 连长更像帮派头目。' },
      { h: '硬直与压制', s: 0, p: '阵营精英：质量高、出招带踉跄削减，普通轻击打不断，重击 / 推击 / 爆炸可踉跄；属纯近战，免疫压制。Dreg 与 Scab 两版数据不同。' },
      { h: '护甲与弱点', s: 0, p: 'Scab 连长为防弹甲为主（部分硬壳甲），Dreg 连长多为无甲 / 防弹甲混搭（社区口径）；弱点头部。' },
      { h: '应对', s: 0, p: '先清随行小队，再单挑；格挡 / 闪避躲重击，绕侧输出；带「对防弹甲」与撕裂。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['stagger', 'armour-types', 'suppression'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '持大型动力锤一类重武器，护甲较厚；攻击前蓄力动作明显，硬吃一下代价很大。' },
      { h: '硬直与压制', s: 0, p: '出招（举锤蓄力）时带高踉跄削减，普通轻击打不断；重击、爆炸、推击与高冲击武器可打断其蓄力 / 重击（社区口径「重击可打断重型攻击」）。质量约 10，纯近战，免疫压制。' },
      { h: '护甲与弱点', s: 0, p: '躯干防弹甲（Flak），头部为硬壳甲（Carapace）头盔；弱点头部，但仍是硬壳甲，吃「对硬壳甲」与撕裂、脆弱。' },
      { h: '应对', s: 0, p: '看它举锤就后撤 / 侧闪；打头或绕背；别用普通轻击硬拼，用高冲击重击打断。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['stagger', 'stagger-pool', 'armour-types', 'rending'],
    note: '中文名为本站描述性暂译（通行叫法不一）。',
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '全身厚重甲板，冲锋压迫感强；通常要靠穿甲或爆炸手段处理。' },
      { h: '硬直与压制', s: 0, p: '全身硬壳甲、质量约 12.5、踉跄抗性 1.00；出招（举锤下砸）时带约 +50~60 的踉跄削减（社区拆包口径，随补丁变动），普通攻击打不断：单发轻击和多数重击都过不了阈值，需要高冲击重击（雷锤蓄力、欧格林大棒、动力武器、爆炸类）直接过线，或靠连续命中在踉跄池里积累，或队友控制。纯近战，免疫压制与眩晕。' },
      { h: '护甲与弱点', s: 0, p: '全身硬壳甲（Carapace），基础甲也是硬壳甲；弱点为头部（GamesLantern 社区数据头部亦为硬壳甲；另有「头为无甲弱点」的旧说，两处冲突，待游戏内核对）。' },
      { h: '应对', s: 0, p: '别用普通火力灌：带「对硬壳甲敌人伤害 +25%」专长、撕裂与脆弱叠甲；绕后打背或推击制造窗口；高冲击重击打断它的下砸。爆炸类与穿甲武器优先。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['stagger', 'stagger-pool', 'impact', 'armour-types', 'rending', 'brittleness'],
    note: '中文名为本站描述性暂译（通行叫法不一）。',
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '持自动枪或激光枪一类远程武器，在中远距离持续点射压制；Scab 穿第六团制服，Dreg 穿帮派化服装。' },
      { h: '硬直与压制', s: 0, p: '属远程单位，可被压制与踉跄打断连射；但正在开火时不吃压制（社区口径：Gunner / Reaper 在射击中不受压制），需要先打断或绕侧。' },
      { h: '护甲与弱点', s: 0, p: '防弹甲（Flak）为主；弱点头部。' },
      { h: '应对', s: 0, p: '别在开阔地站桩；利用掩体接近后重击 / 推击打断；带「对防弹甲」与压制型远程武器。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['suppression', 'stagger', 'armour-types'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-22'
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
      { h: '识别', s: 0, p: '持短管霰弹枪，喜欢贴近或中近距离扇形开火；看到抬枪与泵动就赶紧横向移动。' },
      { h: '硬直与压制', s: 0, p: '属远程单位，可被压制与踉跄打断泵动；开火前有明显抬枪 / 泵动动作（见识别段）。' },
      { h: '护甲与弱点', s: 0, p: '防弹甲（Flak）为主；弱点头部。' },
      { h: '应对', s: 0, p: '看到抬枪立刻横移；霰弹对韧性倍率较高（社区旧值约 3 倍），别以灰盾硬接；近身优先打断或推击。' }
    ],
    updates: ['launch'],
    sources: ['游戏内敌人'],
    rel: ['suppression', 'toughness', 'armour-types'],
    note: '两阵营都有；阵营字段归入第六团便于归类。',
    updated: '2026-12-22'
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
    brief: '加载界面轮换的帝国箴言与训诫：现行 308 条 + 旧版独有 17 条，全量已独立成「箴言」栏目，全部带本站中译。',
    sections: [
      { h: '是什么', s: 0, p: '任务加载界面随机轮换的帝国训诫与格言，属界面文本而非剧情对白。社区从游戏数据中提取，Gist 记录现行共 308 条不同文本（用 Limn 0.7.1 抽取），另保留旧版 Gist 独有的 17 条。' },
      { h: '风格', s: 0, p: '帝皇崇拜、仇外、苦修、战争训诫与冷峻的黑色幽默——既是帝国意识形态的浓缩，也是 40K 式讽刺的集中展示。' },
      { h: '全量在哪', s: 0, p: '见导航栏目「箴言」：按 001–308 编号逐条列出（旧版 Gist 独有 17 条另列），每条英文原句附本站中译，支持中文、英文与编号检索。本站已逐条比对英文原句与 Gist 一致。' }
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
  },
  {
    id: 'stagger',
    type: 'codex', category: 'mech',
    name: '踉跄',
    en: 'Stagger',
    aliases: ['Stagger', '硬直', '失衡', '踉跄力度'],
    badge: '踉',
    brief: '敌人被打到失去平衡、动作被打断的状态；「对踉跄敌人加伤」里的「踉跄」就是它。',
    sections: [
      { h: '是什么', s: 0, p: '敌人被命中后短暂失去平衡、动作被打断的状态，不是伤害、也不是眩晕。词条里的「踉跄敌人」指正处于这个状态的敌人，「踉跄力度 / 冲击」指施加它的能力。游戏内部按攻击分轻、中、重、爆炸等不同类型，各自对着不同的踉跄阈值。' },
      { h: '怎么算', s: 0, p: '社区拆包口径：一次踉跄 = 攻击的踉跄力度，先减去敌人当前动作的踉跄削减（Stagger Reduction，例如出招时常常 +50% 以上），再乘敌人的踉跄抗性（低于 1 更易、高于 1 更难），最后与阈值比较；过线就打出踉跄，没过线的那部分会存进「踉跄池」（每个玩家独立计算）。推击与部分灵巧类命中只按 50% 削减计算。已踉跄的敌人质量（Hit Mass）会下降（轻 / 中 / 重约 ×90% / 75% / 50%），更容易被劈裂穿过。' },
      { h: '哪些词条吃它', s: 0, p: '天赋与祝福里的「踉跄力度」「冲击 +X%」决定你能不能打出踉跄；「处决（对踉跄敌人伤害 +20%）」「机会主义者（对踉跄敌人近战撕裂 +25%）」以及各种「对踉跄敌人加伤 / 增伤」则只在敌人已经踉跄时生效。' },
      { h: '易混与用法', s: 0, p: '踉跄 ≠ 压制（压制是远程火力造成的畏缩，见「压制」）；踉跄 ≠ 眩晕（眩晕是定身）。重甲欧格林（Crusher）、盾卫、Boss 这类高阈值目标单发打不出踉跄，要么靠高冲击重击 / 爆炸 / 推击破盾，要么靠连续命中在踉跄池里积累。' }
    ],
    rel: ['impact', 'stagger-pool', 'stun', 'push', 'execution', 'suppression', 'armour-types'],
    updates: [],
    sources: ['游戏内词条文案（处决 / 机会主义者等）', 'kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'Clem 社区测试整理（Cleave / 踉跄机制）', 'GamesLantern 敌人数据页'],
    note: '机制架构为社区拆包与实测汇总，具体阈值、削减与持续时间随补丁变动，待游戏内逐条校核。',
    updated: '2026-12-22'
  },
  {
    id: 'impact',
    type: 'codex', category: 'mech',
    name: '冲击',
    en: 'Impact',
    aliases: ['Impact', '冲击力', 'Stagger Power'],
    badge: '冲',
    brief: '决定攻击能不能把敌人打出踉跄的力度值；「冲击 +X%」加的是踉跄能力，不是伤害。',
    sections: [
      { h: '是什么', s: 0, p: '攻击附带的「冲击力度」，用来和敌人的踉跄阈值比较。它不直接加伤害；伤害是另一条链（威力、护甲、弱点、暴击）。天赋里常写「近战冲击 +X%」「远程冲击 +X%」，欧格林碎骨者等天赋还有全局冲击加成（社区口径约 +25%）。' },
      { h: '怎么算', s: 0, p: '百分比加成乘在武器 / 攻击的基础冲击上，再进入踉跄判定（先扣敌人动作的踉跄削减、再算抗性，见「踉跄」）。不同攻击的冲击差别很大：轻击低、重击与蓄力高，爆炸类通常带独立的高冲击；远程武器另有「压制力」属性，影响的是压制而不是踉跄。' },
      { h: '哪些词条吃它', s: 0, p: '天赋与祝福里的「冲击 +X%」「近战 / 远程冲击 +X%」「踉跄力度」「破碎冲击」及部分「重击造成踉跄」类效果；武器侧的高冲击招（雷锤蓄力、动力大锤重击、欧格林大棒、爆炸物、榴弹类）。' },
      { h: '易混与用法', s: 0, p: '冲击 ≠ 伤害 ≠ 压制。高冲击武器存在的意义就是打断精英和 Boss 的招式；打 Crusher、瘟疫欧格林、盾卫这类高阈值目标，先问「我的冲击过不过得了线」，过不了就靠连击积累踉跄池，或者改用破盾 / 绕后 / 穿甲。' }
    ],
    rel: ['stagger', 'stagger-pool', 'suppression', 'execution'],
    updates: [],
    sources: ['游戏内词条文案（近战 / 远程冲击）', 'kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'GamesLantern 敌人数据页'],
    note: '冲击与踉跄的换算为社区拆包口径，随补丁变动，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'stagger-pool',
    type: 'codex', category: 'mech',
    name: '踉跄池',
    en: 'Stagger Pool',
    aliases: ['Stagger Pool', '硬直积累', '踉跄累积', '积累'],
    badge: '池',
    brief: '没打满踉跄的那部分冲击不会白费：短时间内在同一个敌人身上累积，攒够就踉跄。',
    sections: [
      { h: '是什么', s: 0, p: '一次攻击的踉跄力度不足以过阈值时，剩余部分会按玩家分别记在敌人身上，形成「踉跄池」。短时间内继续命中同一目标可以叠加，叠到阈值就触发踉跄；踉跄触发后池子清零。这就是「有的武器单发踉跄不了，连着重击却能把大块头打晃」的原因。' },
      { h: '怎么算', s: 0, p: '社区拆包口径：未过阈值的踉跄约一半入池（每个玩家一份，不共享），两次命中间隔约 0.2 秒内才不断档，停手约 1 秒后开始衰减；触发踉跄后重置。不同攻击类型（轻 / 中 / 重 / 爆炸）的阈值与入池比例不同。' },
      { h: '哪些词条吃它', s: 0, p: '连打、蓄力重击与攻速类天赋 / 祝福（打得越快越容易在断档前攒满）；高冲击但单发不足的武器；配合「处决」在攒出踉跄后收尾。' },
      { h: '易混与用法', s: 0, p: '踉跄池不是伤害池，也不是全队共享——队友打出的积累不算在你头上。打 Crusher、瘟疫欧格林这种硬目标时，别打一枪换一个目标：盯住一个连续打，比分散火力更容易打出踉跄。Boss 类多数不带常规硬直池，要靠特定技能 / 重击（见各怪物条目）。' }
    ],
    rel: ['stagger', 'impact', 'execution'],
    updates: [],
    sources: ['kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'Clem 社区测试整理', 'GamesLantern 敌人数据页'],
    note: '入池比例、断档间隔与衰减时间为社区拆包口径，随补丁变动，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'stun',
    type: 'codex', category: 'mech',
    name: '眩晕',
    en: 'Stun',
    aliases: ['Stun', '眩晕值', '电击眩晕'],
    badge: '晕',
    brief: '比踉跄更强的控制：把目标直接定住、打断动作，而不是仅仅打失衡。',
    sections: [
      { h: '是什么', s: 0, p: '游戏里与踉跄分开的另一类控制状态：目标被电击或强冲击打晕后，短时间内无法行动和攻击。词条「格挡几率眩晕（Block Has Chance To Stun）」即指这类效果；全站术语统一把 Stun 译作「眩晕」。' },
      { h: '怎么算', s: 0, p: '眩晕有自己的触发来源（电击类武器特殊攻击、眩晕手雷、部分天赋的几率眩晕），持续时间独立计算；社区拆包中 Stun 与 Stagger 走不同状态与参数，不共用踉跄阈值。' },
      { h: '哪些词条吃它', s: 0, p: '「格挡几率眩晕」「眩晕持续时间 +X%」「对被眩晕敌人…」类天赋 / 祝福；电击锤（Powermaul）、电击类武器特殊攻击与眩晕手雷。' },
      { h: '易混与用法', s: 0, p: '眩晕 ≠ 踉跄：踉跄多吃「处决 / 机会主义者」类加成，眩晕吃专属加成；多数 Boss 免疫眩晕与定身。给格挡反击流派提供反打窗口。' }
    ],
    rel: ['stagger', 'suppression'],
    updates: [],
    sources: ['游戏内词条文案（格挡几率眩晕等）', '全站术语统一口径（Stun→眩晕）', '社区拆包讨论（Stun 与 Stagger 分状态）'],
    note: '眩晕的判定与持续时间随武器和补丁变动，本站不抄数值；机制口径来自社区拆包，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'finesse',
    type: 'codex', category: 'mech',
    name: '灵巧',
    en: 'Finesse',
    aliases: ['Finesse', '灵巧加成'],
    badge: '巧',
    brief: '弱点与暴击的加成乘区：「灵巧加成 +X%」是加在武器基础弱点 / 暴击倍率上的加法加成。',
    sections: [
      { h: '是什么', s: 0, p: '灵巧是「弱点 + 暴击」这条伤害乘区的加成属性。祝福与天赋里的「灵巧加成 +X%」「暴击灵巧」「连续弱点命中提升灵巧」都是它。' },
      { h: '怎么算', s: 0, p: '加法叠加，不是独立乘区：最终倍率 = 武器基础倍率 + 灵巧加成。例：某武器基础弱点倍率 2.3795，加 0.55 灵巧后为 2.9295，400 点基础伤害的弱点命中从 395 提升到 486（社区实测口径）。武器五维里的 Finesse 是另一回事，影响攻击速度等武器手感属性。' },
      { h: '哪些词条吃它', s: 0, p: '「灵巧加成 +X%」「暴击灵巧」「未卜先知（闪避后灵巧加成 +60%）」「斩首者」「连续弱点命中提升灵巧并降热」等；高基础弱点倍率的武器（力场剑、动力剑、激光类）吃灵巧收益最大。' },
      { h: '易混与用法', s: 0, p: '灵巧 ≠ 暴击率，也 ≠ 暴击伤害：它加的是倍率本身，打身体不吃，只有弱点与暴击命中才吃到。看到「灵巧 +X%」先确认自己是打弱点的流派，否则这条词条几乎白给。' }
    ],
    rel: ['weakspot'],
    updates: [],
    sources: ['游戏内词条文案（灵巧加成）', '社区实测（弱点倍率加法口径）', 'Clem 社区测试整理'],
    note: '倍率算例为社区实测口径；旧版灵巧还影响动作速度，现行口径以弱点击杀 / 暴击倍率为主，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'cleave',
    type: 'codex', category: 'mech',
    name: '劈裂',
    en: 'Cleave',
    aliases: ['Cleave', '顺劈', '横扫', '劈裂目标数'],
    badge: '劈',
    brief: '近战一次挥击穿过多个敌人的能力：每个敌人有质量，扣完还能穿下一个才打得到后面的人。',
    sections: [
      { h: '是什么', s: 0, p: '近战挥击的「穿人」属性。数据里 Cleave 也常被译作「顺劈 / 横扫」，本站统一叫「劈裂」。它不是穿甲，也不加对单伤害。' },
      { h: '怎么算', s: 0, p: '预算法则：每个敌人有一个质量值（Hit Mass），每次命中扣掉对应质量，剩余劈裂大于下一个敌人的质量才能继续穿透；一次挥击对后续目标有递减（常见 100% / 75% / 50% / 33% / 25%），超过目标数上限后不再造成伤害，只可能留下踉跄。命中硬壳甲（Carapace）部位通常直接终止顺劈，除非祝福或攻击注明忽略。已被踉跄的敌人质量下降（约 ×90% / 75% / 50%），更容易被劈穿。' },
      { h: '哪些词条吃它', s: 0, p: '「劈裂 +X%」「劈裂目标数 +X」「劈裂时…」类天赋 / 祝福；重型大剑、斧、大棒类武器。' },
      { h: '易混与用法', s: 0, p: '劈裂 ≠ 穿透护甲（那是撕裂 Rending 与武器穿透）。清潮靠劈裂；打精英群时先踉跄再劈，质量掉了才穿得过去。Crusher（质量约 12.5）、Reaper（约 12.5）、Bulwark（约 12.5）、瘟疫欧格林（约 20）这类大块头基本穿不动。' }
    ],
    rel: ['stagger', 'rending', 'execution'],
    updates: [],
    sources: ['Clem《Cleave Clownhouse》社区机制整理', 'kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'GamesLantern 敌人数据页（Hit Mass）'],
    note: '质量与递减数值取自社区数据（GamesLantern / Clem 整理），随补丁变动，待校核。',
    updated: '2026-12-22'
  },
  {
    id: 'rending',
    type: 'codex', category: 'mech',
    name: '撕裂',
    en: 'Rending',
    aliases: ['Rending', '撕裂值'],
    badge: '撕',
    brief: '只给自己的「打甲能力」加成的属性：对护甲越厚的目标收益越大。',
    sections: [
      { h: '是什么', s: 0, p: '提高自己对敌人护甲的伤害修正（Rending）。只作用于自己，不影响队友；对无甲 / 感染类目标几乎不产生收益。' },
      { h: '怎么算', s: 0, p: '社区口径公式：最终对甲系数 = ADM + (1 − ADM) × 撕裂%，其中 ADM 是武器对该护甲的伤害修正（越低越怕甲）。例：ADM 0.6、撕裂 20% → 0.6 + 0.4 × 0.2 = 0.68，约 +13.3% 实际伤害。撕裂 / 脆弱的基础叠加有上限（社区口径 8 层、约 5 秒），部分祝福独立计算。' },
      { h: '哪些词条吃它', s: 0, p: '「暴击撕裂 +60%」「机会主义者（对踉跄敌人近战撕裂 +25%）」「破碎冲击（撕裂 +10%）」「撕裂 +X%」等祝福与天赋；打硬壳甲（Crusher、重锤兵头部、盾卫盾牌）与不屈目标（Boss、欧格林）时最关键。' },
      { h: '易混与用法', s: 0, p: '撕裂（作用在自己、只加对甲）≠ 脆弱（挂在敌人身上、全队共享）≠「对硬壳甲敌人伤害 +25%」（直接加伤的专长列）。打高甲目标时，撕裂与脆弱是乘在一起叠的，两个都要。' }
    ],
    rel: ['brittleness', 'armour-types', 'stagger'],
    updates: [],
    sources: ['游戏内词条文案（暴击撕裂 / 机会主义者 / 破碎冲击）', 'Clem 社区机制整理（Rending 公式）', 'kuli《Enemy Stats & Mechanics》社区指南'],
    note: '公式与叠加上限为社区拆包口径，随补丁变动；历史版本存在 ADM 高于 1 时反被减伤的问题，待游戏内核对。',
    updated: '2026-12-22'
  },
  {
    id: 'brittleness',
    type: 'codex', category: 'mech',
    name: '脆弱',
    en: 'Brittleness',
    aliases: ['Brittleness', '脆化', '易碎'],
    badge: '脆',
    brief: '挂在敌人身上的减甲（使护甲变脆）效果，全队共享。',
    sections: [
      { h: '是什么', s: 0, p: '给敌人附加的减甲状态：目标护甲变脆，受到的护甲伤害修正变高。与撕裂不同，它挂在敌人身上、全队都能吃到。' },
      { h: '怎么算', s: 0, p: '社区 1.14.x 口径：每层约 +2.5% 护甲伤害，最多 16 层（约 +40%），持续约 5 秒；对硬壳甲 / 防弹甲 / 狂人 / 不屈生效（对无甲 / 感染无效）。对自己 ADM 低的武器收益最大（把对甲系数往 1 拉）。旧说「每层 5%」已过时。' },
      { h: '哪些词条吃它', s: 0, p: '祝福 / 天赋里的「脆弱」「使敌人护甲变脆」「受击目标护甲…」类效果；适合团队里只有一人带、全队打甲都受益的定位。' },
      { h: '易混与用法', s: 0, p: '脆弱 ≠ 撕裂（撕裂只给自己）。和撕裂一起叠时效果是叠乘的：先用一两下叠脆弱，再开撕裂打爆发。打 Crusher / 盾卫时优先给目标挂上。' }
    ],
    rel: ['rending', 'armour-types'],
    updates: [],
    sources: ['kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'Clem 社区机制整理', '游戏内词条文案'],
    note: '层数、每层数值与持续时间来自社区拆包（1.14.x 口径），随补丁变动，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'suppression',
    type: 'codex', category: 'mech',
    name: '压制',
    en: 'Suppression',
    aliases: ['Suppression', '压制力', '畏缩'],
    badge: '压',
    brief: '远程火力造成的畏缩效果：压玩家准星；压敌人则使其停止射击找掩体。纯近战敌人与 Boss 免疫。',
    sections: [
      { h: '是什么', s: 0, p: '枪弹从身边掠过时产生的畏惧 / 畏缩状态。作用于玩家：准星晃动、射击失准，躲进掩体或切近战后很快消退。作用于敌人：会打断射击、迫使其找掩体。它和「踉跄」是两条独立的线。' },
      { h: '怎么算', s: 0, p: '压制强度与半径由武器的压制力决定（词条「压制力 +X%」「压制半径 +X%」）；被压制的敌人会进入一段压制状态，结束后有很短（社区口径约 0.2–0.25 秒）的压制免疫。纯近战敌人免疫压制（痘疫行者、狂怒者、重锤兵、重甲兵、盾卫等）；Boss 免疫；重型枪手（Reaper / Gunner）正在开火时不受压制，Reaper 被压时也不会去找掩体，只会压低枪口。' },
      { h: '哪些词条吃它', s: 0, p: '「压制力 +X%」「压制半径 +X%」「近距击杀压制」「火药灼伤（压制力 +40%、对被压制敌人伤害 +20%）」「压制时…」类天赋 / 祝福；自动枪、爆弹枪、霰弹枪这类压制型远程武器。' },
      { h: '易混与用法', s: 0, p: '压制 ≠ 踉跄：压制靠远程火力覆盖（打在旁边也算），踉跄靠命中与冲击。压制对纯近战怪完全无效，别指望压住冲过来的狂怒者；它的价值在于让远处射手停火、给队伍换位和推进的窗口。' }
    ],
    rel: ['stagger', 'toughness'],
    updates: [],
    sources: ['游戏内词条文案（压制力 / 火药灼伤 / 近距击杀压制）', 'kuli《Enemy Stats & Mechanics》社区指南（Steam，1.14.x 口径）', 'GamesLantern 敌人页（压制免疫说明）'],
    note: '压制免疫时长与敌人免疫名单为社区整理口径，随补丁变动，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'weakspot',
    type: 'codex', category: 'mech',
    name: '弱点',
    en: 'Weakspot',
    aliases: ['Weakspot', '弱点伤害', '要害'],
    badge: '弱',
    brief: '敌人身上吃额外伤害的部位（多数是头）；弱点不等于无甲。',
    sections: [
      { h: '是什么', s: 0, p: '敌人身上带有额外伤害倍率的部位，多为头部。武器伤害表把命中类型分成躯干（Body）/ 弱点（Weakspot）/ 暴击（Critical）/ 暴击弱点（Critical Weakspot），就是「打没打中弱点」这一条。' },
      { h: '怎么算', s: 0, p: '弱点命中按武器的弱点倍率结算，并且吃「灵巧加成」；弱点和暴击同时触发时是暴击弱点。关键区分：弱点是「部位」，护甲是「部位上的甲」——重锤兵的弱点在头部，但那是硬壳甲头盔；盾卫的头是不屈（Unyielding）；重甲兵头部按社区数据也是硬壳甲（与旧说「头为无甲」冲突，以游戏内为准）。' },
      { h: '哪些词条吃它', s: 0, p: '「弱点伤害 +X%」「弱点命中提升暴击率 / 灵巧」「连续弱点命中…」「暴击弱点…」类天赋 / 祝福。' },
      { h: '易混与用法', s: 0, p: '弱点 ≠ 无甲 ≠ 暴击（暴击是概率触发，弱点是打中部位）。打不动先看怪物条目里的「护甲与弱点」段：有的怪要打头、有的怪要绕侧、有的怪弱点在背后。' }
    ],
    rel: ['finesse', 'armour-types'],
    updates: [],
    sources: ['游戏内词条文案（弱点伤害）', '武器库伤害表口径（6 类甲 × 4 命中类型）', 'GamesLantern 敌人页（分部位护甲与弱点）'],
    note: '分部位护甲与弱点以社区数据整理，个别敌人存在口径冲突（如 Crusher 头部），已在对应怪物条目标出待核。',
    updated: '2026-12-22'
  },
  {
    id: 'toughness',
    type: 'codex', category: 'mech',
    name: '韧性',
    en: 'Toughness',
    aliases: ['Toughness', '灰盾'],
    badge: '韧',
    brief: '玩家血条上方的「灰盾」：优先吸收远程伤害，主要靠连携与击杀回复。',
    sections: [
      { h: '是什么', s: 0, p: '玩家角色的护盾层：独立于生命值，主要吸收远程伤害；韧性归零后伤害才会大量落到生命上。天赋里的「韧性 +X」「韧性恢复」「韧性减伤」都指它。' },
      { h: '怎么算', s: 0, p: '社区口径（随补丁有调整）：近战击杀回复约 5% 韧性（老兵更高）；处于队伍连携内每秒回复约 5 点，2 / 3 / 4 人连携按约 50% / 75% / 100% 生效；敌人近战对韧性有额外倍率（重锤兵类更高、瘟疫欧格林类极高），狙击手等单发高伤可以穿透 / 溢出到生命；霰弹类对韧性倍率也更高。' },
      { h: '哪些词条吃它', s: 0, p: '「韧性 +X%」「韧性恢复 +X%」「连携内韧性…」「近战击杀回复韧性」类天赋 / 祝福 / 圣物词条。' },
      { h: '易混与用法', s: 0, p: '韧性 ≠ 生命，但近战和高伤攻击会穿透 / 溢出——别以为灰盾满就安全。抱团站在连携里回韧性最快，落单时韧性只靠击杀与词条硬回。' }
    ],
    rel: ['suppression'],
    updates: [],
    sources: ['游戏内词条文案（韧性 / 连携）', 'kuli《Enemy Stats & Mechanics》社区指南（韧性倍率）', '社区整理（连携回复与击杀回韧）'],
    note: '回复量与敌人对韧性倍率为社区旧口径，随补丁有调整，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'armour-types',
    type: 'codex', category: 'mech',
    name: '护甲类型',
    en: 'Armour Types',
    aliases: ['Armour', '护甲', '硬壳甲', '防弹甲', '无甲', '不屈', '狂人', '感染', 'Carapace', 'Flak', 'Unyielding', 'Maniac', 'Infested', 'Unarmoured'],
    badge: '甲',
    brief: '游戏把敌人每个部位分成 6 类甲：无甲 / 感染 / 防弹甲 / 狂人 / 硬壳甲 / 不屈。',
    sections: [
      { h: '是什么', s: 0, p: '护甲类型决定武器打这个部位时的伤害修正。武器伤害表与「对 X 敌人伤害 +25%」类专长按这 6 类排列：无甲（Unarmoured）、感染（Infested）、防弹甲（Flak）、狂人（Maniac）、硬壳甲（Carapace）、不屈（Unyielding）。同一个敌人的不同部位可能属于不同类（经典例：重锤兵躯干是防弹甲、头部是硬壳甲）。' },
      { h: '怎么算', s: 0, p: '每把武器对每一类甲都有独立的伤害系数：系数越高越吃这把武器。词条「对硬壳甲敌人伤害 +25%」「对防弹甲敌人伤害 +25%」「对不屈敌人伤害 +25%」「对狂人 / 对感染 / 对无甲敌人伤害 +25%」只对对应甲生效。撕裂与脆弱作用在除无甲 / 感染外的护甲类型上。' },
      { h: '哪些词条吃它', s: 0, p: '专长列 6 类「对 X 敌人伤害」；祝福里的「撕裂 / 脆弱」；武器本身的护甲伤害修正（伤害表 6 列）。' },
      { h: '易混与用法', s: 0, p: '护甲类型 ≠ 敌人种类，也 ≠ 弱点：要按部位看。拿不准某个敌人是什么甲，看它的怪物条目「护甲与弱点」段；打不动先换武器或换部位，而不是硬堆伤害。中文译名沿用武器库伤害表命名（无甲 / 感染 / 防弹甲 / 狂人 / 硬壳甲 / 不屈），英文见括号。' }
    ],
    rel: ['rending', 'brittleness', 'weakspot'],
    updates: [],
    sources: ['data/weapon-details.js meta（Darktide_Weapons_Database 1.13.4 伤害表口径）', 'GamesLantern 敌人页（分部位护甲）', '游戏内专长文案（对 X 敌人伤害）'],
    note: '分部位护甲以社区数据整理，随补丁变动；个别敌人部位口径待核对，已写在怪物条目里。',
    updated: '2026-12-22'
  },
  {
    id: 'push',
    type: 'codex', category: 'mech',
    name: '推击',
    en: 'Push',
    aliases: ['Push', '推', '推击力度', '盾击'],
    badge: '推',
    brief: '格挡 / 防御时的主动推人动作：造成一次特殊踉跄，还能打开盾卫的正面防御。',
    sections: [
      { h: '是什么', s: 0, p: '按住格挡 / 防御时使出的推开动作：把面前的敌人推开并施加一次踉跄。它是近战唯一的无伤害控制。' },
      { h: '怎么算', s: 0, p: '推击造成的踉跄不吃武器的全部冲击——社区口径是只按 50% 的踉跄削减计算（更容易推进踉跄）；部分武器与天赋提高推击力度 / 推开距离。推击对盾卫的盾有效：可以把盾打开，制造输出窗口；也能把自爆者推离队伍。' },
      { h: '哪些词条吃它', s: 0, p: '「推击」「推击后…」「格挡推击」「推击力度 +X%」类天赋 / 祝福；盾卫、自爆者条目里的应对手段。' },
      { h: '易混与用法', s: 0, p: '推击 ≠ 格挡（格挡是按住防御，推击是防御时的主动动作）。被围住时推开解围；打盾卫时正面推盾 / 绕后，比硬灌伤害省资源。' }
    ],
    rel: ['stagger', 'stagger-pool'],
    updates: [],
    sources: ['游戏内词条文案（推击）', 'kuli《Enemy Stats & Mechanics》社区指南（推击按 50% 削减计算）', 'GamesLantern 敌人页（盾卫盾牌判定）'],
    note: '推击对踉跄的削减口径为社区整理，随补丁变动，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'bleed',
    type: 'codex', category: 'mech',
    name: '流血',
    en: 'Bleed',
    aliases: ['Bleed', '出血', '流血层数'],
    badge: '血',
    brief: '持续伤害状态：按层数随时间跳伤害；不是撕裂，也不是瞬间爆发。',
    sections: [
      { h: '是什么', s: 0, p: '给敌人叠加的持续伤害（DoT）：每层按秒结算伤害，叠层越多总伤害越高。词条里的「暴击流血」「流血 +X%」「流血层数」都是它。' },
      { h: '怎么算', s: 0, p: '按层数累积、按时间跳伤害，单层伤害与层数上限由武器 / 祝福 / 补丁决定；不同来源的流血独立结算还是叠加，规则随版本变动，本站不抄具体每跳数值。' },
      { h: '哪些词条吃它', s: 0, p: '「暴击流血」「流血 +X%」「流血层数」「对被流血敌人…」类天赋 / 祝福；链锯剑、小刀、锯齿类武器常见。' },
      { h: '易混与用法', s: 0, p: '流血 ≠ 撕裂（撕裂是打甲修正）。流血适合打肉厚但甲不高的目标；打硬壳甲别指望流血，先上撕裂 / 脆弱。' }
    ],
    rel: ['rending', 'weakspot'],
    updates: [],
    sources: ['游戏内词条文案（暴击流血等）', '游戏内圣所祝福池（weapon-details.js，T4）'],
    note: '每层伤害与层数上限随补丁变动，本站不写具体数值，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'execution',
    type: 'codex', category: 'mech',
    name: '处决',
    en: 'Execution',
    aliases: ['Execution', '处决伤害'],
    badge: '决',
    brief: '数据里的「处决」祝福 = 对踉跄状态敌人的额外伤害（+20%），不是斩杀。',
    sections: [
      { h: '是什么', s: 0, p: '武器祝福「处决（EXECUTION）」的中文名：对处于踉跄状态的敌人伤害 +20%。它不是「对低血量敌人斩杀」，游戏里也没有处决动作。' },
      { h: '怎么算', s: 0, p: '独立的一个增伤乘区，只在目标处于踉跄状态时生效；与「机会主义者（对踉跄敌人近战撕裂 +25%）」同时存在时，一个加伤害、一个加撕裂，各算各的。' },
      { h: '哪些词条吃它', s: 0, p: '祝福「处决」及同类「对踉跄敌人伤害 +X%」；天赋里对失衡 / 踉跄敌人的增伤。配合高冲击武器、推击或队友的控制先把敌人打踉跄。' },
      { h: '易混与用法', s: 0, p: '处决 ≠ 斩杀 ≠ 踉跄。它是「踉跄的兑现器」：先看队伍里谁能稳定打出踉跄（高冲击重击、爆炸、推击），再决定这把武器要不要带处决。' }
    ],
    rel: ['stagger', 'impact', 'stagger-pool'],
    updates: [],
    sources: ['游戏内祝福文案（处决：对踉跄敌人伤害 +20%）', '武器库祝福池（weapon-details.js）'],
    note: '祝福效果文本以游戏内为准，数值随补丁变动。',
    updated: '2026-12-22'
  },
  {
    id: 'dodge',
    type: 'codex', category: 'mech',
    name: '闪避',
    en: 'Dodge',
    aliases: ['Dodge', '闪避次数', '无敌帧'],
    badge: '闪',
    brief: '向侧 / 后闪身躲攻击的主动防御，带短暂无敌帧，消耗闪避次数。',
    sections: [
      { h: '是什么', s: 0, p: '移动方向键 + 闪避键的侧移 / 后撤步，闪避瞬间有无敌帧（i-frames），可躲开近战挥击与远程弹道。' },
      { h: '怎么算', s: 0, p: '武器有闪避次数上限（武器库里逐把标出，常见 2–5 次），连续闪避会逐次缩短距离，停手后恢复次数；词条可加「闪避距离 +X%」「闪避次数 +1」「闪避后…」。' },
      { h: '哪些词条吃它', s: 0, p: '「闪避距离」「闪避次数」「完美闪避」「闪避后增伤 / 回韧」类天赋 / 祝福。' },
      { h: '易混与用法', s: 0, p: '闪避 ≠ 格挡（格挡要正面朝向且消耗体力 / 盾），也 ≠ 冲刺。被大量近战围住时别乱连闪：把次数用完就没有无敌帧了。' }
    ],
    rel: ['toughness', 'push'],
    updates: [],
    sources: ['游戏内闪避上限（武器库 weapon-library.js）', '游戏内词条文案（闪避距离 / 闪避次数）'],
    note: '无敌帧、次数恢复与距离的具体数值随补丁与武器变动，详见武器库「闪避上限」，待游戏内校核。',
    updated: '2026-12-22'
  },
  {
    id: 'heavy-charged',
    type: 'codex', category: 'mech',
    name: '蓄力与重击',
    en: 'Charged & Heavy Attacks',
    aliases: ['Heavy Attack', 'Charged', '重击', '蓄力攻击', '蓄力时间'],
    badge: '蓄',
    brief: '近战的两类特殊攻击：重击是重挥，蓄力是按住蓄力键的动作（雷锤、动力武器充能等）；数值词条分开算。',
    sections: [
      { h: '是什么', s: 0, p: '重击（Heavy Attack）：连段里伤害 / 冲击 / 劈裂更高的重挥；蓄力（Charged）：按住蓄力键的动作（如雷锤充能、动力拳套蓄力、灵能武器蓄力）。部分武器的蓄力同时是重击（按住打出的重击即蓄力重击）。' },
      { h: '怎么算', s: 0, p: '重击通常有独立的重击倍率与更高的冲击、劈裂；蓄力有蓄力时间，期间移动变慢，蓄满后命中附带额外效果（雷锤的爆炸、动力武器的穿甲）。两类攻击分别吃「重击伤害 +X%」与「蓄力攻击…」词条，不能互相当作。' },
      { h: '哪些词条吃它', s: 0, p: '「重击伤害 +X%」「重击冲击 +X%」「蓄力时间 −X%」「蓄力攻击…」「重击命中…」类天赋 / 祝福。' },
      { h: '易混与用法', s: 0, p: '看词条时先确认写的是「重击」还是「蓄力」——很多武器两者是同一招，但不是全部。重击起手慢但冲击高，是对付精英 / Boss 的踉跄与爆发来源；蓄力类武器（雷锤等）是少数能打断大块头的重击。' }
    ],
    rel: ['impact', 'stagger', 'cleave'],
    updates: [],
    sources: ['游戏内词条文案（重击 / 蓄力）', '1.14 完整天赋树节点摘要（trees.js）'],
    note: '具体武器的重击 / 蓄力动作以武器库与天赋树内为准。',
    updated: '2026-12-22'
  }
);
