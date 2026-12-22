/* 天赋树（构筑栏目用，本站自绘示意数据）：每职业一棵树，坐标 r/c 为本站栅格（r = 层级行，c = 列）。
 * 口径（M1）：
 *  - 节点名与类型：对照社区资料（Fextralife Wiki 职业页 / 构筑页、GamesLantern 构筑页）整理，中文名为本站暂译，以游戏内中文为准；
 *  - 行列位置与连线：本站示意排版，尚未逐条对照游戏内树界面校核（待核项写进 note，不冒充游戏内精确坐标）；
 *  - 树随补丁冻结（patch + checked）；节点名或结构变更时升 patch、改树、追加构筑卡 revs；
 *  - verified:false 的节点只画「待核」占位、不显示名称，也不允许被构筑卡 picked 引用。
 * 规范：id 树内唯一；type ∈ minor | notable | ability | blitz | aura | keystone；edges 两端 id 必须存在。 */
window.TREES = window.TREES || {};

window.TREES.veteran = {
  class: 'veteran',
  patch: '1.14.0',
  checked: '2026-12-22',
  rows: 10,
  cols: 4,
  note: 'M1 试点树：先收录 40 个已核名称节点（社区资料称老兵天赋树共 84 节点，其余节点 v1.22 补入）；行列与连线为本站示意排版，待对照游戏内树界面逐条校核。',
  nodes: [
    // 第 1 层
    { id: 'v-tactical-reload', name: '战术装填', en: 'Tactical Reload', type: 'minor', r: 1, c: 1, verified: true },
    { id: 'v-out-for-blood', name: '嗜血', en: 'Out for Blood', type: 'minor', r: 1, c: 2, verified: true },
    { id: 'v-grenadier', name: '掷弹兵', en: 'Grenadier', type: 'minor', r: 1, c: 3, verified: true },
    { id: 'v-serrated-blade', name: '锯齿刀刃', en: 'Serrated Blade', type: 'minor', r: 1, c: 4, verified: true },
    // 第 2 层
    { id: 'v-trench-drill', name: '战壕格斗训练', en: 'Trench Fighter Drill', type: 'notable', r: 2, c: 1, verified: true },
    { id: 'v-opening-salvo', name: '首轮齐射', en: 'Opening Salvo', type: 'notable', r: 2, c: 2, verified: true },
    { id: 'v-field-improv', name: '战地改装', en: 'Field Improvisation', type: 'notable', r: 2, c: 3, verified: true },
    { id: 'v-tactical-awareness', name: '战术意识', en: 'Tactical Awareness', type: 'notable', r: 2, c: 4, verified: true },
    // 第 3 层：能力 / 闪击
    { id: 'v-executioner-stance', name: '处刑者姿态', en: 'Executioner\'s Stance', type: 'ability', r: 3, c: 1, verified: true },
    { id: 'v-voice-of-command', name: '战吼', en: 'Voice of Command', type: 'ability', r: 3, c: 2, verified: true },
    { id: 'v-krak-grenade', name: '克拉克手雷', en: 'Krak Grenade', type: 'blitz', r: 3, c: 3, verified: true },
    { id: 'v-smoke-grenade', name: '烟雾手雷', en: 'Smoke Grenade', type: 'blitz', r: 3, c: 4, verified: true },
    // 第 4 层：能力 / 闪击 / 光环
    { id: 'v-infiltrate', name: '渗透', en: 'Infiltrate', type: 'ability', r: 4, c: 1, verified: true },
    { id: 'v-shredder-grenade', name: '破片手雷', en: 'Shredder Frag Grenade', type: 'blitz', r: 4, c: 2, verified: true },
    { id: 'v-survivalist', name: '生存主义者', en: 'Survivalist', type: 'aura', r: 4, c: 3, verified: true },
    { id: 'v-close-and-kill', name: '近战格杀', en: 'Close and Kill', type: 'aura', r: 4, c: 4, verified: true },
    // 第 5 层
    { id: 'v-longshot', name: '远射', en: 'Longshot', type: 'notable', r: 5, c: 1, verified: true },
    { id: 'v-covering-fire', name: '掩护火力', en: 'Covering Fire', type: 'notable', r: 5, c: 2, verified: true },
    { id: 'v-fire-team', name: '火力小队', en: 'Fire Team', type: 'aura', r: 5, c: 3, verified: true },
    { id: 'v-killzone', name: '近距击杀区', en: 'Close Quarters Killzone', type: 'notable', r: 5, c: 4, verified: true },
    // 第 6 层
    { id: 'v-deadshot', name: '神射', en: 'Deadshot', type: 'notable', r: 6, c: 1, verified: true },
    { id: 'v-takedown', name: '振奋击杀', en: 'Exhilarating Takedown', type: 'notable', r: 6, c: 2, verified: true },
    { id: 'v-confirmed-kill', name: '确认击杀', en: 'Confirmed Kill', type: 'notable', r: 6, c: 3, verified: true },
    { id: 'v-close-order-drill', name: '近距列阵', en: 'Close Order Drill', type: 'notable', r: 6, c: 4, verified: true },
    // 第 7 层
    { id: 'v-iron-will', name: '钢铁意志', en: 'Iron Will', type: 'notable', r: 7, c: 1, verified: true },
    { id: 'v-lock-and-load', name: '装填锁定', en: 'Lock and Load', type: 'notable', r: 7, c: 2, verified: true },
    { id: 'v-on-your-toes', name: '乘势', en: 'On Your Toes', type: 'notable', r: 7, c: 3, verified: true },
    { id: 'v-heads-down', name: '压制射击', en: 'Keep Their Heads Down!', type: 'notable', r: 7, c: 4, verified: true },
    // 第 8 层
    { id: 'v-rending-strikes', name: '撕裂打击', en: 'Rending Strikes', type: 'notable', r: 8, c: 1, verified: true },
    { id: 'v-fully-loaded', name: '满载', en: 'Fully Loaded', type: 'notable', r: 8, c: 2, verified: true },
    { id: 'v-invigorated', name: '振奋', en: 'Invigorated', type: 'notable', r: 8, c: 3, verified: true },
    { id: 'v-covert-operative', name: '隐蔽行动', en: 'Covert Operative', type: 'notable', r: 8, c: 4, verified: true },
    // 第 9 层
    { id: 'v-superiority-complex', name: '精英猎人', en: 'Superiority Complex', type: 'notable', r: 9, c: 1, verified: true },
    { id: 'v-skirmisher', name: '散兵', en: 'Skirmisher', type: 'notable', r: 9, c: 2, verified: true },
    { id: 'v-exploit-weakness', name: '弱点利用', en: 'Exploit Weakness', type: 'notable', r: 9, c: 3, verified: true },
    { id: 'v-low-profile', name: '低姿态', en: 'Low Profile', type: 'notable', r: 9, c: 4, verified: true },
    // 第 10 层：基石
    { id: 'v-focus-target', name: '焦点目标', en: 'Focus Target!', type: 'keystone', r: 10, c: 1, verified: true },
    { id: 'v-weapons-specialist', name: '武器专家', en: 'Weapons Specialist', type: 'keystone', r: 10, c: 2, verified: true },
    { id: 'v-marksmans-focus', name: '神射手专注', en: 'Marksman\'s Focus', type: 'keystone', r: 10, c: 3, verified: true },
    { id: 'v-leave-no-one', name: '不落一人', en: 'Leave No One Behind', type: 'notable', r: 10, c: 4, verified: true }
  ],
  edges: [
    // 第 1 列
    ['v-tactical-reload', 'v-trench-drill'], ['v-trench-drill', 'v-executioner-stance'], ['v-executioner-stance', 'v-infiltrate'],
    ['v-infiltrate', 'v-longshot'], ['v-longshot', 'v-deadshot'], ['v-deadshot', 'v-iron-will'], ['v-iron-will', 'v-rending-strikes'],
    ['v-rending-strikes', 'v-superiority-complex'], ['v-superiority-complex', 'v-focus-target'],
    // 第 2 列
    ['v-out-for-blood', 'v-opening-salvo'], ['v-opening-salvo', 'v-voice-of-command'], ['v-voice-of-command', 'v-shredder-grenade'],
    ['v-shredder-grenade', 'v-covering-fire'], ['v-covering-fire', 'v-takedown'], ['v-takedown', 'v-lock-and-load'],
    ['v-lock-and-load', 'v-fully-loaded'], ['v-fully-loaded', 'v-skirmisher'], ['v-skirmisher', 'v-weapons-specialist'],
    // 第 3 列
    ['v-grenadier', 'v-field-improv'], ['v-field-improv', 'v-krak-grenade'], ['v-krak-grenade', 'v-survivalist'],
    ['v-survivalist', 'v-fire-team'], ['v-fire-team', 'v-confirmed-kill'], ['v-confirmed-kill', 'v-on-your-toes'],
    ['v-on-your-toes', 'v-invigorated'], ['v-invigorated', 'v-exploit-weakness'], ['v-exploit-weakness', 'v-marksmans-focus'],
    // 第 4 列
    ['v-serrated-blade', 'v-tactical-awareness'], ['v-tactical-awareness', 'v-smoke-grenade'], ['v-smoke-grenade', 'v-close-and-kill'],
    ['v-close-and-kill', 'v-killzone'], ['v-killzone', 'v-close-order-drill'], ['v-close-order-drill', 'v-heads-down'],
    ['v-heads-down', 'v-covert-operative'], ['v-covert-operative', 'v-low-profile'], ['v-low-profile', 'v-leave-no-one'],
    // 同层桥接（示意）
    ['v-voice-of-command', 'v-krak-grenade']
  ]
};

window.TREES.zealot = {
  class: 'zealot',
  patch: '1.14.0',
  checked: '2026-12-22',
  rows: 9,
  cols: 4,
  note: 'M1 试点树：先收录 33 个已核名称节点（社区资料称狂信徒天赋树共 82 节点，其余节点 v1.22 补入）；行列与连线为本站示意排版，待对照游戏内树界面逐条校核。',
  nodes: [
    // 第 1 层
    { id: 'z-blood-redemption', name: '鲜血救赎', en: 'Blood Redemption', type: 'notable', r: 1, c: 1, verified: true },
    { id: 'z-scourge', name: '灾祸', en: 'Scourge', type: 'notable', r: 1, c: 2, verified: true },
    { id: 'z-backstabber', name: '背刺者', en: 'Backstabber', type: 'notable', r: 1, c: 3, verified: true },
    { id: 'z-duellist', name: '决斗者', en: 'Duellist', type: 'notable', r: 1, c: 4, verified: true },
    // 第 2 层
    { id: 'z-until-death', name: '至死不渝', en: 'Until Death', type: 'notable', r: 2, c: 1, verified: true },
    { id: 'z-disdain', name: '蔑视', en: 'Disdain', type: 'notable', r: 2, c: 2, verified: true },
    { id: 'z-sustained-assault', name: '持续突击', en: 'Sustained Assault', type: 'notable', r: 2, c: 3, verified: true },
    { id: 'z-vicious-offering', name: '凶戾献祭', en: 'Vicious Offering', type: 'notable', r: 2, c: 4, verified: true },
    // 第 3 层：能力 / 闪击
    { id: 'z-chorus', name: '灵性坚韧咏唱', en: 'Chorus of Spiritual Fortitude', type: 'ability', r: 3, c: 1, verified: true },
    { id: 'z-blades-of-faith', name: '信仰之刃', en: 'Blades of Faith', type: 'blitz', r: 3, c: 2, verified: true },
    { id: 'z-immolation-grenade', name: '焚身手雷', en: 'Immolation Grenade', type: 'blitz', r: 3, c: 3, verified: true },
    { id: 'z-fury-of-faithful', name: '忠信之怒', en: 'Fury of the Faithful', type: 'ability', r: 3, c: 4, verified: true },
    // 第 4 层：能力 / 闪击 / 光环
    { id: 'z-shroudfield', name: '遮蔽之域', en: 'Shroudfield', type: 'ability', r: 4, c: 1, verified: true },
    { id: 'z-stunstorm-grenade', name: '震爆手雷', en: 'Stunstorm Grenade', type: 'blitz', r: 4, c: 2, verified: true },
    { id: 'z-benediction', name: '祝福', en: 'Benediction', type: 'aura', r: 4, c: 3, verified: true },
    { id: 'z-zealous', name: '狂热', en: 'Zealous', type: 'aura', r: 4, c: 4, verified: true },
    // 第 5 层
    { id: 'z-punishment', name: '惩罚', en: 'Punishment', type: 'notable', r: 5, c: 1, verified: true },
    { id: 'z-desperation', name: '绝望', en: 'Desperation', type: 'notable', r: 5, c: 2, verified: true },
    { id: 'z-thy-wrath', name: '神速之怒', en: 'Thy Wrath be Swift', type: 'notable', r: 5, c: 3, verified: true },
    { id: 'z-beacon-of-purity', name: '净化信标', en: 'Beacon of Purity', type: 'aura', r: 5, c: 4, verified: true },
    // 第 6 层
    { id: 'z-invigorating-revelation', name: '振奋启示', en: 'Invigorating Revelation', type: 'notable', r: 6, c: 1, verified: true },
    { id: 'z-faithful-frenzy', name: '虔诚狂热', en: 'Faithful Frenzy', type: 'notable', r: 6, c: 2, verified: true },
    { id: 'z-invocation-of-death', name: '死亡祈召', en: 'Invocation of Death', type: 'notable', r: 6, c: 3, verified: true },
    { id: 'z-holy-revenant', name: '神圣亡魂', en: 'Holy Revenant', type: 'notable', r: 6, c: 4, verified: true },
    // 第 7 层
    { id: 'z-blinded-by-blood', name: '血盲', en: 'Blinded by Blood', type: 'notable', r: 7, c: 1, verified: true },
    { id: 'z-no-respite', name: '不息', en: 'No Respite', type: 'notable', r: 7, c: 2, verified: true },
    { id: 'z-retaliatory-defence', name: '反击防御', en: 'Retaliatory Defence', type: 'notable', r: 7, c: 3, verified: true },
    { id: 'z-prime-target', name: '首要目标', en: 'Prime Target', type: 'notable', r: 7, c: 4, verified: true },
    // 第 8 层
    { id: 'z-impassible', name: '不可逾越', en: 'Impassible', type: 'notable', r: 8, c: 1, verified: true },
    { id: 'z-against-the-odds', name: '逆势而为', en: 'Against the Odds', type: 'notable', r: 8, c: 2, verified: true },
    // 第 9 层：基石
    { id: 'z-blazing-piety', name: '炽热虔诚', en: 'Blazing Piety', type: 'keystone', r: 9, c: 1, verified: true },
    { id: 'z-inexorable-judgement', name: '无情裁决', en: 'Inexorable Judgement', type: 'keystone', r: 9, c: 2, verified: true },
    { id: 'z-martyrdom', name: '殉道', en: 'Martyrdom', type: 'keystone', r: 9, c: 3, verified: true }
  ],
  edges: [
    // 第 1 列
    ['z-blood-redemption', 'z-until-death'], ['z-until-death', 'z-chorus'], ['z-chorus', 'z-shroudfield'],
    ['z-shroudfield', 'z-punishment'], ['z-punishment', 'z-invigorating-revelation'], ['z-invigorating-revelation', 'z-blinded-by-blood'],
    ['z-blinded-by-blood', 'z-impassible'], ['z-impassible', 'z-blazing-piety'],
    // 第 2 列
    ['z-scourge', 'z-disdain'], ['z-disdain', 'z-blades-of-faith'], ['z-blades-of-faith', 'z-stunstorm-grenade'],
    ['z-stunstorm-grenade', 'z-desperation'], ['z-desperation', 'z-faithful-frenzy'], ['z-faithful-frenzy', 'z-no-respite'],
    ['z-no-respite', 'z-against-the-odds'], ['z-against-the-odds', 'z-inexorable-judgement'],
    // 第 3 列
    ['z-backstabber', 'z-sustained-assault'], ['z-sustained-assault', 'z-immolation-grenade'], ['z-immolation-grenade', 'z-benediction'],
    ['z-benediction', 'z-thy-wrath'], ['z-thy-wrath', 'z-invocation-of-death'], ['z-invocation-of-death', 'z-retaliatory-defence'],
    ['z-retaliatory-defence', 'z-martyrdom'],
    // 第 4 列
    ['z-duellist', 'z-vicious-offering'], ['z-vicious-offering', 'z-fury-of-faithful'], ['z-fury-of-faithful', 'z-zealous'],
    ['z-zealous', 'z-beacon-of-purity'], ['z-beacon-of-purity', 'z-holy-revenant'], ['z-holy-revenant', 'z-prime-target'],
    // 同层桥接（示意）
    ['z-chorus', 'z-blades-of-faith']
  ]
};
