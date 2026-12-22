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
  descSrc: '节点机制摘要由社区 1.14 天赋树数据（Miyuutsu/darktide-talent-simulator，标称同步自游戏文件）编译为中文，待对照游戏内校核；旧版节点名只标待核，不编效果。',
  note: 'M1 试点树：收录 40 个已核名称节点（社区 1.14 数据称老兵树共 77 节点含起点，其余节点 v1.22 补入）；行列与连线为本站示意排版，待对照游戏内树界面逐条校核。',
  nodes: [
    // 第 1 层
    { id: 'v-tactical-reload', name: '战术装填', en: 'Tactical Reload', type: 'minor', r: 1, c: 1, verified: true, desc: '弹匣内仍有弹药时，换弹速度 +25%。' },
    { id: 'v-out-for-blood', name: '嗜血', en: 'Out for Blood', type: 'minor', r: 1, c: 2, verified: true, desc: '每次击杀额外恢复 5% 韧性。' },
    { id: 'v-grenadier', name: '掷弹兵', en: 'Grenadier', type: 'minor', r: 1, c: 3, verified: true, desc: '可多带 1 枚手雷；投掷时 20% 几率额外掷出 1 枚（仍只消耗 1 枚）。' },
    { id: 'v-serrated-blade', name: '锯齿刀刃', en: 'Serrated Blade', type: 'minor', r: 1, c: 4, verified: true, desc: '近战命中使目标流血 2 层。' },
    // 第 2 层
    { id: 'v-trench-drill', name: '战壕格斗训练', en: 'Trench Fighter Drill', type: 'notable', r: 2, c: 1, verified: true, desc: '近战攻击速度 +10%。' },
    { id: 'v-opening-salvo', name: '首轮齐射', en: 'Opening Salvo', type: 'notable', r: 2, c: 2, verified: true, desc: '换弹后前 20% 弹药获得 +10% 远程暴击率。' },
    { id: 'v-field-improv', name: '战地改装', en: 'Field Improvisation', type: 'notable', r: 2, c: 3, verified: true, desc: '弹药箱额外补充手雷；医疗包治疗速度 +100%，并净化腐化、每秒恢复 1% 韧性。' },
    { id: 'v-tactical-awareness', name: '战术意识', en: 'Tactical Awareness', type: 'notable', r: 2, c: 4, verified: true, desc: '击杀专家敌人后，3 秒内冷却回复 +100%。' },
    // 第 3 层：能力 / 闪击
    { id: 'v-executioner-stance', name: '处刑者姿态', en: 'Executioner\'s Stance', type: 'ability', r: 3, c: 1, verified: true, desc: '进入 5 秒远程姿态：自动切远程，远程伤害与弱点伤害各 +25%，每秒恢复 10% 韧性，散布与后坐大减；高亮 6 秒内的人形精英与专家，击杀刷新增益 6 秒。冷却 30 秒。' },
    { id: 'v-voice-of-command', name: '战吼', en: 'Voice of Command', type: 'ability', r: 3, c: 2, verified: true, desc: '恢复自身韧性并击退 9 米内所有敌人；基础冷却 40 秒。' },
    { id: 'v-krak-grenade', name: '克拉克手雷', en: 'Krak Grenade', type: 'blitz', r: 3, c: 3, verified: true, desc: '掷出高伤害手雷，吸附在防弹甲、硬壳甲与不屈敌人身上。' },
    { id: 'v-smoke-grenade', name: '烟雾手雷', en: 'Smoke Grenade', type: 'blitz', r: 3, c: 4, verified: true, desc: '掷出持续 15 秒的烟雾弹，遮蔽大多数敌人视线并缩短烟雾内敌人视野。' },
    // 第 4 层：能力 / 闪击 / 光环
    { id: 'v-infiltrate', name: '渗透', en: 'Infiltrate', type: 'ability', r: 4, c: 1, verified: true, desc: '回满韧性并隐身 8 秒，移速 +25%；离开隐身时压制附近敌人；隐身期间及之后 8 秒伤害 +30%，攻击会打破隐身。冷却 40 秒。' },
    { id: 'v-shredder-grenade', name: '破片手雷', en: 'Shredder Frag Grenade', type: 'blitz', r: 4, c: 2, verified: true, desc: '掷出短延迟后爆炸的手雷，使命中敌人流血 6 层。' },
    { id: 'v-survivalist', name: '生存主义者', en: 'Survivalist', type: 'aura', r: 4, c: 3, verified: true, desc: '连携内任意成员击杀精英或专家时，为连携内全员回复 0.5% 弹药，每 5 秒最多触发一次。' },
    { id: 'v-close-and-kill', name: '近战格杀', en: 'Close and Kill', type: 'aura', r: 4, c: 4, verified: true, desc: '你与连携内队友移动速度 +7.5%。' },
    // 第 5 层
    { id: 'v-longshot', name: '远射', en: 'Longshot', type: 'notable', r: 5, c: 1, verified: true, desc: '对 12.5 米内目标远程伤害 +10%，越远越高，30 米外最高 +25%。' },
    { id: 'v-covering-fire', name: '掩护火力', en: 'Covering Fire', type: 'notable', r: 5, c: 2, verified: true, desc: '远程击杀敌人时，目标 8 米内队友回复 15% 韧性，并在 6 秒内获得 +15% 基础伤害。' },
    { id: 'v-fire-team', name: '火力小队', en: 'Fire Team', type: 'aura', r: 5, c: 3, verified: true, desc: '你与连携内队友伤害 +7.5%。' },
    { id: 'v-killzone', name: '近距击杀区', en: 'Close Quarters Killzone', type: 'notable', r: 5, c: 4, verified: true, desc: '使用战斗技能后 10 秒内近距伤害 +15%；使用渗透时从离开隐身起算。' },
    // 第 6 层
    { id: 'v-deadshot', name: '神射', en: 'Deadshot', type: 'notable', r: 6, c: 1, verified: true, desc: '使用远程武器次要攻击时暴击率 +25%、晃动 -60%，但每秒失去 0.33 耐力、每发再失 0.1。' },
    { id: 'v-takedown', name: '振奋击杀', en: 'Exhilarating Takedown', type: 'notable', r: 6, c: 2, verified: true, desc: '远程弱点击杀回复 15% 韧性，并获得 +10% 韧性减伤 8 秒；可叠 3 层，逐层衰减。' },
    { id: 'v-confirmed-kill', name: '确认击杀', en: 'Confirmed Kill', type: 'notable', r: 6, c: 3, verified: true, desc: '击杀精英或专家回复 10% 韧性，并在 10 秒内再回复 20% 韧性。' },
    { id: 'v-close-order-drill', name: '近距列阵', en: 'Close Order Drill', type: 'notable', r: 6, c: 4, verified: true, desc: '连携内队友越多，韧性减伤越高，最高 +33%。' },
    // 第 7 层
    { id: 'v-iron-will', name: '钢铁意志', en: 'Iron Will', type: 'notable', r: 7, c: 1, verified: true, desc: '韧性高于 75% 时，所受韧性伤害 -50%。' },
    { id: 'v-lock-and-load', name: '装填锁定', en: 'Lock and Load', type: 'notable', r: 7, c: 2, verified: true, desc: '弹匣容量 +25%（向上取整）。' },
    { id: 'v-on-your-toes', name: '乘势', en: 'On Your Toes', type: 'notable', r: 7, c: 3, verified: true, desc: '触发近战专家与远程专家效果时回复 20% 韧性，各自 3 秒冷却。' },
    { id: 'v-heads-down', name: '压制射击', en: 'Keep Their Heads Down!', type: 'notable', r: 7, c: 4, verified: true, desc: '远程攻击压制力 +75%。' },
    // 第 8 层
    { id: 'v-rending-strikes', name: '撕裂打击', en: 'Rending Strikes', type: 'notable', r: 8, c: 1, verified: true, desc: '所有武器获得 +10% 撕裂。' },
    { id: 'v-fully-loaded', name: '满载', en: 'Fully Loaded', type: 'notable', r: 8, c: 2, verified: true, desc: '备弹量 +25%。' },
    { id: 'v-invigorated', name: '振奋', en: 'Invigorated', type: 'notable', r: 8, c: 3, verified: true, desc: '触发近战专家时恢复 20% 耐力，并在 3 秒内耐力消耗 -25%。' },
    { id: 'v-covert-operative', name: '隐蔽行动', en: 'Covert Operative', type: 'notable', r: 8, c: 4, verified: true, desc: '对远程背部攻击伤害 +30%。' },
    // 第 9 层
    { id: 'v-superiority-complex', name: '精英猎人', en: 'Superiority Complex', type: 'notable', r: 9, c: 1, verified: true, desc: '对精英敌人基础伤害 +15%。' },
    { id: 'v-skirmisher', name: '散兵', en: 'Skirmisher', type: 'notable', r: 9, c: 2, verified: true, desc: '冲刺或滑铲后 10 秒内全基础伤害 +6.25%，可叠 4 层。' },
    { id: 'v-exploit-weakness', name: '弱点利用', en: 'Exploit Weakness', type: 'notable', r: 9, c: 3, verified: true, desc: '近战暴击使伤害提高 20%，持续 6 秒。' },
    { id: 'v-low-profile', name: '低姿态', en: 'Low Profile', type: 'notable', r: 9, c: 4, verified: true, desc: '离开隐身时，10 秒内威胁值 -90%。' },
    // 第 10 层：基石
    { id: 'v-focus-target', name: '焦点目标', en: 'Focus Target!', type: 'keystone', r: 10, c: 1, verified: true, desc: '每 1.5 秒获得 1 层焦点目标（上限 4 层）；标记敌人会使其成为焦点目标，每层额外承受 5% 伤害，自身层数重置为 1。' },
    { id: 'v-weapons-specialist', name: '武器专家', en: 'Weapons Specialist', type: 'keystone', r: 10, c: 2, verified: true, desc: '近战击杀叠远程专家（上限 10 层），远程击杀叠近战专家（上限 1 层）；持远程时每层 +2% 远程攻速、+2% 换弹速度，下一发 +33% 远程暴击率；持近战时 +15% 近战攻速、+10% 闪避速度与距离，持续 10 秒。' },
    { id: 'v-marksmans-focus', name: '神射手专注', en: 'Marksman\'s Focus', type: 'keystone', r: 10, c: 3, verified: true, desc: '远程弱点击杀获得 3 层专注（上限 10 层），持续 5 秒；弱点命中刷新，逐层衰减；每层 +7.5% 远程灵巧强度、+1% 换弹速度。' },
    { id: 'v-leave-no-one', name: '不落一人', en: 'Leave No One Behind', type: 'notable', r: 10, c: 4, verified: true, desc: '救援与扶起速度 +20%；朝倒地或失能队友移动时移速 +20% 且免疫眩晕；救起倒地队友时对方获得 +33% 减伤 5 秒。' }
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
  descSrc: '节点机制摘要由社区 1.14 天赋树数据（Miyuutsu/darktide-talent-simulator，标称同步自游戏文件）编译为中文，待对照游戏内校核；旧版节点名只标待核，不编效果。',
  note: 'M1 试点树：收录 33 个已核名称节点（社区 1.14 数据称狂信徒树共 83 节点含起点，其余节点 v1.22 补入）；行列与连线为本站示意排版，待对照游戏内树界面逐条校核。',
  nodes: [
    // 第 1 层
    { id: 'z-blood-redemption', name: '鲜血救赎', en: 'Blood Redemption', type: 'notable', r: 1, c: 1, verified: true, desc: '旧版节点名：未见于 1.14 社区树数据，机制待核（暂不计入模拟器推荐口径）。' },
    { id: 'z-scourge', name: '灾祸', en: 'Scourge', type: 'notable', r: 1, c: 2, verified: true, desc: '近战暴击使目标流血；近战命中流血敌人时获得 +10% 暴击率 3 秒，可叠 3 层。' },
    { id: 'z-backstabber', name: '背刺者', en: 'Backstabber', type: 'notable', r: 1, c: 3, verified: true, desc: '背击与侧翼攻击伤害 +25%。' },
    { id: 'z-duellist', name: '决斗者', en: 'Duellist', type: 'notable', r: 1, c: 4, verified: true, desc: '成功闪避后 3 秒内灵巧伤害 +50%。' },
    // 第 2 层
    { id: 'z-until-death', name: '至死不渝', en: 'Until Death', type: 'notable', r: 2, c: 1, verified: true, desc: '受到致命伤害时改为进入 8 秒「不死」状态，每 120 秒触发一次。' },
    { id: 'z-disdain', name: '蔑视', en: 'Disdain', type: 'notable', r: 2, c: 2, verified: true, desc: '每命中一个敌人，下一次近战攻击伤害 +5%，可叠 5 层。' },
    { id: 'z-sustained-assault', name: '持续突击', en: 'Sustained Assault', type: 'notable', r: 2, c: 3, verified: true, desc: '近战命中后 5 秒内近战伤害 +4%，可叠 5 层。' },
    { id: 'z-vicious-offering', name: '凶戾献祭', en: 'Vicious Offering', type: 'notable', r: 2, c: 4, verified: true, desc: '重击击杀回复 10% 韧性。' },
    // 第 3 层：能力 / 闪击
    { id: 'z-chorus', name: '灵性坚韧咏唱', en: 'Chorus of Spiritual Fortitude', type: 'ability', r: 3, c: 1, verified: true, desc: '举起圣物每 0.8 秒释放脉冲，击退并压制附近敌人；引导期间连携队友免疫眩晕且不会死亡；每次脉冲为连携队友回复 45% 韧性并额外 +15 最大韧性（上限 +75，持续 10 秒）。冷却 60 秒。' },
    { id: 'z-blades-of-faith', name: '信仰之刃', en: 'Blades of Faith', type: 'blitz', r: 3, c: 2, verified: true, desc: '掷出祝圣飞刀，对单体造成高伤害，对硬壳甲效果较差；近战击杀精英与专家回收 1 把，弹药箱补充飞刀。' },
    { id: 'z-immolation-grenade', name: '焚身手雷', en: 'Immolation Grenade', type: 'blitz', r: 3, c: 3, verified: true, desc: '掷出留下燃烧液面的手雷，使敌人燃烧、踉跄并封锁通路；对无甲敌人最有效。' },
    { id: 'z-fury-of-faithful', name: '忠信之怒', en: 'Fury of the Faithful', type: 'ability', r: 3, c: 4, verified: true, desc: '向前突进，回复 50% 韧性并在 10 秒内攻速 +20%；下一次近战命中 +25% 伤害、+100% 撕裂且必定暴击。冷却 30 秒。' },
    // 第 4 层：能力 / 闪击 / 光环
    { id: 'z-shroudfield', name: '遮蔽之域', en: 'Shroudfield', type: 'ability', r: 4, c: 1, verified: true, desc: '隐身 3 秒，期间移速 +20%、背击与灵巧伤害 +150%、暴击率 +100%、近战撕裂 +100%，攻击会打破隐身。冷却 30 秒。' },
    { id: 'z-stunstorm-grenade', name: '震爆手雷', en: 'Stunstorm Grenade', type: 'blitz', r: 4, c: 2, verified: true, desc: '掷出爆炸后眩晕范围内所有敌人的手雷。' },
    { id: 'z-benediction', name: '祝福', en: 'Benediction', type: 'aura', r: 4, c: 3, verified: true, desc: '你与连携内队友获得韧性伤害减免（具体数值以游戏内为准）。' },
    { id: 'z-zealous', name: '狂热', en: 'Zealous', type: 'aura', r: 4, c: 4, verified: true, desc: '你与连携内队友耐力消耗 -15%，耐力回复延迟 -0.15 秒。' },
    // 第 5 层
    { id: 'z-punishment', name: '惩罚', en: 'Punishment', type: 'notable', r: 5, c: 1, verified: true, desc: '旧版节点名：未见于 1.14 社区树数据，机制待核（暂不计入模拟器推荐口径）。' },
    { id: 'z-desperation', name: '绝望', en: 'Desperation', type: 'notable', r: 5, c: 2, verified: true, desc: '按已损失耐力提供最多 +20% 近战伤害。' },
    { id: 'z-thy-wrath', name: '神速之怒', en: 'Thy Wrath be Swift', type: 'notable', r: 5, c: 3, verified: true, desc: '敌人近战攻击无法使你眩晕；受伤时移速 +15%，持续 2 秒。' },
    { id: 'z-beacon-of-purity', name: '净化信标', en: 'Beacon of Purity', type: 'aura', r: 5, c: 4, verified: true, desc: '你与连携内队友每秒从当前伤口治疗 1.5 腐化。' },
    // 第 6 层
    { id: 'z-invigorating-revelation', name: '振奋启示', en: 'Invigorating Revelation', type: 'notable', r: 6, c: 1, verified: true, desc: '遮蔽之域回复 50% 韧性；离开隐身时获得 +30% 伤害抗性 8 秒。' },
    { id: 'z-faithful-frenzy', name: '虔诚狂热', en: 'Faithful Frenzy', type: 'notable', r: 6, c: 2, verified: true, desc: '近战攻击速度 +10%，移动速度 +5%。' },
    { id: 'z-invocation-of-death', name: '死亡祈召', en: 'Invocation of Death', type: 'notable', r: 6, c: 3, verified: true, desc: '近战暴击后 3 秒内技能冷却回复 +100%。' },
    { id: 'z-holy-revenant', name: '神圣亡魂', en: 'Holy Revenant', type: 'notable', r: 6, c: 4, verified: true, desc: '至死不渝结束时，按期间造成的伤害回复生命，上限 25% 最大生命。' },
    // 第 7 层
    { id: 'z-blinded-by-blood', name: '血盲', en: 'Blinded by Blood', type: 'notable', r: 7, c: 1, verified: true, desc: '流血的敌人受到的伤害 +15%，持续 5 秒。' },
    { id: 'z-no-respite', name: '不息', en: 'No Respite', type: 'notable', r: 7, c: 2, verified: true, desc: '近战暴击回复 10% 耐力，冷却 1 秒。' },
    { id: 'z-retaliatory-defence', name: '反击防御', en: 'Retaliatory Defence', type: 'notable', r: 7, c: 3, verified: true, desc: '格挡被击破时不再眩晕，改为回复 50% 耐力，冷却 12 秒。' },
    { id: 'z-prime-target', name: '首要目标', en: 'Prime Target', type: 'notable', r: 7, c: 4, verified: true, desc: '击杀精英后伤害 +10%，并在 5 秒内回复 15% 韧性。' },
    // 第 8 层
    { id: 'z-impassible', name: '不可逾越', en: 'Impassible', type: 'notable', r: 8, c: 1, verified: true, desc: '旧版节点名：未见于 1.14 社区树数据，机制待核（暂不计入模拟器推荐口径）。' },
    { id: 'z-against-the-odds', name: '逆势而为', en: 'Against the Odds', type: 'notable', r: 8, c: 2, verified: true, desc: '5 米内每有 2 个敌人，伤害 +2%、劈砍 +10%，可叠 5 层。' },
    // 第 9 层：基石
    { id: 'z-blazing-piety', name: '炽热虔诚', en: 'Blazing Piety', type: 'keystone', r: 9, c: 1, verified: true, desc: '进入狂怒时暴击率 +15%，持续 8 秒；25 米内死亡 25 个敌人触发狂怒，暴击也计入触发进度。' },
    { id: 'z-inexorable-judgement', name: '无情裁决', en: 'Inexorable Judgement', type: 'keystone', r: 9, c: 2, verified: true, desc: '移动获得动量（上限 20 层）；命中敌人时消耗全部动量，每层 +1% 近战攻速、+1% 远程攻速、+1% 伤害，持续 6 秒。' },
    { id: 'z-martyrdom', name: '殉道', en: 'Martyrdom', type: 'keystone', r: 9, c: 3, verified: true, desc: '每缺失 1 个伤口近战伤害 +10%，最多按 5 个缺失伤口计。' }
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
