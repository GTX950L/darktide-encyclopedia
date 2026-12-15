/* 职业（可玩角色）。added 指向 updates.js 中加入版本的 id；只写背景与定位，不写天赋数值。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [] };
window.DB.classes = window.DB.classes || [];

window.DB.classes.push(
  {
    id: 'veteran',
    type: 'class',
    name: '老兵',
    en: 'Veteran',
    aliases: ['Veteran', 'Sharpshooter'],
    badge: '老',
    role: '远程 / 射击',
    added: 'launch',
    personalities: [
      { en: 'The Professional', zh: '尖兵', brief: '教科书式的帝国卫队士兵：尽职、宿命，信仰从未动摇；比多数同僚更有战术头脑。' },
      { en: 'The Loose Cannon', zh: '兵油子', brief: '嘴上没把门的老兵，看穿了服役这桩蠢买卖，随时找保命的机会，但骨子里仍是骄傲的士兵。' },
      { en: 'The Cut Throat', zh: '割喉者', brief: '话极少的冷酷杀手，卡迪亚人——失去故乡的恨意只指向报复。' }
    ],
    brief: '基础四职业之一：帝国卫队出身的射击专家，队伍的火力底盘。',
    sections: [
      { h: '背景', s: 0, p: '发售时的四个基础职业之一，定位为神射手与支援。角色来自帝国卫队系统，与莫罗这样的老兵属于同一套军事文化。' },
      { h: '版本', s: 0, p: '2023 年「叛徒诅咒」第一部时天赋树重做，加入基石（Keystone）结构，此后又经历多轮平衡调整。' }
    ],
    sources: ['官方职业页', 'Traitor Curse 补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'zealot',
    type: 'class',
    name: '狂信徒',
    en: 'Zealot',
    aliases: ['Zealot', 'Preacher'],
    badge: '狂',
    role: '近战 / 爆发',
    added: 'launch',
    personalities: [
      { en: 'The Agitator', zh: '煽动者', brief: '街头传教士式的狂热：满口经文与高哥特语腔，慷慨激昂，常把战况讲成布道。（本站简述）' },
      { en: 'The Fanatic', zh: '狂热者', brief: '最典型的狂信徒：直白、嗜血、以殉道为荣，张口就是「血祭帝皇、颅献王座」式呐喊。（本站简述）' },
      { en: 'The Judge', zh: '审判者', brief: '冷峻的教义裁判者：说话像宣判，爱用律法与教义压人，训队友和训异端一样不留情。（本站简述）' }
    ],
    brief: '基础四职业之一：拿信仰当燃料的近战突击手。',
    sections: [
      { h: '背景', s: 0, p: '发售时的四个基础职业之一，定位为近战输出。技能带明显的国教信仰色彩，例如「灵性坚韧咏唱」（Chorus of Spiritual Fortitude）。' },
      { h: '版本', s: 0, p: '补丁中多次调整该职业的技能细节，包括咏唱状态下的动作衔接。' }
    ],
    sources: ['官方职业页', '职业补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'psyker',
    type: 'class',
    name: '灵能者',
    en: 'Psyker',
    aliases: ['Psyker', 'Sanctioned Psyker'],
    badge: '灵',
    role: '灵能 / 控场',
    added: 'launch',
    personalities: [
      { en: 'The Loner', zh: '独狼', brief: '孤僻戒备：不爱搭理人，对脑子里的低语习以为常，冷淡里带刺。（本站简述）' },
      { en: 'The Seer', zh: '先知', brief: '神神叨叨的预言家：满口隐喻，常提「吾爱」这句话，对命运与异端自有一套解读。（本站简述）' },
      { en: 'The Savant', zh: '学者', brief: '书卷气的博学者：冷静、爱解释，话里带着知识分子的矜持与好奇。（本站简述）' }
    ],
    brief: '基础四职业之一：借亚空间之力作战，代价是随时可能反噬。',
    sections: [
      { h: '背景', s: 0, p: '发售时的四个基础职业之一，定位为灵能输出与支援。角色是受监管的灵能者，与舰上的塞弗妮同属一类人。' },
      { h: '版本', s: 0, p: '补丁中多次调整其韧性与力场武器手感（如基础韧性上调、双手力场剑加入）。' }
    ],
    sources: ['官方职业页', '职业补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'ogryn',
    type: 'class',
    name: '欧格林',
    en: 'Ogryn',
    aliases: ['Ogryn', 'Big Guy'],
    badge: '欧',
    role: '坦克 / 重武器',
    added: 'launch',
    personalities: [
      { en: 'The Bodyguard', zh: '保镖', brief: '忠心的保镖：以保护同伴为天职，话不多，句句离不开「护着老大」。（本站简述）' },
      { en: 'The Bully', zh: '恶霸', brief: '粗暴的恶霸：爱逞强、爱吓唬人，常挂嘴边的是「我最大最强」。（本站简述）' },
      { en: 'The Brawler', zh: '打手', brief: '好斗的打手：直率、爱热闹，把打架当成最开心的事。（本站简述）' },
      { en: 'The Heavy', zh: '重装兵', brief: '2025-12-02「无人之境」追加：混迹卡特尔，嗓门大、好斗、爱用押韵黑话。' }
    ],
    brief: '基础四职业之一：体型巨大、忠心耿耿的欧格林，负责顶在最前面。',
    sections: [
      { h: '背景', s: 0, p: '发售时的四个基础职业之一，定位为坦克。欧格林是帝国用来当兵的大块头亚种，性格单纯、对帝皇与指挥官忠诚。' },
      { h: '版本', s: 0, p: '2024 年「机械神的秘密」起获得双手武器与重机枪等专属武器；天赋树也多次重排。' }
    ],
    sources: ['官方职业页', '职业补丁说明'],
    updated: '2026-12-14'
  },
  {
    id: 'arbites',
    type: 'class',
    name: '仲裁官',
    en: 'Arbites',
    aliases: ['Arbites', 'Adeptus Arbites'],
    badge: '仲',
    role: '执法 / 控制',
    added: 'battle-for-tertium',
    personalities: [
      { en: 'The Authoritarian', zh: '威权者', brief: '照章办事的仲裁官，对帝国法毫无迟疑。' },
      { en: 'The Fatalist', zh: '宿命论者', brief: '更清楚执法要付出什么代价。' },
      { en: 'The Maul', zh: '重锤', brief: '官方原话：相当……反社会。' }
    ],
    brief: '第五职业（2025-06-23）：唯一不是囚犯的现役执法者，带机械獒与防暴盾。',
    sections: [
      { h: '背景', s: 0, p: '法务部（Adeptus Arbites）的现役执法官，执行帝国法（Lex Imperialis）。与前四个职业不同，仲裁官不是被征召的囚犯。' },
      { h: '机制', s: 0, p: '专属装备包括防暴盾（可搭配近战或枪械）与战斗支援宠物「机械獒」。' }
    ],
    sources: ['Fatshark 官方公告（2025-06-23）', 'Arbites 职业页'],
    note: '中文名用「仲裁官」，对应官方中文的常见译法；如官方另有定名以官方为准。',
    updated: '2026-12-14'
  },
  {
    id: 'hive-scum',
    type: 'class',
    name: '巢都渣滓',
    en: 'Hive Scum',
    aliases: ['Hive Scum', 'Scum'],
    badge: '滓',
    role: '敏捷 / 爆发',
    added: 'no-mans-land',
    personalities: [
      { en: 'The Outlaw', zh: '不法之徒', brief: '换个世道或许能成英雄——或者只是想让你这么以为；盗亦有道。' },
      { en: 'The Bounty Hunter', zh: '赏金猎人', brief: '只认钱：冷酷、高效、不介意弄脏手，但不准异端打乱生意。' },
      { en: 'The Anarchist', zh: '无政府主义者', brief: '混乱化身，巷子里最不想听到的声音——哪怕现在同一边。' }
    ],
    brief: '第六职业（2025-12-02）：亚托玛犯罪集团「康克莱夫」的掮客，唯一能双持。',
    sections: [
      { h: '背景', s: 0, p: '代表亚托玛主星的犯罪集团「康克莱夫」（Conclave）——据说真正在管特提恩的那批人。' },
      { h: '机制', s: 0, p: '唯一可双持武器的职业（如短刀与自动手枪），并能自制战斗兴奋剂强化自身。' }
    ],
    sources: ['Fatshark 官方公告（2025-12-02）', 'Hive Scum 职业页'],
    updated: '2026-12-14'
  },
  {
    id: 'skitarii',
    type: 'class',
    name: '护教军',
    en: 'Skitarii',
    aliases: ['Skitarii', '斯基塔里'],
    badge: '机',
    role: '机械教 / 义体',
    added: 'skitarii',
    personalities: [
      { en: 'The Pathfinder', zh: '引路人', brief: '冷静、坚毅的带队者，总是冲在最前。' },
      { en: 'The Hunter', zh: '猎人', brief: '只关心追猎与效率，一心想撕开敌人。' },
      { en: 'The Reverent', zh: '虔敬者', brief: '最虔诚也最悲伤，语气像在悼念，被队友戏称「悲伤的齿轮」。' },
      { en: 'The Exterminator', zh: '灭绝者', brief: '最冷、最傲慢的一个，对血肉之躯充满蔑视。' }
    ],
    brief: '第七职业（2026-06-23）：机械神的义体步兵，带伺服颅骨与机械教造物。',
    sections: [
      { h: '背景', s: 0, p: '机械神教的义体步兵（Skitarii），把机械教从舰上的 NPC 侧第一次搬到玩家侧。' },
      { h: '机制', s: 0, p: '拥有机械教专属武器，并携带伺服颅骨作为战斗支援宠物。' }
    ],
    sources: ['Fatshark 官方公告（2026-06-23）', 'Skitarii 职业页'],
    note: '四性格英文名（Pathfinder / Hunter / Reverent / Exterminator）来自社区维基整理：官方公告只确认「四种性格 + 语音调制」，未逐字点名。',
    updated: '2026-12-14'
  },
  {
    id: 'sister-novitiate',
    type: 'class',
    name: '见习修女',
    en: 'Sister Novitiate',
    aliases: ['Sister Novitiate', 'Novitiate'],
    badge: '修',
    role: '信仰 / 支援',
    added: 'sister-novitiate',
    personalities: [
      { en: 'The Saint', zh: '圣徒', brief: '自信、有领袖气质、心志坚定；把不灭的信仰带上战场。' },
      { en: 'The Soldier', zh: '士兵', brief: '讲战术、眼睛不眨，把世界看作一串用火力最直接解决的问题。' },
      { en: 'The Martyr', zh: '殉道者', brief: '被圣梅塞利纳的幻象与自己的死亡纠缠，毫无畏惧，却小心藏着疑虑。' },
      { en: 'The Survivor', zh: '幸存者', brief: '在黯淡的成长后被修女会收留，不被上级修女喜欢，因此做了比多数人更久的见习修女。' }
    ],
    brief: '第八职业、第四个职业 DLC（2026-12-07）：修女会见习者，信仰资源 + 六选二「信仰之举」。',
    sections: [
      { h: '背景', s: 0, p: '修女会（Adepta Sororitas）的见习修女——尚未获准穿动力甲的新人。2026-11-12 公布、2026-12-07 上线，是第八个职业、第四个职业 DLC。' },
      { h: '机制', s: 0, p: '与别的职业不同，她不使用闪击/战斗技能，而是从六种「信仰之举」（Acts of Faith）里选两种装备，靠「信仰」（Faith）资源驱动。专属武器包括 Condemnor Stakethrower、Ministorum Hand Flamer、Mace of the Righteous、Penitent Eviscerator、Novitiate Sword and Shield，另与老兵共用热熔枪（Meltagun）。' }
    ],
    sources: ['Fatshark 官方公告（2026-11-12 / 2026-12-07）', '免费补丁 1.14.0 说明'],
    note: '原「2026-12 待上线」占位已按上线事实更新为 2026-12-07；武器中文译名待官方核对，此处保留英文名。',
    updated: '2026-12-15'
  }
);
