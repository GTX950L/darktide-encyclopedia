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
      { id: 'morrow', label: '同僚' },
      { id: 'prine', label: '门生' }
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
      { id: 'brahms', label: '同舰' },
      { id: 'prine', label: '旧识' }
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
      { h: '立场', s: 1, p: '与格伦迪尔关系近乎朋友，但对审判庭的算计保持警惕。她愿意留到特提恩的腐化被清除为止，同时也清楚自己并不真正属于这个机构。' },
      { h: '受诅咒的深处', s: 1, p: '「受诅咒的深处」战役第二关 Lords and Lies 里，曼格林·马格莱夫爵士登舰，在旁「喝茶旁观」普莱恩的巡逻；他喝下布拉姆斯递来的茶后当场毒发身亡——下毒者是她，哈洛薇特把命案压成「失踪」，普莱恩因此脱身，也被她攥住了把柄。（社区整理，原句待核）' }
    ],
    relations: [
      { id: 'grendyl', label: '盟友' },
      { id: 'masozi', label: '舰上飞行官' },
      { id: 'morrow', label: '同舰' },
      { id: 'prine', label: '毒茶事件后庇护' }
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
    missions: ['clandestium-gloriana'],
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
      { id: 'morrow', label: '同舰' },
      { id: 'prine', label: '舰上同僚' }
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
      { h: '职责', s: 0, p: '军需官，负责舰上军械库的武器与饰品供应，是玩家装备循环的日常接口。' },
      { h: '泄洪道', s: 1, p: '「受诅咒的深处」终章 Honour among Thieves：褴褛王想拿普莱恩的秘密要挟，普莱恩叫他去「请」人——他潜进褴褛王的藏身处，把这名水帮首领制住，逼其配合审判庭。（社区整理，原句待核）' }
    ],
    relations: [
      { id: 'melk', label: '同僚' },
      { id: 'morrow', label: '同舰' },
      { id: 'prine', label: '泄洪道差遣' }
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
    aliases: ['卡纳克双子', 'Karnak Twins', '双胞胎', '罗丁与琳达'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: 'Boss / 沃尔弗心腹',
    badge: '六',
    status: 'unknown',
    firstSeen: { update: 'orthus-offensive', date: '2023-12-13' },
    tags: ['Boss', '莫比亚第六团', 'Orthus'],
    brief: '沃尔弗的两名心腹——罗丁与琳达，「Orthus 攻势」的专属 Boss；罗丁后来以「腐朽先知」复活回归。',
    sections: [
      { h: '身份', s: 0, p: '莫比亚第六团的高级副官、沃尔弗的心腹，出身特提恩上巢的卡纳克家族——罗丁与琳达这对双胞胎。两人分别收录在「罗丁·卡纳克」「琳达·卡纳克」。' },
      { h: 'Orthus 攻势', s: 1, p: '「Orthus 攻势」的专属 Boss 任务：佐拉未经批准派队去抓活口，兰尼克当场要求撤回并解除她的指挥；任务是先后与两人交手。两人战败，但随后被劝诫会的仪式染指。' },
      { h: '之后', s: 1, p: '「黑暗圣餐」的仪式让罗丁复活（仪式只被半途打断）；「受诅咒的深处」里，罗丁以「腐朽先知」身份成为泄洪道终点 Boss。琳达的后续下落官方未交代，此处记为未知。' }
    ],
    relations: [
      { id: 'rodin-karnak', label: '罗丁' },
      { id: 'rinda-karnak', label: '琳达' },
      { id: 'wolfer', label: '效忠' }
    ],
    missions: ['orthus-offensive'],
    updates: ['orthus-offensive', 'grim-protocols', 'depths-of-the-damned'],
    sources: ['Fatshark 官方公告（Orthus Offensive / Prophet of Decay 开发者日志）', '游戏内任务台词'],
    note: '合并条目，方便从「双胞胎」一次看完；两人个体见罗丁·卡纳克、琳达·卡纳克。',
    updated: '2026-12-15'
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
    aliases: ['普莱恩', 'Prine', '修女', '赫斯提亚'],
    camp: 'ordo',
    faction: 'inquisition',
    role: '修女',
    badge: '审',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['修女', '国教', '随从', '赎罪圣所'],
    brief: '哀星号赎罪圣所的圣梅塞利纳修女：记录废弃者的苦修（Penance）与成就，也在任务中为他们布道。',
    sections: [
      { h: '身份', s: 0, p: '赫斯提亚·普莱恩（Hestia Prine），来自圣克鲁西斯（Holy Crucis）圣梅塞利纳圣殿（Templum of Saint Messelina）的国教修女，随行带来四名圣殿侍从（Templum Officiates）；列于格伦迪尔随从名单，是审判庭战帮里的国教代表。官方短篇《Into the Shadows》写她经十六周航程抵舰，在圣梅塞利纳圣殿的回廊受训为演说者、诵读者与礼拜领祷人，不持武器，来此只为见证苦修、以言辞鼓舞士气。' },
      { h: '赎罪圣所', s: 0, p: '在哀星号主持赎罪圣所（Shrine Penitentax）：记录废弃者的苦修（Penance，成就式挑战）与功业，发放苦修奖励与「赫斯提亚的祝福」（Hestia\'s Blessings）；「救赎之路」版本把苦修系统扩写为叙事与奖励双轨。' },
      { h: '在任务中', s: 0, p: '不是一线战士，而是战帮的信仰引导者：以 vox 为打击小队布道、激励士气。Hab Dreyko 任务里她为被遗弃的居民请命、指挥投放「净洗药膏」；Enclavum Baross 一路为小队指路，并公开贬斥背叛康索拉将军的恩尼克·巴洛斯。' },
      { h: '斩首远征与赎罪日', s: 0, p: 'SKULLS 2024 的「Hestia\'s Decollation Crusade 斩首远征」由她发起：以圣梅塞利纳斩下布朗克斯卫星腐化统治者头颅的「断头日」（Severance Day）为名，动员玩家靠爆头 / 斩首得分；这是游戏第一个限时活动（pilot），原定一周，后延长并追加两档奖励。「赎罪日」（The Day of Atonement）时她署名发信：贫民区被追回的口粮疑似污染，号召在圣梅塞利纳祭坛前祈祷、搜集圣髑。' },
      { h: '受诅咒的深处', s: 1, p: '「受诅咒的深处」的迷你战役（Terrors of the Deep）三关是她的主线：Noble Prerogative 由梅尔克打头，查巴奎特家族的货场列车，据社区整理此后小队改向她汇报；Lords and Lies 她带队巡逻巴洛斯飞地，曼格林·马格莱夫爵士当面指控她经手的行动屡坏其好事、并威胁揭穿她的真实出身，随即喝下舰长布拉姆斯递来的茶毒发身亡——下毒的是布拉姆斯，哈洛薇特把命案压成「失踪」，普莱恩脱身；Honour among Thieves 里褴褛王想拿她的秘密要挟，被她叫军需官布鲁特制服，她随后摊牌：自己生来就是马格莱夫家族的人，「赫斯提亚·普莱恩」是入修会时取的名字。' },
      { h: '身份与动机', s: 1, p: '马格莱夫家族（House Margrave）自 M36 起世袭莫比亚域的领主之位（Lord Moebian），现任家主是 Lord Constance Margrave。官方短篇《Into the Shadows》里，她直言「马格莱夫领主不比任何被他踩在脚下的贵族更好……特提姆必须被清洗」；她对玩家的问候语也警告「马格莱夫领主不是你的朋友」。她与现任家主不同路：回特提姆是为了铲除自家眼皮底下的腐败（清腐派：借控制水帮换取家族的效忠、逼水帮放缓对下巢的压榨），还是盯上了家主之位（夺位派），现有整理互相矛盾，官方未明说，两种都只作待核解读。' }
    ],
    relations: [
      { id: 'grendyl', label: '随从' },
      { id: 'rannick', label: '导师' },
      { id: 'melk', label: '舰上同僚' },
      { id: 'zola', label: '旧识' },
      { id: 'brahms', label: '庇护 / 把柄' },
      { id: 'hallowette', label: '命案善后' },
      { id: 'brunt', label: '泄洪道差遣' },
      { id: 'ragged-king', label: '泄洪道内共同支援' },
      { id: 'sister-superior', label: '同属修会' }
    ],
    missions: ['hab-dreyko', 'enclavum-baross', 'lords-and-lies', 'honour-among-thieves'],
    updates: ['launch', 'path-of-redemption', 'decollation-crusade', 'day-of-atonement', 'depths-of-the-damned', 'sister-novitiate'],
    sources: ['游戏内赎罪圣所与信任 1 对白', 'Fandom Darktide Wiki（Hestia Prine / Terror in the Depths）', '官方短篇《Into the Shadows》；Fatshark 公告；社区战役整理（1d6chan、Steam、JoPlaysGames）'],
    note: '她负责的是哀星号赎罪圣所的苦修（Penance）系统，与可玩职业「见习修女」（Sister Novitiate）不是同一概念。「受诅咒的深处」三关的细节（指控、毒茶、身份独白）主要来自社区整理（1d6chan、Steam 讨论、JoPlaysGames 视频转述），原句待游戏内文本复核；毒死曼格林的是舰长布拉姆斯，不是普莱恩。',
    updated: '2026-12-18'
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
  },
  {
    id: 'hallowette',
    type: 'npc',
    name: '艾丽斯·哈洛薇特',
    en: 'Commodore Alice Hallowette',
    aliases: ['哈洛薇特', 'Hallowette', 'Lady Alice', '艾丽斯夫人'],
    camp: 'civil',
    faction: 'mourningstar',
    role: '准将 / 管事',
    badge: '准',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['哀星号', '舰上交易', 'Commodore\'s Vestures'],
    brief: '哀星号的准将、舰上高级货与「特殊订单」的实际经手人；和莫罗互相使绊。',
    sections: [
      { h: '身份', s: 0, p: '被称为「准将」（Commodore）与「艾丽斯夫人」；掌管舰上的高级货轮换（Commodore\'s Vestures），也替人倒腾「特殊订单」。' },
      { h: '舰上关系', s: 1, p: '与莫罗长期互相嘲讽：她嫌莫罗的人挡了生意、乱扣她的货，莫罗嫌她抬价、倒卖军需；布拉姆斯会敲打她别忘了管事职责。对佐拉则是生意伙伴：给废弃者做额外训练，条件是「只要 Aquila 还在流动」。' },
      { h: '受诅咒的深处', s: 1, p: '据社区整理，曼格林·马格莱夫爵士在舰上中毒身亡后，是她把命案压成「失踪」，替布拉姆斯与普莱恩善后。' }
    ],
    relations: [
      { id: 'brahms', label: '上级' },
      { id: 'morrow', label: '冲突' },
      { id: 'zola', label: '生意伙伴' },
      { id: 'prine', label: '命案善后' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['游戏内舰上对话', 'Fandom（Sergeant Major Morrow / Explicator Zola 条目）', 'B 站《人物志：军士长莫罗》'],
    updated: '2026-12-15'
  },
  {
    id: 'dukane',
    type: 'npc',
    name: '达琳达·杜坎',
    en: 'Commissar Darinda Dukane',
    aliases: ['杜坎', '杜坎政委', 'Dukane', 'Commissar Dukane'],
    camp: 'ordo',
    faction: 'moebian-53rd',
    role: '政委',
    badge: '政',
    status: 'active',
    firstSeen: { update: 'grim-protocols', date: '2024-12-03' },
    tags: ['第53团', '政委', 'Havoc'],
    brief: '莫比亚第 53 团的政委；随「阴森协议」带 Havoc 模式进驻哀星号，看不上审判庭战帮的作派。',
    sections: [
      { h: '身份', s: 0, p: '星界军政委，莫比亚第 53 团（钢头团）的指挥官。「阴森协议」把她与 Havoc 模式带到哀星号：Havoc 任务是「由政委划归星界军管辖」的，信任 30 解锁的也是杜坎的 Havoc 终端。' },
      { h: '舰上关系', s: 1, p: '与莫罗有大量舰上对话：盘问他的哈米吉多顿经历、指出他的档案「大段缺失」、催他把人交出来，并嫌战帮「打的算什么仗」；同时不断催佐拉来见她。与兰尼克之间维持着公事公办、彼此提防的关系。' }
    ],
    relations: [
      { id: 'morrow', label: '同袍 / 摩擦' },
      { id: 'zola', label: '施压对象' },
      { id: 'rannick', label: '互相戒备' },
      { id: 'dragor', label: '同团' }
    ],
    missions: [],
    updates: ['grim-protocols'],
    sources: ['游戏内舰上对话', 'Fatshark 公告（Grim Protocols / Havoc 说明）', 'B 站《人物志：军士长莫罗》'],
    updated: '2026-12-15'
  },
  {
    id: 'kayex',
    type: 'npc',
    name: '凯克斯',
    en: 'Enginseer Kayex',
    aliases: ['凯克斯', 'Kayex', 'Kayex-8', '工程贤者'],
    camp: 'ordo',
    faction: 'mechanicus',
    role: '工程贤者',
    badge: '凯',
    status: 'active',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['机械教', '机库维修', '窄巷 6-19'],
    brief: '哀星号上的工程贤者：管机库吊索与锚定器的维护，和海德昂互相看不顺眼。',
    sections: [
      { h: '身份', s: 0, p: '机械教工程贤者（Enginseer），负责舰上偏实务的维护与修缮，与海德昂那种「技术考古」路线不同。' },
      { h: '舰上关系', s: 0, p: '莫罗替他转达马佐齐对机库吊索、锚定器的投诉；他嫌海德昂方法论「荒诞致命」，海德昂则不满他插手自己的实验。窄巷 6-19 里，他与海德昂同为任务控制。' }
    ],
    relations: [
      { id: 'hadron', label: '同行 / 不和' },
      { id: 'morrow', label: '同舰' },
      { id: 'masozi', label: '维修纠纷' }
    ],
    missions: ['warren-6-19'],
    updates: ['launch'],
    sources: ['游戏内舰上对话', 'Fandom（Warren 6-19 / Sergeant Major Morrow 条目）', 'B 站《人物志：军士长莫罗》'],
    updated: '2026-12-15'
  },
  {
    id: 'zorin',
    type: 'npc',
    name: '佐林',
    en: 'Proctor-Exactant Zorin',
    aliases: ['佐林', 'Zorin', '法务检察官'],
    camp: 'ordo',
    faction: 'arbites',
    role: '首席执法官 / 驻舰代表',
    badge: '法',
    status: 'active',
    firstSeen: { update: 'battle-for-tertium', date: '2025-06-23' },
    tags: ['仲裁官', '驻舰代表', '法务部'],
    brief: '法务部仲裁官驻哀星号的首席执法官，向沃滕元帅汇报，监督舰上仲裁官的行动。',
    sections: [
      { h: '身份', s: 0, p: '首席执法官（Proctor-Exactant），沃滕元帅（Marshal Vortern）派驻哀星号的代表，指挥麾下的仲裁官。职称与元帅译名据 Fatshark 官方中文开发者日志。' },
      { h: '戏份', s: 1, p: '官方开发者日志的原话大意：他短期内未必会有巨大影响，但会时刻提醒所有人——帝皇的审判已经在舰上。' }
    ],
    relations: [
      { id: 'rannick', label: '同舰 / 提防' }
    ],
    missions: [],
    updates: ['battle-for-tertium'],
    sources: ['Fatshark 开发者日志（Dev blog: Behind the Arbitrators）'],
    note: '公开转录中未见其逐句台词，场景对话待核。',
    updated: '2026-12-15'
  },
  {
    id: 'dragor',
    type: 'npc',
    name: '德拉戈',
    en: 'Knight Commander Dragor',
    aliases: ['德拉戈', 'Dragor', '骑士指挥官'],
    camp: 'ordo',
    faction: 'moebian-53rd',
    role: '骑士指挥官',
    badge: '骑',
    status: 'active',
    firstSeen: { update: 'no-mans-land', date: '2025-12-02' },
    tags: ['第53团', '黎曼鲁斯', '无人之境'],
    brief: '莫比亚第 53 团的骑士指挥官，带着黎曼鲁斯战车「狮心」号打无人之境行动。',
    sections: [
      { h: '身份', s: 0, p: '骑士指挥官（Knight Commander）。1.10.0「无人之境」行动中与打击小队同行，指挥黎曼鲁斯战车「狮心」号（Lionheart）攻入康索拉之愚。' },
      { h: '口径', s: 1, p: '公开资料未见其舰上对话转录；所属团按同批剧情归入第 53 团，待后续核对。' }
    ],
    relations: [
      { id: 'dukane', label: '同团' }
    ],
    missions: ['no-mans-land'],
    updates: ['no-mans-land'],
    sources: ['Fatshark 官方公告（1.10.0 补丁说明 / No Man\'s Land）'],
    note: '所属团按同批剧情归入第53团，待核；无已核实场景台词。',
    updated: '2026-12-15'
  },
  {
    id: 'vortern',
    type: 'npc',
    name: '沃滕',
    en: 'Marshal Vortern',
    aliases: ['沃滕元帅', '沃滕', 'Vortern'],
    camp: 'ordo',
    faction: 'arbites',
    role: '元帅',
    badge: '元',
    status: 'active',
    firstSeen: { update: 'battle-for-tertium', date: '2025-06-23' },
    tags: ['法务部', '仲裁官', '亚托玛'],
    brief: '法务部在亚托玛的元帅；先前一直按兵不动，直到「泰特乌姆之战」、仲裁官登舰时才决定让仲裁官直接参战、并派佐林驻舰。',
    sections: [
      { h: '身份', s: 0, p: '法务部元帅（Marshal），统辖亚托玛的仲裁官。官方开发者日志（中文版）写作「沃滕元帅」。' },
      { h: '与审判庭', s: 1, p: '此前一直袖手旁观，让格伦迪尔战帮处理入侵；随「泰特乌姆之战」与仲裁官登舰，决定让法务部「发挥更积极的作用」，同时仍不认可审判庭把囚犯当私兵的做法。派驻哀星号的代表是首席执法官佐林。' }
    ],
    relations: [
      { id: 'zorin', label: '下属 / 驻舰代表' },
      { id: 'grendyl', label: '管辖权摩擦' },
      { id: 'rannick', label: '管辖权摩擦' }
    ],
    missions: [],
    updates: ['battle-for-tertium'],
    sources: ['Fatshark 官方开发者日志（Behind the Arbitrators，官方中文版）'],
    note: '未在舰上直接出场；公开台词未见转录。',
    updated: '2026-12-15'
  },
  {
    id: 'ragged-king',
    type: 'npc',
    name: '褴褛王',
    en: 'The Ragged King',
    aliases: ['褴褛王', '破烂王', 'Ragged King'],
    camp: 'civil',
    faction: 'water-cartel',
    role: '水帮首领',
    badge: '褴',
    status: 'active',
    firstSeen: { update: 'depths-of-the-damned', date: '2026-09-29' },
    tags: ['水帮', '激流区', '受诅咒的深处'],
    brief: '水帮（Water Cartel）首领，盘踞激流区；「受诅咒的深处」里成为审判庭有条件的盟友。',
    sections: [
      { h: '身份', s: 0, p: '官方关卡设计日志原话："The leader of the Water Cartel, the Ragged King"——水帮首领。水帮发源于管理特提恩的水循环与净化设施，主要盘踞激流区（The Torrent）。' },
      { h: '与审判庭', s: 0, p: '「受诅咒的深处」事件：水帮成员在古坝下的下水道里接连失踪，打击小队受命下到激流区深处「协助褴褛王」并查清真相；泄洪道里他提供通行许可，并与普莱恩一同提供通讯支援。是临时盟友，不是审判庭的人。' },
      { h: '旧账', s: 1, p: '据社区译自官方设定文的激流区文本：告诫会早年假扮下巢帮派，向当时号称「破烂王」的水帮头目提供军援，助其扫平内斗对手；待其坐稳后翻脸政变将他杀死、接管水帮。旧设与「受诅咒的深处」里的出场存在矛盾，官方未解释——两种说法并列，不强行圆。' }
    ],
    relations: [
      { id: 'prine', label: '泄洪道内共同支援' }
    ],
    missions: ['spillway'],
    updates: ['depths-of-the-damned'],
    sources: ['Fatshark 官方公告（Depths of the Damned / Spillway 关卡设计 Feature Highlight）', 'B 站（fandom 翻译：特提恩巢都设定·激流区）'],
    note: '译名：官方中文公告未出现该角色译法；简中社区通行「褴褛王」（旧译「破烂王」），此处从「褴褛王」。',
    updated: '2026-12-15'
  },
  {
    id: 'mara-vinci',
    type: 'npc',
    name: '玛拉·文奇',
    en: 'Mara Vinci',
    aliases: ['玛拉·文奇', '马拉·文奇', '文奇', 'Mara Vinci', '赎罪单元 MV 1', 'Atonement Unit MV 1'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: '小卖部店主 / 叛徒',
    badge: '玛',
    status: 'dead',
    firstSeen: { update: 'class-overhaul', date: '2023-10-03' },
    tags: ['内鬼', '小卖部', '赎罪机仆'],
    brief: '哀星号小卖部（Commissary）的店主，实为向沃尔弗递送情报的内鬼；30 级被兰尼克当众处决，后以赎罪机仆回到柜台。',
    sections: [
      { h: '身份', s: 0, p: '表面上是与玩家一同服役的狂信徒出身废弃者，靠战功换来舰上小卖部（Commissary，用游戏内货币兑换外观的商店）的轻松差事；暗地里替沃尔弗传递哀星号情报、破坏任务（社区维基整理）。' },
      { h: '内鬼线', s: 1, p: '兰尼克排查内鬼期间发现有人截获舰上通讯转给地面；他查到一间画满混沌符文的房间，线索最终指向小卖部。30 级过场里，兰尼克当众揭穿她，她在逃跑时被从背后射杀。' },
      { h: '之后', s: 2, p: '死后以赎罪机仆「赎罪单元 MV 1」（Atonement Unit MV 1）的形态重新出现在小卖部柜台，继续「赎罪」。内容来自社区维基，游戏内可见。' }
    ],
    relations: [
      { id: 'rannick', label: '揭穿并处决' },
      { id: 'wolfer', label: '通敌' }
    ],
    missions: [],
    updates: ['class-overhaul'],
    sources: ['Villains Wiki / BreezeWiki（Mara Vinci 条目）', '游戏内 30 级过场'],
    note: '官方中文未见统一译名，社区通译「玛拉·文奇」；通敌者身份按第六团阵营归入混沌方，并非其正式成员。',
    updated: '2026-12-15'
  },
  {
    id: 'rodin-karnak',
    type: 'npc',
    name: '罗丁·卡纳克',
    en: 'Rodin Karnak',
    aliases: ['罗丁', 'Rodin', 'Rodin Karnak', '腐朽先知（本体）'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: '副官 / 双胞胎之一',
    badge: '罗',
    status: 'active',
    firstSeen: { update: 'orthus-offensive', date: '2023-12-13' },
    tags: ['卡纳克双胞胎', '腐朽先知', '毒气'],
    brief: '卡纳克双胞胎之一、沃尔弗的心腹；被击杀后借仪式复活，后来以「腐朽先知」之姿回归。',
    sections: [
      { h: '身份', s: 0, p: '卡纳克双胞胎之一，莫比亚第六团高级副官、沃尔弗的心腹，出身特提恩上巢的卡纳克家族；擅长毒气（Orthus 攻势里喊过「I love tox gas!」）。' },
      { h: '死与复活', s: 1, p: '「Orthus 攻势」中战败被杀；「黑暗圣餐」里，劝诫会举行仪式让他复活——仪式只被玩家半途打断，他的灵魂逃出教堂。' },
      { h: '腐朽先知', s: 2, p: '官方对「受诅咒的深处」的介绍原话：泄洪道终点的 Boss「腐朽先知」不是别人，正是罗丁·卡纳克；仪式让他占据一具臃肿腐烂、带着纳垢丰厚赐福的新躯体，并获得灵能。战斗分三阶段，他会化作蝇群瞬移。' }
    ],
    relations: [
      { id: 'rinda-karnak', label: '双胞胎' },
      { id: 'wolfer', label: '上级' }
    ],
    missions: ['orthus-offensive', 'spillway'],
    updates: ['orthus-offensive', 'grim-protocols', 'depths-of-the-damned'],
    sources: ['Fatshark 官方开发者日志（Feature Highlight: Prophet of Decay Boss）', '游戏内任务台词（Orthus Offensive）'],
    note: '「腐朽先知 = 罗丁·卡纳克」由官方开发者日志明确；复活与回归过程见各版本条目。',
    updated: '2026-12-15'
  },
  {
    id: 'rinda-karnak',
    type: 'npc',
    name: '琳达·卡纳克',
    en: 'Rinda Karnak',
    aliases: ['琳达', 'Rinda', 'Rinda Karnak'],
    camp: 'chaos',
    faction: 'moebian-6th',
    role: '双胞胎之一',
    badge: '琳',
    status: 'unknown',
    firstSeen: { update: 'orthus-offensive', date: '2023-12-13' },
    tags: ['卡纳克双胞胎', 'Orthus 攻势'],
    brief: '卡纳克双胞胎之一、沃尔弗的心腹；「Orthus 攻势」中与罗丁先后迎战打击小队，后续下落官方未交代。',
    sections: [
      { h: '身份', s: 0, p: '卡纳克双胞胎之一，与罗丁同为沃尔弗的心腹、莫比亚第六团高级副官（社区资料：出身特提恩上巢的卡纳克家族）。' },
      { h: 'Orthus 攻势', s: 1, p: '「Orthus 攻势」的专属任务里，她嘲讽称「肉下锅了。就在他说的位置……」；战败时留下「弱虫，你在第六团活不过一天！」一类的话，随后由佐拉下令撤离小队。' },
      { h: '之后', s: 1, p: '「黑暗圣餐」的复活仪式被用来复活罗丁；琳达此后下落官方没有交代，本站记为「未知」。' }
    ],
    relations: [
      { id: 'rodin-karnak', label: '双胞胎' },
      { id: 'wolfer', label: '上级' }
    ],
    missions: ['orthus-offensive'],
    updates: ['orthus-offensive'],
    sources: ['Fatshark 官方公告（Orthus Offensive）', '游戏内任务台词'],
    note: '性别/姓名归属来自 Orthus 攻势台词的社区整理（Rinda 为女性）；后续下落待官方后续剧情。',
    updated: '2026-12-15'
  },
  {
    id: 'sister-superior',
    type: 'npc',
    name: '上级修女',
    en: 'Sister Superior',
    aliases: ['Sister Superior', '上级修女', '修女长'],
    camp: 'ordo',
    faction: 'sororitas',
    role: '上级修女',
    badge: '修',
    status: 'active',
    firstSeen: { update: 'sister-novitiate', date: '2026-12-07' },
    tags: ['见习修女', '序章', '配音：Marta Svetek'],
    brief: '见习修女序章里那位上级修女，由 Marta Svetek 配音；官方没有公开她的姓名。',
    sections: [
      { h: '身份', s: 0, p: '国教修会里的「上级修女」（Sister Superior），见习修女序章剧情中的上位角色。官方开发者日志明确她由 Marta Svetek 配音，并说明她不是可选性格。' },
      { h: '序章里的她', s: 0, p: '官方日志提到：她认为「圣徒」（The Saint）性格「注定要成大事」；而「幸存者」（The Survivor）不受她待见，因此在见习修女阶段停留得比多数人更久。' }
    ],
    relations: [
      { id: 'prine', label: '同属修会' }
    ],
    missions: [],
    updates: ['sister-novitiate'],
    sources: ['Fatshark 开发者日志（Feature Highlight: Sisters Novitiate Personalities）'],
    note: '姓名官方未公开；公开转录未见逐句台词。',
    updated: '2026-12-15'
  },
  {
    id: 'captain-helmag',
    type: 'npc',
    name: '赫尔玛格上尉',
    en: 'Captain Helmag',
    aliases: ['Helmag', '赫尔玛格'],
    camp: 'ordo',
    faction: 'moebian-loyal',
    role: '上尉',
    badge: '赫',
    status: 'unknown',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['诺克斯 A', '亚空间回响', '第六团忠诚派'],
    brief: '第六团的上尉，回响里的她太依赖沃尔弗，又不断对罗丹·卡纳克提出指控；尼希尔山脊中枪后情况不妙。',
    sections: [
      { h: '回响里的她', s: 0, p: '「赫尔玛格上尉太依赖沃尔弗了。一个领袖得自己领导，对吧？」「指挥部又在敷衍上尉的补给请求。她得强硬点。」她一再对罗丹·卡纳克提出指控，而回响里有人说沃尔弗会替卡纳克摆平；也有人说沃尔弗脾气越来越糟，她已经遮掩不住。' },
      { h: '结局', s: 1, p: '「赫尔玛格上尉在尼希尔山脊中了一枪。情况不妙。」此后再无她的回响，结局未明。' }
    ],
    relations: [
      { id: 'wolfer', label: '上司' },
      { id: 'rodin-karnak', label: '指控对象' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['B 站专栏《玉石俱焚——殉道者之颅》（亚空间回响语录整理）', '游戏内亚空间回响（Warp Echoes）'],
    note: '只见于亚空间回响语录；中文名沿用 B 站译名，无独立台词转录（语录收在「亚空间回响」词条）。',
    updated: '2026-12-16'
  },
  {
    id: 'colonel-gortun',
    type: 'npc',
    name: '戈顿上校',
    en: 'Colonel Gortun',
    aliases: ['Gortun', '戈顿'],
    camp: 'ordo',
    faction: 'moebian-loyal',
    role: '上校',
    badge: '戈',
    status: 'missing',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['诺克斯 A', '亚空间回响', '第六团忠诚派'],
    brief: '回响里「不知道恐惧为何物」的老上校，在尼希尔峡谷无人可挡——却在失踪前行为反常，几周没人见过他。',
    sections: [
      { h: '回响里的他', s: 0, p: '「真希望能拥有戈顿之火。那老头根本不知道什么是恐惧。」「你真该看看戈顿上校在尼希尔峡谷的表现。无人能挡。他注定要成就伟业。」士兵们相信他会为任何人去死。' },
      { h: '失踪与流言', s: 1, p: '「上校行为怪异？那是贵族的常态，不是吗？」「这话别传出去……但老戈顿找了个新牧师。让我浑身发毛。」随后回响变成：「该死的，戈顿上校哪儿去了？已经好几周没人见过他了。」「我听说上校失踪了。愿你这倔老头死得其所。」' }
    ],
    relations: [
      { id: 'wolfer', label: '同僚' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['B 站专栏《玉石俱焚——殉道者之颅》（亚空间回响语录整理）', '游戏内亚空间回响（Warp Echoes）'],
    note: '只见于亚空间回响语录；中文名沿用 B 站译名。',
    updated: '2026-12-16'
  },
  {
    id: 'commissar-magsen',
    type: 'npc',
    name: '马格森政委',
    en: 'Commissar Magsen',
    aliases: ['Magsen', '马格森'],
    camp: 'ordo',
    faction: 'moebian-loyal',
    role: '政委',
    badge: '马',
    status: 'unknown',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['诺克斯 A', '亚空间回响', '第六团忠诚派'],
    brief: '第六团的随军政委——回响里的士兵对他只有怨气：他有呼吸器而大头兵没有，杀自己人比杀敌人还多。',
    sections: [
      { h: '回响里的他', s: 0, p: '「等等……为什么那个政委有呼吸器，而我们没有？」「马格森今天杀死的自己人比敌人还多……」「那个政委总在盯着我们。别给他下手的机会。」「那个该死的政委。他就是只食腐的乌鸦。」「马格森政委今天又和沃尔弗上尉顶上了。不会有好结果的，记住我的话。」' },
      { h: '口径', s: 0, p: '回响只给了片段，没有交代他的结局；他与舰上的杜坎政委不是同一人。' }
    ],
    relations: [
      { id: 'wolfer', label: '顶撞' },
      { id: 'dukane', label: '同名职务（不同人）' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['B 站专栏《玉石俱焚——殉道者之颅》（亚空间回响语录整理）', '游戏内亚空间回响（Warp Echoes）'],
    note: '只见于亚空间回响语录；中文名沿用 B 站译名。',
    updated: '2026-12-16'
  },
  {
    id: 'sergeant-geeren',
    type: 'npc',
    name: '吉伦中士',
    en: 'Sergeant Geeren',
    aliases: ['Geeren', '吉伦'],
    camp: 'ordo',
    faction: 'moebian-loyal',
    role: '中士',
    badge: '吉',
    status: 'unknown',
    firstSeen: { update: 'launch', date: '2022-11-30' },
    tags: ['诺克斯 A', '亚空间回响', '第六团忠诚派', '约霍姆锚点'],
    brief: '驻约霍姆锚点的中士，回响的主要讲述者之一——最著名的一段是他在通讯里呼喊「沃尔弗所属正在屠杀所有人！我们需要支援！」',
    sections: [
      { h: '回响里的他', s: 0, p: '「长官？我是驻约霍姆锚点的中士吉伦。沃尔弗所属正在屠杀所有人！我们需要支援！」这段求救在回响里不止出现一次，说法略有出入。' },
      { h: '意义', s: 0, p: '整理者认为，这些回响多从吉伦中士等低阶官兵与新兵的视角讲述——他的求救几乎就是诺克斯 A 上第六团自相残杀的证词。' }
    ],
    relations: [
      { id: 'wolfer', label: '上司 / 反叛者' }
    ],
    missions: [],
    updates: ['launch'],
    sources: ['B 站专栏《玉石俱焚——殉道者之颅》（亚空间回响语录整理）', '游戏内亚空间回响（Warp Echoes）'],
    note: '只见于亚空间回响语录；中文名沿用 B 站译名。',
    updated: '2026-12-16'
  }

);
