/* 构筑卡（建议层 · 补丁快照）。
 * 口径（M1）：
 *  - 每张卡 = 一个补丁快照（patch + checked + basis）；数值只进 mechanics，一条一值一带 src；正文不复述数字。
 *  - 树已绘制的老兵 / 狂信徒：setup 四格写节点 id，picked 写选中的节点 id（每节点 1 点，数量必须等于 points.spent 合计），picked 只能是 verified 节点。
 *  - 其余 6 职业 M1 未画树：setup 为文字，picked 留空；树图与节点 id 待 v1.22 补齐（校验器对无树职业跳过 picked / setup id 校验）。
 *  - refs 为社区参考（只作线索与出处，不计入 sources 权威性）；sources 必须含「游戏内」或「补丁」来源。
 *  - 改数值 = 升 patch + 追加 revs；历史不改写。 */
window.BUILD_ENVS = [
  { id: 'base', zh: '常规 · 金级' },
  { id: 'auric', zh: '金级 · 漩涡' },
  { id: 'havoc', zh: 'Havoc 终局' },
  { id: 'mortis', zh: '死灵试炼' },
  { id: 'expedition', zh: '远征' },
  { id: 'leveling', zh: '升级途' }
];
window.BUILD_ROLES = ['清潮', '单体', '控场', '坦克', '支援', '灵能', '全能'];
window.MECH_TAGS = ['天赋', '技能', '武器', '祝福', '专长', '其他'];
window.BUILD_ALIASES = { '金漩涡': '金级 · 漩涡', 'Auric Maelstrom': '金级 · 漩涡', 'H40': 'Havoc 40', '开祷': 'Chorus of Spiritual Fortitude' };
window.BUILD_MODES = { meta: '通用', niche: '特化', fun: '整活' };
window.BUILD_BASIS = { tested: '实测', theory: '理论' };

window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [], weapons: [], builds: [] };
window.DB.builds = window.DB.builds || [];

window.DB.builds.push(
  /* ============ 1 / 8  老兵 · 动力剑 · 金级通用（树已绘，M1 试点） ============ */
  {
    id: 'veteran-power-sword-base',
    type: 'build',
    class: 'veteran',
    name: '老兵 · 动力剑 · 金级通用',
    en: 'Veteran · Power Sword · Auric Generalist',
    badge: '老',
    role: '清潮',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'power-sword', ranged: 'plasma-gun' },
    setup: { keystone: 'v-focus-target', ability: 'v-voice-of-command', blitz: 'v-krak-grenade', aura: 'v-survivalist' },
    picked: [
      'v-tactical-reload', 'v-out-for-blood', 'v-grenadier', 'v-serrated-blade',
      'v-trench-drill', 'v-opening-salvo', 'v-field-improv', 'v-tactical-awareness',
      'v-voice-of-command', 'v-krak-grenade', 'v-survivalist',
      'v-longshot', 'v-covering-fire',
      'v-deadshot', 'v-takedown', 'v-confirmed-kill', 'v-close-order-drill',
      'v-iron-will', 'v-lock-and-load', 'v-heads-down',
      'v-rending-strikes', 'v-fully-loaded',
      'v-superiority-complex', 'v-skirmisher', 'v-exploit-weakness',
      'v-focus-target'
    ],
    points: { total: 30, spent: [{ k: '左线', n: 9 }, { k: '中线', n: 9 }, { k: '右线', n: 8 }] },
    brief: '战吼保命 + 生存主义者补弹：金级野队最稳的老兵模板，靠标记与撕裂处理重甲与专家。',
    sections: [
      { h: '核心思路', p: '以战吼的团队韧性与击退做保底，生存主义者补足弹药循环；输出端靠标记与撕裂处理重甲与远程专家，不追求单点爆发。', s: 0 },
      { h: '天赋路径', p: '中线拿战吼与克拉克手雷，向下取确认击杀、钢铁意志与装填锁定；左线补远射、神射与撕裂打击，收尾点焦点目标做团队增伤。', s: 0 },
      { h: '武器联动', p: '动力剑负责近战清潮与充能劈砍，等离子枪点杀重甲与专家；动力循环与对狂人/硬壳专长优先给主武器。', s: 0 },
      { h: '可换与不点', p: '缺控可把克拉克手雷换成破片手雷；队伍已有稳定标记时，焦点目标可换武器专家；烟雾手雷与渗透不建议放这套里。', s: 0 },
      { h: '输出循环', p: '接敌前先标记重点目标，近战用充能轻击清潮；压力上来用战吼打断，再用等离子处理被标记的专家。', s: 0 },
      { h: '版本备注', p: '1.14.0 移除多项过路节点并上调远程伤害，老兵节点更宽松；天赋中文名为站点暂译，以游戏内中文为准。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '战吼', v: '冷却 40 秒；恢复自身韧性并击退 9 米内敌人', src: '游戏内描述' },
      { tag: '天赋', k: '焦点目标', v: '每 1.5 秒叠 1 层焦点（上限 4 层）；标记敌人按层数额外承受伤害', src: '游戏内描述' },
      { tag: '天赋', k: '生存主义者', v: '连携内击杀精英 / 专家恢复 1% 弹药，冷却 5 秒', src: '游戏内描述' },
      { tag: '天赋', k: '钢铁意志', v: '韧性高于 75% 时降低所受韧性伤害', src: '游戏内描述' },
      { tag: '天赋', k: '撕裂打击', v: '攻击附带撕裂，提高对护甲目标的伤害效率', src: '游戏内描述' },
      { tag: '祝福', k: '动力循环', v: '充能攻击额外多 2 段；充能命中冲击力 +10%', src: '游戏内描述' },
      { tag: '专长', k: '对狂人 / 对硬壳', v: '专长词条提供 +10–25% 对狂人、+10–25% 对硬壳伤害（按词条等级）', src: '游戏内描述' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/9a60607c-f220-4903-9931-f21cb4cf0785/auric-maelstrom-lazy-mans-1-build-wonder', author: 'jujubes69', updated: '2026-12-22' },
      { site: 'B站', url: 'https://www.bilibili.com/opus/983640496843784201', author: 'B站专栏《老兵配装bd攻略 26年12月版》', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Veteran_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 游戏内描述核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明', 'Fextralife Wiki（节点名参考）'],
    note: '天赋中文名为本站暂译，以游戏内中文为准；树图行列与连线为示意排版，待对照游戏内校核；basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 2 / 8  狂信徒 · 重型开膛剑 · 金级通用（树已绘，M1 试点） ============ */
  {
    id: 'zealot-eviscerator-base',
    type: 'build',
    class: 'zealot',
    name: '狂信徒 · 重型开膛剑 · 金级通用',
    en: 'Zealot · Heavy Eviscerator · Auric Martyr',
    badge: '狂',
    role: '单体',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'heavy-eviscerator', ranged: 'quickdraw-stub-revolver' },
    setup: { keystone: 'z-martyrdom', ability: 'z-chorus', blitz: 'z-blades-of-faith', aura: 'z-benediction' },
    picked: [
      'z-blood-redemption', 'z-scourge', 'z-backstabber', 'z-duellist',
      'z-until-death', 'z-disdain', 'z-sustained-assault', 'z-vicious-offering',
      'z-chorus', 'z-blades-of-faith', 'z-benediction',
      'z-punishment', 'z-desperation', 'z-thy-wrath',
      'z-invigorating-revelation', 'z-faithful-frenzy', 'z-invocation-of-death', 'z-holy-revenant',
      'z-blinded-by-blood', 'z-no-respite', 'z-retaliatory-defence', 'z-prime-target',
      'z-impassible', 'z-against-the-odds',
      'z-martyrdom'
    ],
    points: { total: 30, spent: [{ k: '左线', n: 9 }, { k: '中线', n: 8 }, { k: '右线', n: 8 }] },
    brief: '开祷殉道流：开祷给团队无敌与回韧窗口，殉道把缺失伤口换成近战伤害，卖血换输出。',
    sections: [
      { h: '核心思路', p: '开祷提供团队无敌与韧性回复窗口，殉道把缺失的伤口直接换成近战伤害；整套围绕卖血—回血—再开祷的循环运转。', s: 0 },
      { h: '天赋路径', p: '左线取鲜血救赎、至死不渝与殉道，中线补持续突击、虔诚狂热与死亡祈召，右线点决斗者、凶戾献祭与神圣亡魂保命。', s: 0 },
      { h: '武器联动', p: '重型开膛剑的重击横扫吃近战攻速与暴击冷却缩减；左轮专门点名远处的狙击手与远程专家，不拿去对潮。', s: 0 },
      { h: '可换与不点', p: '生存压力小可把保命点换成背刺者打爆发；信仰之刃可换焚身手雷清潮；遮蔽之域与忠信之怒不在这套路线内。', s: 0 },
      { h: '输出循环', p: '开祷顶住第一波压力，靠开膛剑重击清潮并触发虔诚狂热；血量下降后进入殉道输出窗口，危险时用至死不渝与神圣亡魂拉回来。', s: 0 },
      { h: '版本备注', p: '1.14.0 未见狂信徒核心机制重做；天赋中文名为站点暂译，以游戏内中文为准。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '灵性坚韧咏唱', v: '每 0.8 秒脉冲一次；连携内队友无敌并免疫硬直，每次回复 45% 韧性；冷却 60 秒', src: '游戏内描述' },
      { tag: '天赋', k: '殉道', v: '每缺失 1 个伤口 +10% 近战伤害，最多 5 层', src: '游戏内描述' },
      { tag: '天赋', k: '至死不渝', v: '受到致命伤害改为 5 秒无敌，每 120 秒触发一次', src: '游戏内描述' },
      { tag: '天赋', k: '神圣亡魂', v: '至死不渝结束时按期间造成的伤害回复生命，上限 25% 最大生命', src: '游戏内描述' },
      { tag: '天赋', k: '虔诚狂热', v: '近战攻击速度 +10%', src: '游戏内描述' },
      { tag: '天赋', k: '死亡祈召', v: '近战暴击使技能冷却回复 +100%，持续 3.25 秒', src: '游戏内描述' },
      { tag: '专长', k: '对防弹 / 对硬壳', v: '专长词条提供 +10–25% 对防弹、+10–25% 对硬壳伤害（按词条等级）', src: '游戏内描述' }
    ],
    refs: [
      { site: 'B站', url: 'https://www.bilibili.com/opus/772998344329920521', author: 'B站专栏《狂信徒全武器天赋配装推荐 26/12 版》', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Zealot_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 游戏内描述核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明', 'Fextralife Wiki（节点名参考）'],
    note: '天赋中文名为本站暂译，以游戏内中文为准；树图行列与连线为示意排版，待对照游戏内校核；basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 3 / 8  灵能者 · 烈焰力场剑 · 金级通用（树待 v1.22） ============ */
  {
    id: 'psyker-force-sword-base',
    type: 'build',
    class: 'psyker',
    name: '灵能者 · 烈焰力场剑 · 金级通用',
    en: 'Psyker · Blaze Force Sword · Auric Soulblaze',
    badge: '灵',
    role: '灵能',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'blaze-force-sword', ranged: 'inferno-force-staff' },
    setup: { keystone: 'Warp Siphon（亚空间虹吸）', ability: 'Venting Shriek（慰藉尖啸）', blitz: 'Brain Rupture（脑裂）', aura: 'Kinetic Presence（动能威压）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '法杖灵魂火清潮：用持续灼烧处理密集群怪，再以脑裂与动能威压处理远处专家；核心矛盾是危力管理。',
    sections: [
      { h: '核心思路', p: '法杖灵魂火清潮：用持续灼烧处理密集群怪，再以脑裂与动能威压处理远处专家；核心矛盾是危力管理而非爆发。', s: 0 },
      { h: '天赋路径', p: '先点 Warp Rider 与 Focused Warp 拉高全局与亚空间伤害，再走灵魂火链：Perilous Combustion、Souldrinker、Wildfire；防御端取 Warp Ghost 与 One with the Warp。', s: 0 },
      { h: '武器联动', p: '炼狱力场杖叠灵魂火，烈焰力场剑补近战自保；法杖吃面板与祝福，低属性阶段先靠 Assail 与近战过渡。', s: 0 },
      { h: '可换与不点', p: '需要稳定控场可把脑裂换成 Smite；近战向可改走 Mechleeker 思路（力场大剑 + 偏转），但不与法杖流混点。', s: 0 },
      { h: '输出循环', p: '先挂灵魂火让 Perilous Combustion 连锁，再用脑裂点杀专家；危力接近上限时用慰藉尖啸或停手平息，别让危力爆表。', s: 0 },
      { h: '版本备注', p: '补丁移除多项平值节点、调整基础暴击并加入两条新天赋（数值见数值速查）；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '天赋', k: 'Warp Rider', v: '全局伤害 +20%（社区整理）', src: '游戏内描述' },
      { tag: '天赋', k: 'Focused Warp', v: '亚空间伤害 +15%（1.14.0 新增）', src: '官方补丁 1.14.0 说明' },
      { tag: '天赋', k: '基础暴击率', v: '灵能者基础暴击 7.5% → 10%（1.14.0）', src: '官方补丁 1.14.0 说明' },
      { tag: '天赋', k: 'Psykinetic\'s Aura', v: '改为仅自身击杀触发；持续 5 秒 → 3 秒（1.14.0）', src: '官方补丁 1.14.0 说明' }
    ],
    refs: [
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Psyker_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' },
      { site: 'DontLag', url: 'https://dontlag.com/articles/warhammer-40000-darktide-best-psyker-build', author: 'DontLag', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 社区描述核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐，当前配置单为文字占位；数值依据社区整理与官方补丁，待实测复核。',
    updated: '2026-12-22'
  },

  /* ============ 4 / 8  欧格林 · 板盾与战锤 · 金级通用（树待 v1.22） ============ */
  {
    id: 'ogryn-shield-base',
    type: 'build',
    class: 'ogryn',
    name: '欧格林 · 板盾与战锤 · 金级通用',
    en: 'Ogryn · Slab Shield · Auric Bulwark',
    badge: '欧',
    role: '坦克',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'slab-shield-maul', ranged: 'rumbler' },
    setup: { keystone: 'Heavy Hitter（重击者）', ability: 'Loyal Protector（忠诚守护者）', blitz: 'Big Box of Hurt（大盒伤害）', aura: 'Bonebreaker\'s Aura（碎骨者光环）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '盾锤保前排：用板盾与战锤顶住正面、靠重击者叠伤害，忠诚守护者负责嘲讽救场。',
    sections: [
      { h: '核心思路', p: '盾锤保前排：用板盾与战锤顶住正面、靠重击者叠伤害，忠诚守护者负责嘲讽救场；不追单体输出，追的是队友不倒。', s: 0 },
      { h: '天赋路径', p: '走 Loyal Protector 与 Heavy Hitter 两条主线，防御端取 No Hurting Friends! 与 Strongman，投掷端带 Big Box of Hurt；slap 流派另点 Hard Knocks。', s: 0 },
      { h: '武器联动', p: '板盾与战锤负责格挡、击退与嘲讽，轰鸣者榴弹炮清潮和打断；副武器可换 Foe-Rend 撕裂者补远程压制。', s: 0 },
      { h: '可换与不点', p: '队伍缺清潮可改走重击者 slap 流（Bully Club 轻击连段）；已有另一名欧格林时光环换成 Stay Close!，避免光环重复。', s: 0 },
      { h: '输出循环', p: '正面举盾吃伤害，盾击与重击轮换触发重击者；怪群压上来先投弹再接嘲讽，把队友从倒地边缘拉回来。', s: 0 },
      { h: '版本备注', p: '补丁起 Havoc 潮里混编精英、游荡精英减少（对前排欧格林更友好）；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '天赋', k: 'No Hurting Friends!', v: '任意队友受伤叠层，满层提供 15% 韧性伤害减免（社区描述）', src: '社区整理' },
      { tag: '天赋', k: 'Heavy Hitter', v: '重击命中叠加层数，逐层提高近战伤害（上限以游戏内为准）', src: '游戏内描述' },
      { tag: '技能', k: 'Big Box of Hurt', v: '额外携带 3 颗手雷，范围击退', src: '游戏内描述' },
      { tag: '武器', k: 'Foe-Rend Mk V Ripper Gun', v: '把弹容压到 19 发可更快触发鼓舞弹幕（社区实测思路）', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/9f2e2f4e-c811-4701-a7fe-5e396fb08371/a-pimp-named-tauntback-slap-build-for-havoc-40-auric', author: 'Havoc 40 slap build', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Ogryn_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 社区描述核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐，当前配置单为文字占位；数值依据社区整理与官方描述，待实测复核。',
    updated: '2026-12-22'
  },

  /* ============ 5 / 8  仲裁官 · 电击锤与防暴盾 · 金级通用（树待 v1.22） ============ */
  {
    id: 'arbites-shield-base',
    type: 'build',
    class: 'arbites',
    name: '仲裁官 · 电击锤与防暴盾 · 金级通用',
    en: 'Arbites · Shock Maul & Shield · Auric Control',
    badge: '仲',
    role: '控场',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'shock-maul-shield', ranged: 'subductor-shotpistol' },
    setup: { keystone: '待核（v1.22 随树补齐）', ability: 'Castigator\'s Stance（惩戒者姿态）', blitz: '机械獒（Cyber-Mastiff）', aura: '待核（v1.22 随树补齐）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '防暴盾 + 电击锤打阵地控制：正面举盾顶远程、电击锤击晕打断，机械獒补自动支援位。',
    sections: [
      { h: '核心思路', p: '防暴盾 + 电击锤打阵地控制：正面举盾顶远程、电击锤击晕打断，机械獒补一个自动支援位；输出不是强项，价值在控场与让队友站得住。', s: 0 },
      { h: '天赋路径', p: '以 Castigator\'s Stance 为核心构筑输出窗口，控制端点盾击与电击相关节点，辅助端强化机械獒；具体节点 v1.22 随树补齐。', s: 0 },
      { h: '武器联动', p: '电击锤与防暴盾负责前排，霰弹手枪近距破盾与收尾；社区评价其输出成长性一般，常规清潮交给队友。', s: 0 },
      { h: '可换与不点', p: '没有 Castigator\'s Stance 与爆弹枪时输出明显下滑，不建议投入武器特化点；Rotten Armor 局（腐烂护甲）强度会上调一档。', s: 0 },
      { h: '输出循环', p: '举盾推进吃正面火力，电击锤打眩晕控制关键目标，机械獒盯住漏网的专家；等队友就位再开惩戒者姿态输出。', s: 0 },
      { h: '版本备注', p: '补丁下调了 Branx Mk VI 电击锤与防暴盾重击连段前两目标伤害（数值见数值速查）；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: 'Castigator\'s Stance', v: '社区构筑的核心输出窗口；缺它时仲裁官输出明显下滑', src: '社区整理' },
      { tag: '武器', k: '电击锤与防暴盾', v: '重击连段前 2 个目标的伤害在 1.14.0 被下调', src: '官方补丁 1.14.0 说明' },
      { tag: '其他', k: '机械獒', v: '1 只常驻战斗支援宠物，可扑咬与压制目标', src: '官方公告' },
      { tag: '其他', k: '职业强度（社区）', v: 'Rotten Armor 修正下评价上调；无此修正时输出成长性偏弱（社区讨论，仅作背景）', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087', author: 'Havoc 40 Tier List（背景阅读）', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区讨论 + 官方补丁核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐；基石与光环名称待核（不编造），当前写「待核」占位。',
    updated: '2026-12-22'
  },

  /* ============ 6 / 8  巢都渣滓 · 双持 · 金级通用（树待 v1.22） ============ */
  {
    id: 'hive-scum-dual-wield-base',
    type: 'build',
    class: 'hive-scum',
    name: '巢都渣滓 · 双持 · 金级通用',
    en: 'Hive Scum · Dual Wield · Auric Skirmisher',
    badge: '滓',
    role: '单体',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'combat-blade', ranged: 'shredder-autopistol' },
    setup: { keystone: '待核（v1.22 随树补齐）', ability: '待核（v1.22 随树补齐）', blitz: '战斗兴奋剂（Stimm）', aura: '待核（v1.22 随树补齐）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '双持游击 + 兴奋剂：靠高机动贴脸清专家、双持切换打节奏，是吃操作的技巧位。',
    sections: [
      { h: '核心思路', p: '双持游击 + 兴奋剂：靠高机动贴脸清专家、双持切换打节奏，是吃操作的技巧位；不是站桩输出职业。', s: 0 },
      { h: '天赋路径', p: '围绕双持、兴奋剂与暴击闪避走线；社区评价远程渣滓近几个补丁走弱、Rampage 增伤被削（数值见数值速查），近战双持更稳。具体节点 v1.22 随树补齐。', s: 0 },
      { h: '武器联动', p: '战斗匕首打单体与游击，破片自动手枪清潮与补伤害；双持组合是职业特色，不强行换双手武器。', s: 0 },
      { h: '可换与不点', p: '远程枪手路线在近几个补丁被削弱，不建议新上手就走；兴奋剂相关的叠层与续航要点满再考虑输出节点。', s: 0 },
      { h: '输出循环', p: '用兴奋剂预热，匕首切入打专家与落单目标，被围时切自动手枪清潮并靠闪避脱离；不要第一个冲进正面火力网。', s: 0 },
      { h: '版本备注', p: '补丁修复了兴奋剂实验室效果叠加重复的问题（见数值速查）；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '其他', k: '双持', v: '可同时装备 2 把单手武器（如匕首 + 自动手枪）', src: '官方公告' },
      { tag: '其他', k: '兴奋剂', v: '自制战斗兴奋剂强化自身；1.14.0 修复兴奋剂实验室效果叠加重复', src: '官方补丁 1.14.0 说明' },
      { tag: '天赋', k: 'Rampage', v: '伤害加成被削弱至 35%（社区讨论）', src: '社区整理' },
      { tag: '其他', k: '定位', v: '社区视为最吃操作的职业，远程路线近几版走弱', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087', author: 'Havoc 40 Tier List（背景阅读）', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区讨论 + 官方补丁核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐；基石 / 能力 / 光环名称待核（不编造），当前写「待核」占位。',
    updated: '2026-12-22'
  },

  /* ============ 7 / 8  护教军 · 电击锤 · 金级通用（树待 v1.22） ============ */
  {
    id: 'skitarii-shock-maul-base',
    type: 'build',
    class: 'skitarii',
    name: '护教军 · 电击锤 · 金级通用',
    en: 'Skitarii · Shock Maul & Arc Rifle · Auric Vanguard',
    badge: '机',
    role: '支援',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'shock-maul', ranged: 'arc-rifle' },
    setup: { keystone: 'Flensing Protocols（剥离协议）', ability: 'Voltaic Emitter（伏特发射器）', blitz: 'Artificer Servo-Skull（工匠伺服颅骨）', aura: 'Resurgence（复苏）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '围绕动力引擎充能与电容循环：电击锤近战触发眩晕与撕裂，弧光步枪点杀远程专家，伺服颅骨自动支援。',
    sections: [
      { h: '核心思路', p: '围绕动力引擎充能与电容循环：电击锤近战触发眩晕与撕裂，弧光步枪点杀远程专家，伺服颅骨在另一侧自动支援。', s: 0 },
      { h: '天赋路径', p: '点 Flensing Protocols 与 Voltaic Emitter、Chordclaw Strike 一线；动力引擎充能是节奏核心，防守端取 Resurgence 光环。', s: 0 },
      { h: '武器联动', p: '电击锤配合伏特被动清潮并叠撕裂，弧光步枪处理远程专家；Noospheric Command 经补丁调整后电容消耗降低，但仍非必点。', s: 0 },
      { h: '可换与不点', p: '高难 Havoc 可把 Channelled Motive Force 换成 Medicae Servo-Skull 增加团队容错；电击手雷通常不如留给队友。', s: 0 },
      { h: '输出循环', p: '近战用电击锤打眩晕与撕裂，远程切弧光步枪点专家；电充满时用伏特发射器控场，尽量攒到两层以上再开以触发远程故障。', s: 0 },
      { h: '版本备注', p: '补丁下调了 Noospheric Command 的电容消耗并上调伺服颅骨默认伤害（数值见数值速查）；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '动力引擎（Motive Engine）', v: '基础 3 层充能；每秒 +2% 电容，满 100% 得 1 层；击杀 +2%、精英 / 专家 +4%', src: '官方公告（Skitarii 职业页）' },
      { tag: '技能', k: 'Voltaic Emitter', v: '12 米内触电 2 秒；≥2 层令 30 米内远程敌人武器故障 12 秒；≥3 层使攻击触电 15 秒', src: '官方公告（Skitarii 职业页）' },
      { tag: '天赋', k: 'Noospheric Command', v: '电容消耗 30% → 25%（1.14.0）', src: '官方补丁 1.14.0 说明' },
      { tag: '其他', k: '默认 Servo-Skull', v: '默认伤害 100 → 130（1.14.0）', src: '官方补丁 1.14.0 说明' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/a29f242a-6421-495a-bf7b-4fea63afe1a3/the-noospheric-vanguard-beginner-friendly-to-auric-high-havoc', author: 'The Noospheric Vanguard', updated: '2026-12-22' },
      { site: '官方', url: 'https://playdarktide.com/news/skitarii-class-out-now', author: 'Fatshark', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方公告核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方公告（Skitarii 职业页）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐，当前配置单为文字占位；数值来自官方职业页与 1.14.0 补丁说明，待实测复核。',
    updated: '2026-12-22'
  },

  /* ============ 8 / 8  见习修女 · 修女剑盾 · 金级通用（树待 v1.22） ============ */
  {
    id: 'sister-novitiate-shield-base',
    type: 'build',
    class: 'sister-novitiate',
    name: '见习修女 · 修女剑盾 · 金级通用',
    en: 'Sister Novitiate · Blade & Shield · Auric Support',
    badge: '修',
    role: '支援',
    env: ['base', 'auric'],
    cond: [],
    mode: 'meta',
    patch: '1.14.0',
    checked: '2026-12-22',
    basis: 'theory',
    weapons: { melee: 'novitiate-blade-shield', ranged: 'condemnor-stakethrower' },
    setup: { keystone: 'Sainted Reliquae（圣髑）', ability: 'Shield of Aversion（盾之厌恶）', blitz: 'Neural Whip（神经鞭）', aura: 'Stirring Rhetoric（激昂言辞）' },
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '信仰制支援：选两件信仰之举，用信仰驱动团队减伤、回韧与救场；输出交给队友，自己负责让队伍不倒。',
    sections: [
      { h: '核心思路', p: '信仰制支援：选两件信仰之举，用信仰驱动团队减伤、回韧与救场；输出交给队友，自己负责让队伍不倒。', s: 0 },
      { h: '天赋路径', p: '走战术指挥线取 Sainted Reliquae 与 Inspiring Piety，防御端补圣髑减伤；手法上先放主信仰之举拿进攻增益，再放副位拿防御增益。', s: 0 },
      { h: '武器联动', p: '修女剑盾负责正面格挡与盾击（可挡部分不可格挡重击），定罪钉矛弩远程点名并用信仰祝福钉矛；注意 Auto-Chastise 持远程时不回信仰。', s: 0 },
      { h: '可换与不点', p: '需要前排锚点可改走圣骑士线（God Emperor\'s Beacon）；想近战换血走悔罪者（Auto-Chastise），三者不要混点。', s: 0 },
      { h: '输出循环', p: '开局用信仰之举铺团队增益（圣髑进攻 / 防御二选一，不能同时挂），盾击稳住正面；危急时用盾之厌恶保队友，再用奇尔奇根工具救起倒地者。', s: 0 },
      { h: '版本备注', p: '见习修女随 1.14.0 上线，随后热修修崩溃；圣化等核心数值见数值速查；天赋树与点法 v1.22 补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '其他', k: '信仰（Faith）', v: '开局 100，每秒 +1；六种信仰之举消耗 20–100', src: '官方 Feature Highlight' },
      { tag: '天赋', k: 'Sainted Reliquae', v: '第一件信仰之举后：连携内伤害 +10%；第二件后：耐力回复 +20%、韧性减伤 +15%', src: '官方 Feature Highlight' },
      { tag: '天赋', k: '圣化（Sanctification）', v: '每秒造成 2.5% 当前生命伤害，每跳上限 200，最多叠 20 层', src: '官方 / 社区整理' },
      { tag: '技能', k: '盾之厌恶（Shield of Aversion）', v: '消耗 65 信仰；前方 12.5 米内你与队友减伤 75%，5 秒内不会死亡', src: '官方 / 社区整理' }
    ],
    refs: [
      { site: '游侠网', url: 'https://3g.ali213.net/gl/html/1834273.html', author: '《见习修女天赋加点推荐》', updated: '2026-12-22' },
      { site: '官方', url: 'https://playdarktide.com/news/feature-highlight-sisters-novitiate-talents-and-acts-of-faith', author: 'Fatshark', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（官方 Feature Highlight + 中文攻略核对）' }],
    sources: ['游戏内描述（待实测抄录）', '官方 Feature Highlight（修女天赋与信仰之举）', '官方补丁 1.14.0 说明'],
    note: '树图与节点 id 待 v1.22 补齐，当前配置单为文字占位；信仰之举「盾之厌恶 / 神经鞭」等中文译为暂译。',
    updated: '2026-12-22'
  }
);
