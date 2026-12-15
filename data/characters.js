/* 人物。字段含义见 data/schema.js；条目级剧透等级由各段 s 推导。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [] };

window.DB.characters.push(
  {
    id: 'grendyl',
    type: 'npc',
    name: '格伦迪尔',
    en: 'Inquisitor Grendyl',
    aliases: ['审判官格伦迪尔', 'Grendyl'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '审判官',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['异端审判庭', '审判官', '哀星号', 'Wyrmwood'],
    brief: '从未以真身露面的异端审判官，用一艘私掠船和一群囚犯清剿特提恩。',
    sections: [
      { h: '身份与露面', s: 0, p: '异端审判庭审判官，特提恩行动的最高负责人。真身始终不公开，与废弃者的唯一接触是一具带全息投影的伺服颅骨：影像与声音会在男、女甚至欧格林形象之间切换。' },
      { h: '目标', s: 1, p: '公开目标是清剿特提恩下层的纳垢腐化，并清除与之勾结的亚托玛贵族。除此之外，他对行星上的黎曼·鲁斯坦克生产线，以及纳垢各种「神疫」的样本有超出常规的兴趣。' },
      { h: 'Wyrmwood 线人网', s: 0, p: '在亚托玛与莫比亚域维持一张代号 Wyrmwood 的线人网，成员匿名潜伏，负责刺探异端与物色可用之人。告诫会的存在最早就是由其中一名线人上报的。' }
    ],
    relations: [
      { id: 'rannick', label: '副手' },
      { id: 'zola', label: '核心副手' },
      { id: 'brahms', label: '盟友 / 舰长' },
      { id: 'hadron', label: '采样协作' },
      { id: 'wolfer', label: '清剿目标' }
    ],
    missions: [],
    updates: ['launch', 'grim-protocols'],
    sources: ['游戏内任务简报与台词', 'Fatshark 官方公告', 'Lexicanum / Fandom（线索）'],
    note: '性别与外貌在设定上刻意不明确，不作推断。',
    updated: '2026-12-14'
  },
  {
    id: 'rannick',
    type: 'npc',
    name: '伊文·兰尼克',
    en: 'Interrogator Iven Rannick',
    aliases: ['兰尼克', 'Rannick'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '拷问官',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['拷问官', '内鬼清查', '战帮'],
    brief: '格伦迪尔的右手，带战帮来到莫比亚域的人，也是清查舰上内鬼的主审。',
    sections: [
      { h: '职责', s: 0, p: '审判庭拷问官，格伦迪尔最信任的副手之一，率战帮进驻莫比亚域。本体战役中主导舰上内鬼的排查，最终揪出并处决叛徒，同时负责评估玩家角色是否值得正式接纳。' },
      { h: '风格', s: 0, p: '与佐拉的招募路线互补：佐拉负责把人拉进来，兰尼克负责判断这个人能不能留下。' }
    ],
    relations: [
      { id: 'grendyl', label: '上级' },
      { id: 'zola', label: '同僚' },
      { id: 'morrow', label: '同僚' }
    ],
    missions: [],
    updates: ['launch', 'path-of-redemption'],
    sources: ['游戏内台词与任务简报', 'Fatshark 官方公告'],
    updated: '2026-12-14'
  },
  {
    id: 'zola',
    type: 'npc',
    name: '奥古斯汀·佐拉',
    en: 'Explicator Orgustine Zola',
    aliases: ['佐拉', 'Zola', '阐释官'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '刑讯者',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['刑讯者', '废弃者招募', '坦瑞德堡号'],
    brief: '在坦瑞德堡号上被玩家救下的刑讯者，也是把废弃者拉进审判庭的人。',
    sections: [
      { h: '登场', s: 0, p: '莫比亚第六团劫持坦瑞德堡号时，玩家角色在混乱中救出佐拉。她随后以免除死刑为条件，将玩家征召进格伦迪尔的战帮——这是整条主线成立的前提。' },
      { h: '职责', s: 0, p: '刑讯者负责解读审判庭的意志并转化为行动：招募、简报、在战帮与审判官之间传话。' }
    ],
    relations: [
      { id: 'grendyl', label: '上级' },
      { id: 'rannick', label: '同僚' },
      { id: 'brahms', label: '同舰' }
    ],
    missions: [],
    updates: ['launch', 'path-of-redemption'],
    sources: ['游戏内开场与任务简报', 'Fatshark 官方公告'],
    note: '部分 Wiki 同时把兰尼克与佐拉写作「second-in-command」，口径冲突；本站表述为「核心副手」，不分正副。',
    updated: '2026-12-14'
  },
  {
    id: 'brahms',
    type: 'npc',
    name: '埃莫拉·布拉姆斯',
    en: 'Shipmistress Emora Brahms',
    aliases: ['布拉姆斯', 'Brahms', '舰长'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '舰长 / 私掠船主',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['私掠船', '哀星号', '舰长'],
    brief: '哀星号的船主，把船借给审判庭，也随时准备在还清人情后离开。',
    sections: [
      { h: '身份', s: 0, p: '私掠船（Rogue Trader）船长，哀星号的主人。船是一艘改造过的火焰风暴级护卫舰，作为格伦迪尔战帮的移动总部停留在这颗行星轨道上。' },
      { h: '立场', s: 1, p: '与格伦迪尔关系近乎朋友，但对审判庭的算计保持警惕。她愿意留到特提恩的腐化被清除为止，同时也清楚自己并不真正属于这个机构。' }
    ],
    relations: [
      { id: 'grendyl', label: '盟友' },
      { id: 'masozi', label: '舰上飞行官' },
      { id: 'morrow', label: '同舰' }
    ],
    missions: [],
    updates: ['launch', 'no-mans-land'],
    sources: ['游戏内台词', 'Fatshark 官方公告'],
    updated: '2026-12-14'
  },
  {
    id: 'morrow',
    type: 'npc',
    name: '文森特·莫罗',
    en: 'Sergeant-Major Vincent Morrow',
    aliases: ['莫罗', 'Morrow', '军士长'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '军士长',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['哈米吉多顿老兵', '后勤', '任务简报'],
    brief: '哈米吉多顿出身的老兵军士长，管战帮的兵员、装备与简报，说话不留情面。',
    sections: [
      { h: '背景', s: 0, p: '帝国卫队出身，来自哈米吉多顿，是战帮中少数打过大规模战争的人。负责战帮的军事后勤与任务简报，也是玩家最常听到的任务指导者之一。' },
      { h: '性格', s: 0, p: '对「废弃者」的态度是实用主义的：不指望他们活着，但会把该给的情报和装备给足。' }
    ],
    relations: [
      { id: 'grendyl', label: '上级' },
      { id: 'brahms', label: '同舰' },
      { id: 'hadron', label: '同僚' }
    ],
    missions: [],
    updates: ['launch', 'bound-by-duty', 'beyond-the-hive'],
    sources: ['游戏内任务简报与台词', 'Fatshark 官方公告'],
    updated: '2026-12-14'
  },
  {
    id: 'hadron',
    type: 'npc',
    name: '海德昂 Ω-7-7',
    en: 'Hadron Omega-7-7',
    aliases: ['海德昂', 'Hadron', '技术考古学家', '哈德隆'],
    camp: 'ordo',
    faction: 'mechanicus',
    role: '技术考古学家',
    badge: '机',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['机械神教', '采样', 'auspex'],
    brief: '机械教技术考古学家：把队伍在特提恩扫到的瘟疫数据传回生物贤者手中。',
    sections: [
      { h: '职责', s: 0, p: '来自机械神教的技术考古学家，负责用 auspex 扫描采集特提恩下层的纳垢瘟疫样本，数据上传伺服颅骨后转交生物贤者研究。这是格伦迪尔对「神疫」兴趣的技术落点。' },
      { h: '语气', s: 0, p: '典型的机械教腔调：对肉体的轻蔑与对数据的虔诚同时在线，也是舰上装备与祝福系统的接口人物。' }
    ],
    relations: [
      { id: 'grendyl', label: '服务于其行动' },
      { id: 'morrow', label: '同僚' }
    ],
    missions: ['atelium-foundryplex'],
    updates: ['launch', 'secrets-of-machine-god'],
    sources: ['游戏内台词', 'Fatshark 官方公告'],
    updated: '2026-12-14'
  },
  {
    id: 'melk',
    type: 'npc',
    name: '达里乌斯·梅尔克',
    en: 'Sire Darius Melk',
    aliases: ['梅尔克', 'Melk', 'Requisitorium'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '军械商',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['军械', '契约', 'Requisitorium'],
    brief: '在舰上主持军械兑换的商人，用契约和赏金把好枪交到废弃者手里。',
    sections: [
      { h: '职责', s: 0, p: '负责舰上的军械兑换（Requisitorium），以完成契约换取装备的机制背后的人物。玩家拿到的许多高品质武器都经他之手。' }
    ],
    relations: [
      { id: 'brunt', label: '同僚' },
      { id: 'morrow', label: '同舰' }
    ],
    missions: [],
    updates: ['launch', 'unlocked-and-loaded'],
    sources: ['游戏内界面与台词', 'Fatshark 公告'],
    updated: '2026-12-14'
  },
  {
    id: 'brunt',
    type: 'npc',
    name: '格里·「布鲁特」·切尔尼克',
    en: 'Quartermaster Gurry "Brunt" Cernik',
    aliases: ['布鲁特', 'Brunt', '军需官'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '军需官',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['军械库', '补给', '商店'],
    brief: '舰上的军需官，军械库的柜台后面永远是他。',
    sections: [
      { h: '职责', s: 0, p: '军需官，负责舰上军械库的武器与饰品供应，是玩家装备循环的日常接口。' }
    ],
    relations: [
      { id: 'melk', label: '同僚' },
      { id: 'morrow', label: '同舰' }
    ],
    missions: [],
    updates: ['launch', 'unlocked-and-loaded'],
    sources: ['游戏内界面与台词'],
    updated: '2026-12-14'
  },
  {
    id: 'sefoni',
    type: 'npc',
    name: '塞弗妮',
    en: 'Sefoni',
    aliases: ['Sefoni', '灵能者'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '受监管灵能者',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['灵能者', '灵能室', '亚空间'],
    brief: '舰上的受监管灵能者，灵能试炼与亚空间侧的门都由她看守。',
    sections: [
      { h: '职责', s: 0, p: '受监管灵能者（Sanctioned Psyker），在舰上负责灵能相关的试炼与训练。灵能职业的叙事与「噩梦与幻象」这类亚空间题材版本，都要经过她这一层。' }
    ],
    relations: [
      { id: 'grendyl', label: '战帮成员' },
      { id: 'rannick', label: '同舰' }
    ],
    missions: [],
    updates: ['launch', 'nightmares-and-visions'],
    sources: ['游戏内台词', 'Fatshark 官方公告'],
    updated: '2026-12-14'
  },
  {
    id: 'masozi',
    type: 'npc',
    name: '吉莉娅·马佐齐',
    en: 'Flight Lieutenant Gilia Masozi',
    aliases: ['马佐齐', 'Masozi', '飞行中尉', '马索齐'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '飞行中尉 / 驾驶员',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['飞行', '运输机', '投送'],
    brief: '把废弃者丢进特提恩、再（有时）接回来的飞行员。',
    sections: [
      { h: '职责', s: 0, p: '哀星号的飞行中尉，负责把作战小队投送到行星表面并撤离。她的台词是玩家每次出勤的开场白。' }
    ],
    relations: [
      { id: 'brahms', label: '舰上同僚' },
      { id: 'morrow', label: '协同投送' }
    ],
    missions: [],
    updates: ['launch', 'beyond-the-hive'],
    sources: ['游戏内台词'],
    updated: '2026-12-14'
  },
  {
    id: 'wolfer',
    type: 'enemy-leader',
    name: '比隆·沃尔弗',
    en: 'Captain Biron Wolfer',
    aliases: ['沃尔弗', 'Wolfer', '第六团指挥官'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: '叛军指挥官',
    badge: '六',
    status: 'escaped',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['莫比亚第六团', '叛军', '主线反派'],
    brief: '莫比亚第六团的指挥官，在坦瑞德堡号被劫走，从此成为整条主线的对手。',
    sections: [
      { h: '叛变', s: 0, p: '莫比亚第六团回防特提恩后倒向混沌，随之爆发「行走痘疫」。沃尔弗作为团长被押上坦瑞德堡号，途中被部下劫船救走。' },
      { h: '手段', s: 1, p: '以特提恩的街区与人口为战场，用瘟疫、兴奋剂与教派网络扩散腐化；其心腹卡纳克双胞胎负责最脏的活。' },
      { h: '状态', s: 1, p: '官方叙事中未确认其死亡。战役击败的是他的心腹与部下，沃尔弗本人在逃，仍是后续版本的悬案。' }
    ],
    relations: [
      { id: 'grendyl', label: '追捕者' },
      { id: 'karnak-twins', label: '心腹' }
    ],
    missions: [],
    updates: ['launch', 'traitor-curse', 'battle-for-tertium'],
    sources: ['游戏内开场与过场', 'Fatshark 官方公告'],
    note: 'status 记为 escaped：官方未给出死亡确认，勿按「已击杀」处理。',
    updated: '2026-12-14'
  },
  {
    id: 'karnak-twins',
    type: 'boss',
    name: '卡纳克双胞胎',
    en: 'The Karnak Twins',
    aliases: ['卡纳克双子', 'Karnak Twins', '双胞胎'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: 'Boss / 沃尔弗心腹',
    badge: '六',
    status: 'dead',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['Boss', '莫比亚第六团', 'Orthus'],
    brief: '沃尔弗的两名心腹，本体战役的终局对手，后来被单独做成 Boss 关卡。',
    sections: [
      { h: '定位', s: 1, p: '莫比亚第六团中最危险的两名战力，替沃尔弗执行关键行动。本体战役终局被玩家击杀，是主线第一阶段的收束。' },
      { h: 'Orthus 攻势', s: 1, p: '2023 年 12 月的「Orthus 攻势」把这场战斗独立成专属 Boss 任务，可重复挑战。剧情状态仍按战役结果记为已死亡。' }
    ],
    relations: [
      { id: 'wolfer', label: '效忠' },
      { id: 'grendyl', label: '被其战帮击杀' }
    ],
    missions: ['orthus-offensive'],
    updates: ['launch', 'orthus-offensive'],
    sources: ['游戏内战役与 Boss 任务', 'Fatshark 官方公告（2023-12）'],
    note: '两名个体的具体名字待逐条核实，暂以一个条目收录。',
    updated: '2026-12-14'
  },
  {
    id: 'kharib',
    type: 'npc',
    name: '卡里布',
    en: 'Magos Biologis Kharib',
    aliases: ['卡里布', 'Kharib', '生物贤者'],
    camp: 'ordo',
    faction: 'mechanicus',
    role: '生物贤者',
    badge: '机',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['机械教', '生物贤者', '瘟疫研究'],
    brief: '机械教的生物贤者，纳垢瘟疫样本分析的接收端之一。',
    sections: [
      { h: '身份', s: 0, p: '机械教生物研究分支的贤者（Magos Biologis），列于格伦迪尔随从名单。战帮在特提恩采集的瘟疫样本，经海德昂上传后转交给生物贤者研究。' }
    ],
    relations: [
      { id: 'hadron', label: '采样上游' },
      { id: 'grendyl', label: '随从' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['Lexicanum（随从名单）', '游戏内台词'],
    note: '是否即接收海德昂样本的那位贤者，官方未点名，待核。',
    updated: '2026-12-14'
  },
  {
    id: 'krall',
    type: 'npc',
    name: '奥斯卡·克拉尔',
    en: 'Barber-Chiurgeon Oska Krall',
    aliases: ['克拉尔', 'Krall', '理发医师'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '理发医师',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['理发医师', '外观定制', '舰上服务'],
    brief: '舰上的理发—外科医师，负责把废弃者收拾得像审判庭的人。',
    sections: [
      { h: '职责', s: 0, p: '理发医师（Barber-Chiurgeon）是帝国舰船上兼顾仪容与外科手术的岗位。游戏内承担角色外观定制的服务接口。' }
    ],
    relations: [
      { id: 'morrow', label: '同舰' },
      { id: 'grendyl', label: '随从' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['Lexicanum（随从名单）', '游戏内服务界面'],
    updated: '2026-12-14'
  },
  {
    id: 'prine',
    type: 'npc',
    name: '赫斯提亚·普莱恩',
    en: 'Sister Hestia Prine',
    aliases: ['普莱恩', 'Prine', '修女'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '修女',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['修女', '国教', '随从'],
    brief: '随从名单中的修女，代表国教在审判庭行动里的存在。',
    sections: [
      { h: '身份', s: 0, p: '列于格伦迪尔随从名单的修女（Sister），头衔指向国教/修女会背景。具体职能与所属修会未在官方资料中展开。' }
    ],
    relations: [
      { id: 'grendyl', label: '随从' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['Lexicanum（随从名单）'],
    note: '职能细节待核：公示资料只有头衔，不推断其修会归属。',
    updated: '2026-12-14'
  },
  {
    id: 'borovitch',
    type: 'npc',
    name: '博罗维奇',
    en: 'Flight Lieutenant Borovitch',
    aliases: ['博罗维奇', 'Borovitch', '飞行中尉'],
    camp: 'ordo',
    faction: 'mourningstar',
    role: '飞行中尉',
    badge: '舰',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['飞行', '机组', '投送'],
    brief: '与马佐齐同列的飞行中尉，哀星号机组的一员。',
    sections: [
      { h: '身份', s: 0, p: '列于格伦迪尔随从名单的飞行中尉，与吉莉娅·马佐齐同为舰上飞行机组。具体执飞记录较少，属于背景层人物。' }
    ],
    relations: [
      { id: 'masozi', label: '同机组' },
      { id: 'brahms', label: '舰上同僚' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['Lexicanum（随从名单）'],
    updated: '2026-12-14'
  },
  {
    id: 'inigo',
    type: 'npc',
    name: '卡特里昂·伊尼戈',
    en: 'Interrogator Procastor Catrion Inigo',
    aliases: ['伊尼戈', 'Inigo', '拷问官'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '拷问官',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['拷问官', '审判庭', '随从'],
    brief: '被记为格伦迪尔最信任的拷问官之一，与兰尼克同列。',
    sections: [
      { h: '身份', s: 0, p: '拷问官，Lexicanum 将其列为格伦迪尔最信任的拷问官之一。与兰尼克同属审判庭中层，戏份集中在任务前后的文本层。' }
    ],
    relations: [
      { id: 'grendyl', label: '上级' },
      { id: 'rannick', label: '同僚' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['Lexicanum（随从名单）'],
    note: '中文译名未见于官方，按通行音译，待官方中文版核对。',
    updated: '2026-12-14'
  }
);
