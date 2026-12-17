/* 玩家角色创建：四段背景 + 罪名。官方未公布完整选项池；已核实项入库，未核实项写进 stage notes，不编造。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [], origins: [] };
window.DB.origins = window.DB.origins || [];

window.ORIGIN_STAGES = [
  { id: 'homeworld', label: '家园世界', en: 'Home World' },
  { id: 'childhood', label: '童年', en: 'Childhood' },
  { id: 'growing-up', label: '成长', en: 'Growing Up' },
  { id: 'defining-moment', label: '决定性时刻', en: 'Defining Moment' },
  { id: 'sentence', label: '罪名与判决', en: 'Your Sentence' }
];

window.ORIGIN_STAGE_NOTES = {
  childhood: '官方未公布完整选项池。社区另整理出民兵仆役（全星球）、见习书记、擦洗神庙、农民、海藻农、制革学徒、巢都流浪儿、污水清理工、普通工人、地池地衣采集者、帝国海军征召兵等选项，英文名与可用星球待逐条核，未入库。',
  'growing-up': '官方只公开了少量角色档案示例（打手、被弃者、卑微书记、在纪律中安身），完整选项池未公布。',
  'defining-moment': '官方只公开了少量角色档案示例（矿难、被宣布为巫、奇异遗物、进入精锐部队），完整选项池未公布。',
  sentence: '官方未公布完整罪名列表，目前核实到 4 条（失职 / 不服从 / 信仰错置 / 煽动），其余未公布。'
};

window.DB.origins.push(
  /* ---------------- 家园世界（8 项，多源一致） ---------------- */
  { id: 'crucis', type: 'origin', stage: 'homeworld', name: '十字星', en: 'Crucis', brief: '莫比亚领域的「第二世界」，大型圣地世界，朝圣热门目的地。',
    sections: [{ h: '设定', s: 0, p: '被视为莫比亚领域的「第二世界」，是一座大型圣地世界，也是朝圣者心中极受欢迎的目的地。' }],
    sources: ['官方角色档案（Fatshark 论坛）', '游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'messelina-gloriana', type: 'origin', stage: 'homeworld', name: '梅塞利纳·荣光女王', en: 'Messelina Gloriana', brief: '森林覆盖的小型圣地卫星，资源与人口稀少，战略位置重要。',
    sections: [{ h: '设定', s: 0, p: '森林茂密的小型圣地卫星，资源与人口都稀少，但自附近的科马里斯陨落后，战略意义上升。' }],
    sources: ['游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'rocyria', type: 'origin', stage: 'homeworld', name: '洛西里亚', en: 'Rocyria', brief: '小型农业世界，密植谷物；洛西里亚人被当成笑柄，但勤恳诚实。',
    sections: [{ h: '设定', s: 0, p: '小型农业世界，地表用于高密度谷物种植。洛西里亚人是其他莫比亚人的笑柄，被视为「落后」，但他们勤恳、诚实到近乎固执。' }],
    sources: ['官方角色档案（Fatshark 论坛）', '游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'branx-magna', type: 'origin', stage: 'homeworld', name: '布兰克斯·麦格纳', en: 'Branx Magna', brief: '繁荣的工业世界，莫比亚领域人口最稠密的地方。',
    sections: [{ h: '设定', s: 0, p: '蓬勃发展的工业世界，也是莫比亚领域人口最稠密的地区：横跨大陆的制造厂昼夜不停运转。' }],
    sources: ['游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'incron', type: 'origin', stage: 'homeworld', name: '英克隆', en: 'Incron', brief: '海洋世界，民众住在巢都群岛上，是领域主要的海军仓库。',
    sections: [{ h: '设定', s: 0, p: '大部分地表被水覆盖，居民聚居在广阔的巢都群岛上。英克隆是莫比亚领域的主要海军仓库。' }],
    sources: ['游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'cadia', type: 'origin', stage: 'homeworld', name: '卡迪亚', en: 'Cadia', brief: '已毁灭的要塞世界，它的陨落标志着不屈纪元（黑暗帝国）的开始。',
    sections: [
      { h: '设定', s: 0, p: '曾经是帝国最著名的要塞世界，被称为帝国之门的守门人。它的毁灭标志着不屈纪元的开端。' },
      { h: '选择影响', s: 1, p: '只有选卡迪亚才会在捏人界面解锁紫色瞳色（PC Gamer 报道明确；设定上卡迪亚人因紧邻恐惧之眼而演化出紫瞳）；用老兵游玩时，对话会提及卡迪亚的陨落，社区另称老兵因此多一个性格选项（The Cut Throat 即卡迪亚出身）。' }
    ],
    sources: ['PC Gamer（Cadia 紫瞳与老兵台词）', '官方开发者日志（The Cut Throat 为卡迪亚人）'],
    note: '紫瞳已由 PC Gamer 报道确认；「老兵多一个性格选项」为社区口径，未见官方公告逐字确认。', updated: '2026-12-15' },
  { id: 'mornax', type: 'origin', stage: 'homeworld', name: '莫尔纳克斯', en: 'Mornax', brief: '微小而残酷的采矿世界，以地狱般的条件产出坚韧阴郁的人。',
    sections: [{ h: '设定', s: 0, p: '微小的采矿世界，环境严酷到出名，产出的居民以坚韧、阴郁著称。' }],
    sources: ['官方角色档案（Fatshark 论坛）', '游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },
  { id: 'pavane', type: 'origin', stage: 'homeworld', name: '帕万', en: 'Pavane', brief: '较新的殖民地，自然资源丰富、自给自足、人口增长迅速。',
    sections: [{ h: '设定', s: 0, p: '相对年轻的殖民地世界，资源丰富、已经自给自足，人口增长很快。' }],
    sources: ['游侠网 / Prima Games 家园世界说明'], updated: '2026-12-15' },

  /* ---------------- 童年（官方档案示例 4 项） ---------------- */
  { id: 'moebian-shrineguard', type: 'origin', stage: 'childhood', name: '莫比亚圣所哨兵', en: 'Moebian Shrineguard', applies: '十字星、梅塞利纳·荣光女王', brief: '宗教狂热的民兵，仇视异形，立誓以死守卫圣梅塞利纳的神庙。',
    sections: [{ h: '设定', s: 0, p: '莫比亚圣所哨兵是一支宗教狂热的仇外民兵，誓言至死捍卫圣梅塞利纳的教义与神庙。年少时要通过「血腥王座」仪式才能加入国教民兵派系「帝皇之子嗣」。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'tunnel-sentry', type: 'origin', stage: 'childhood', name: '坑道哨兵', en: 'Tunnel Sentry', applies: '莫尔纳克斯', brief: '矿道里钻窄缝的孩子：传令、放哨、盯塌方。',
    sections: [{ h: '设定', s: 0, p: '还没长到钻不过窄缝的年纪，巢都少年就成了矿井里最好的坑道哨兵。工作危险，伤残与死亡很常见。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'agri-toiler', type: 'origin', stage: 'childhood', name: '农业苦役', en: 'Agri-toiler', applies: '洛西里亚', brief: '在看不到边的谷田里，为几乎不可能的配额干活。',
    sections: [{ h: '设定', s: 0, p: '巢都世界养不活自己，粮食靠农业世界。你年少时在广袤谷田里劳作多年，为近乎不可能完成的配额拼命。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'progena', type: 'origin', stage: 'childhood', name: '孤儿院学徒', en: 'Progena', applies: '布兰克斯·麦格纳、卡迪亚', brief: '在忠嗣学院长大的帝国孤儿：纪律、信仰、仇视叛徒。',
    sections: [{ h: '设定', s: 0, p: '帝国孤儿被送进忠嗣学院（Schola Progenium），在那里学习纪律、信仰与对叛徒的仇恨，为将来服务帝皇做准备。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },

  /* ---------------- 成长（官方档案示例 4 项） ---------------- */
  { id: 'strong-arm', type: 'origin', stage: 'growing-up', name: '打手', en: 'Strong Arm', brief: '靠身体吃饭：讨债、恐吓对手、镇压反对者。',
    sections: [{ h: '设定', s: 0, p: '无论是在工厂车间、巢都帮派窝点还是星界军行伍里，「力大为王」都行得通。你长成一副令人生畏的身板，被当作打手使用：收债、威慑对手、摆平异见。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'outcast', type: 'origin', stage: 'growing-up', name: '被弃者', en: 'Outcast', brief: '因为怪病与「说怪话」被所有人疏远。',
    sections: [{ h: '设定', s: 0, p: '帝国公民从小被教导仇恨与恐惧变种人和巫师。任何显出无法解释的轻微病症的人，都会被当作瘟疫一样避开。你成年时开始出现奇怪的痉挛，有时会说出听不懂的话，很快被所有人疏远。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'lowly-scribe', type: 'origin', stage: 'growing-up', name: '卑微书记', en: 'Lowly Scribe', brief: '早早识字，在行政庭当见习书记，卷入文牍与倾轧。',
    sections: [{ h: '设定', s: 0, p: '行政庭（Adeptus Administratum）的文书链条充满乏味与危险：野心勃勃的人为往上爬不择手段，不少书记死于同僚的倾轧。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'comfort-through-discipline', type: 'origin', stage: 'growing-up', name: '在纪律中安身', en: 'Comfort through Discipline', brief: '无尽苦役里，靠钢铁意志与有序的心智活下来。',
    sections: [{ h: '设定', s: 0, p: '在看不到头的苦役里，你把纪律变成护身符：以钢铁意志与有条不紊的心智撑过一天又一天。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },

  /* ---------------- 决定性时刻（官方档案示例 4 项） ---------------- */
  { id: 'mining-accident', type: 'origin', stage: 'defining-moment', name: '矿难', en: 'Mining Accident', brief: '从埋葬数千人的塌方里捡回一条命，发誓再不回矿井。',
    sections: [{ h: '设定', s: 0, p: '矿工寿命很短。哪怕是不可或缺的工业齿轮，有意志的矿工都梦想逃离地下的无尽劳役。你从一场埋葬数千人的大塌方中勉强生还，从此发誓再不回到井下。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'declared-witch', type: 'origin', stage: 'defining-moment', name: '被宣布为巫', en: 'Declared a Witch', brief: '被当地人举报为未受监管灵能者，逮捕后交给星语者学院。',
    sections: [{ h: '设定', s: 0, p: '未受监管的灵能者会被集中移交星语庭（Adeptus Astra Telepathica），多数被送去黑船喂养星炬，少数被选入学殿。你被当地人告发，执法者宣布你是未受监管的灵能者，逮捕后交给了灵能学院。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'strange-artifact', type: 'origin', stage: 'defining-moment', name: '奇异遗物', en: 'A Strange Artifact', brief: '朝圣途中发现疑似圣物，从此对它执念不放。',
    sections: [{ h: '设定', s: 0, p: '朝圣路上你发现了一件看似圣物的东西，从此对它念念不忘——档案原文没有展开更多，此处也不补写。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], note: '官方档案示例只给了选项名与一句设定，未展开。', updated: '2026-12-15' },
  { id: 'elite-formation', type: 'origin', stage: 'defining-moment', name: '进入精锐部队', en: 'Elite Formation', brief: '在多个世界打过仗的老兵，被招募进精锐团。',
    sections: [{ h: '设定', s: 0, p: '你已是在多个世界作战过的老兵，被招募进一支精锐部队——这条与老兵职业的军事背景衔接最自然。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },

  /* ---------------- 罪名与判决（仅核实 1 项） ---------------- */
  { id: 'dereliction-of-duty', type: 'origin', stage: 'sentence', name: '失职', en: 'Dereliction of Duty', brief: '失职通常判死；你被上级诬告擅离职守，因证词可疑改判苦役，押上坦瑞德堡号。',
    sections: [{ h: '设定', s: 0, p: '失职的惩罚通常是死刑，但有时可用苦役营服役抵偿。你得罪了上层巢都的某位上级，被诬告擅离职守；由于对方的证词本身可疑，法庭判了苦役而非死刑——于是你被送上囚船坦瑞德堡号。' }],
    sources: ['官方角色档案（Fatshark 论坛）'], updated: '2026-12-15' },
  { id: 'insubordination', type: 'origin', stage: 'sentence', name: '不服从', en: 'Insubordination', brief: '四类判决之一：违抗命令。官方只公开了罪名列表，逐项文案未展开。',
    sections: [{ h: '口径', s: 0, p: 'Hypertext 根据 Fatshark 角色定制博客截图列出四类判决：Dereliction of Duty（失职）、Insubordination（不服从）、Misplaced Faith（信仰错置）、Sedition（煽动）。除失职外，其余三类官方未给逐项文案，此处只记罪名，不补写。' }],
    sources: ['Hypertext（角色定制报道所列四类判决）', '官方开发者博客（Character Customization）'], note: '中文名为本站暂译。', updated: '2026-12-15' },
  { id: 'misplaced-faith', type: 'origin', stage: 'sentence', name: '信仰错置', en: 'Misplaced Faith', brief: '四类判决之一：信仰出了偏差——审错对象、信错东西，都算。',
    sections: [{ h: '口径', s: 0, p: '四类判决之一，罪名见官方角色定制截图；具体案情文案官方未公开，不补写。' }],
    sources: ['Hypertext（角色定制报道所列四类判决）', '官方开发者博客（Character Customization）'], note: '中文名为本站暂译。', updated: '2026-12-15' },
  { id: 'sedition', type: 'origin', stage: 'sentence', name: '煽动', en: 'Sedition', brief: '四类判决之一：煽动反对帝国——在特提恩，这四个字足够送人上囚船。',
    sections: [{ h: '口径', s: 0, p: '四类判决之一，罪名见官方角色定制截图；具体案情文案官方未公开，不补写。' }],
    sources: ['Hypertext（角色定制报道所列四类判决）', '官方开发者博客（Character Customization）'], note: '中文名为本站暂译。', updated: '2026-12-15' },
  { id: 'tide-gatherer', type: 'origin', stage: 'childhood', name: '拾潮人', en: 'Tide Gatherer', brief: '童年选项之一（社区角色档案所见）：在潮水退去后拾取滩涂上的东西。',
    sections: [{ h: '口径', s: 0, p: '玩家公开角色档案（Ogryn）里出现过的童年项，不在官方档案示例 4 项之内；官方未给逐项说明，中文名为暂译。' }],
    sources: ['Games Lantern 公开角色档案（社区）'], note: '社区来源，待官方逐项说明。', updated: '2026-12-15' }
);
