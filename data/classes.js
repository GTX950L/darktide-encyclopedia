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
    brief: '第六职业（2025-12-02）：阿托玛犯罪集团「康克莱夫」的掮客，唯一能双持。',
    sections: [
      { h: '背景', s: 0, p: '代表阿托玛主星的犯罪集团「康克莱夫」（Conclave）——据说真正在管特提乌姆的那批人。' },
      { h: '机制', s: 0, p: '唯一可双持武器的职业（如短刀与自动手枪），并能自制战斗兴奋剂强化自身。' }
    ],
    sources: ['Fatshark 官方公告（2025-12-02）', 'Hive Scum 职业页'],
    updated: '2026-12-14'
  },
  {
    id: 'skitarii',
    type: 'class',
    name: '斯基塔里',
    en: 'Skitarii',
    aliases: ['Skitarii', '护教军'],
    badge: '机',
    role: '机械教 / 义体',
    added: 'skitarii',
    brief: '第七职业（2026-06-23）：机械神的义体步兵，带伺服颅骨与机械教造物。',
    sections: [
      { h: '背景', s: 0, p: '机械神教的义体步兵（Skitarii），把机械教从舰上的 NPC 侧第一次搬到玩家侧。' },
      { h: '机制', s: 0, p: '拥有机械教专属武器，并携带伺服颅骨作为战斗支援宠物。' }
    ],
    sources: ['Fatshark 官方公告（2026-06-23）', 'Skitarii 职业页'],
    updated: '2026-12-14'
  },
  {
    id: 'sister-novitiate',
    type: 'class',
    name: '见习修女',
    en: 'Sister Novitiate',
    aliases: ['Sister Novitiate', 'Novitiate'],
    badge: '修',
    role: '信仰 / 近战',
    added: 'sister-novitiate',
    brief: '第八职业（2026-12 待上线）：修女会见习者，带「信仰之举」天赋。',
    sections: [
      { h: '背景', s: 0, p: '来自修女会（Adepta Sororitas）的见习修女，2026 年 11 月公布、计划 12 月上线。' },
      { h: '机制', s: 0, p: '拥有专属武器与「信仰之举」（Acts of Faith）天赋树；尚未上线，细节以官方发布为准。' }
    ],
    sources: ['Fatshark 官方公告（2026-11）', '职业公布页'],
    note: '未上线职业，内容按公布信息收录；上线后复核。',
    updated: '2026-12-14'
  }
);
