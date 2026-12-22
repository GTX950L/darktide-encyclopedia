/* 构筑卡（建议层 · 补丁快照）。
 * 口径：
 *  - 每张卡 = 一个补丁快照（patch + checked + basis）；数值只进 mechanics，一条一值一带 src；正文不复述数字。
 *  - 全 8 职业 1.14 天赋树已接入（data/trees.js）：setup 四格与 picked 均写真实树节点 id；
 *    picked 按树规则生成可点亮路径（与 root 连通、满足 req 前置、互斥组不超限、数量等于 points.spent 合计）。
 *  - 卡面部分文字沿用社区旧称（如欧格林「大盒伤害」），以树内节点名为准（note 已注明）。
 *  - kit 为结构化配装 { melee, ranged }：每槽 { mark, bless[2], perk[2] }；mark 取 data/weapon-library.js 型号 id，
 *    祝福 / 专长名取该型号所在祝福池（WEAPON_DETAILS.traits[traitsKey||root]）与专长池（perks[slot]）的 k，
 *    由 validateBuildKits 逐条校验；正文只写方向，数值进 mechanics。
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
window.BUILD_ALIASES = { '金漩涡': '金级 · 漩涡', 'Auric Maelstrom': '金级 · 漩涡', 'H40': 'Havoc 40', '浩劫': 'Havoc', '浩劫40': 'H40', '开祷': 'Chorus of Spiritual Fortitude' };
window.BUILD_MODES = { meta: '通用', niche: '特化', fun: '整活' };
window.BUILD_BASIS = { tested: '实测', theory: '理论' };

window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [], weapons: [], builds: [] };
window.DB.builds = window.DB.builds || [];

window.DB.builds.push(
  /* ============ 1 / 8  老兵 · 动力剑 · 金级通用（1.14 完整树）； ============ */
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
    kit: { melee: { mark: 'scandar-mk-iii-power-sword', bless: ['蓄力提升威力', '连续攻击延长激活时长'], perk: ['对狂人伤害', '对硬壳甲敌人伤害'] }, ranged: { mark: 'm35-magnacore-mk-ii-plasma-gun', bless: ['升温', '连续射击降低过热'], perk: ['对狂人伤害', '远程弱点伤害'] } },
    setup: { keystone: 'veteran_improved_tag', ability: 'veteran_combat_ability_stagger_nearby_enemies', blitz: 'veteran_krak_grenade', aura: 'veteran_aura_gain_ammo_on_elite_kill_improved' },
    picked: ["veteran_elite_kills_replenish_toughness","veteran_increased_damage_based_on_range","veteran_krak_grenade","veteran_reduced_toughness_damage_in_coherency","veteran_increase_damage_vs_elites","veteran_replenish_grenades","veteran_tdr_on_high_toughness","veteran_aura_gain_ammo_on_elite_kill_improved","veteran_replenish_toughness_outside_melee","veteran_better_deployables","veteran_combat_ability_stagger_nearby_enemies","base_toughness_node_buff_medium_2","veteran_ads_drain_stamina","veteran_increased_weakspot_damage","veteran_elite_kills_reduce_cooldown","veteran_clip_size","veteran_ammo_increase","veteran_rending_bonus","veteran_big_game_hunter","veteran_improved_tag","veteran_replenish_toughness_on_weakspot_kill","veteran_all_kills_replenish_toughness","veteran_reload_speed_on_elite_kill","veteran_replenish_toughness_and_boost_allies","veteran_reduce_swap_time","veteran_faster_reload_on_non_empty_clips","veteran_combat_ability_increase_and_restore_toughness_to_coherency","veteran_increased_weakspot_power_after_combat_ability","veteran_increased_close_damage_after_combat_ability","veteran_extra_grenade"],
    points: { total: 30, spent: [{ k: '左线', n: 10 }, { k: '中线', n: 12 }, { k: '右线', n: 8 }] },
    brief: '战吼保命 + 生存主义者补弹：金级野队最稳的老兵模板，靠标记与撕裂处理重甲与专家。',
    sections: [
      { h: '核心思路', p: '以战吼的团队韧性与击退做保底，生存主义者补足弹药循环；输出端靠标记与撕裂处理重甲与远程专家，不追求单点爆发。', s: 0 },
      { h: '天赋路径', p: '中线拿战吼、职责与荣耀与克拉克手雷，向下取确认击杀、钢铁意志与装填锁定，并补神射手与近距击杀区；左线补远射、神射、撕裂打击与掷弹兵，收尾点焦点目标做团队增伤。', s: 0 },
      { h: '武器联动', p: '动力剑负责近战清潮与充能劈砍（祝福选蓄力提升威力 / 连续攻击延长激活时长），等离子枪点杀重甲与专家（祝福选升温 / 连续射击降低过热）；专长优先对狂人伤害与对硬壳甲敌人伤害给主武器。', s: 0 },
      { h: '可换与不点', p: '缺控可把克拉克手雷换成破片手雷；队伍已有稳定标记时，焦点目标可换武器专家；烟雾手雷与渗透不建议放这套里。', s: 0 },
      { h: '输出循环', p: '接敌前先标记重点目标，近战用充能轻击清潮；压力上来用战吼打断，再用等离子处理被标记的专家。', s: 0 },
      { h: '版本备注', p: '1.14.0 移除多项过路节点并上调远程伤害，老兵节点更宽松；天赋中文名为站点暂译，以游戏内中文为准。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '战吼', v: '冷却 40 秒；回复自身韧性并使 9 米内所有敌人踉跄', src: '游戏内描述' },
      { tag: '天赋', k: '焦点目标', v: '每 1.5 秒叠 1 层（上限 4 层）；标记时把层数转给目标、每层额外承受 5% 伤害，自身重置为 1 层', src: '游戏内描述' },
      { tag: '天赋', k: '生存主义者', v: '连携内任一成员击杀精英或专家时为全员回复 0.5% 弹药，每 5 秒最多一次', src: '游戏内描述' },
      { tag: '天赋', k: '钢铁意志', v: '韧性高于 75% 时，所受韧性伤害 -50%', src: '游戏内描述' },
      { tag: '天赋', k: '撕裂打击', v: '所有武器 +10% 撕裂（提高对护甲目标的伤害效率）', src: '游戏内描述' },
      { tag: '祝福', k: '蓄力提升威力 / 连续攻击延长激活时长', v: '动力剑祝福池：近战威力 +20%（蓄力提升威力）、近战冲击 +10% 且特殊攻击次数 +100%（连续攻击延长激活时长）', src: '武器库祝福池（1.14 解包值）' },
      { tag: '专长', k: '对狂人伤害 / 对硬壳甲敌人伤害', v: '近战专长池：对狂人伤害 +25%、对硬壳甲敌人伤害 +25%（T4 数值）；等离子槽带 对狂人伤害 / 远程弱点伤害', src: '武器库专长池（1.14 解包值）' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/9a60607c-f220-4903-9931-f21cb4cf0785/auric-maelstrom-lazy-mans-1-build-wonder', author: 'jujubes69', updated: '2026-12-22' },
      { site: 'B站', url: 'https://www.bilibili.com/opus/983640496843784201', author: 'B站专栏《老兵配装bd攻略 26年12月版》', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Veteran_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 游戏内描述核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；补满 30 点（职责与荣耀 / 神射手 / 近距击杀区 / 掷弹兵）；祝福与专长名对齐武器库" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明', 'Fextralife Wiki（节点名参考）'],
    why: [
      { k: "焦点目标", v: "全队增伤核心：1.5 秒自动叠层，标记敌人把层数挂给目标，每层使其额外承受 5% 伤害；不选武器专家是因为野队更需要稳定标记而不是切枪爆发。" },
      { k: "战吼 + 生存主义者", v: "战吼回韧并使 9 米内敌人踉跄，是野队保命键；生存主义者按击杀为连携全员回 0.5% 弹药，两件都是低操作成本的团队增益。" },
      { k: "克拉克手雷 + 撕裂打击 + 钢铁意志", v: "克拉克处理硬壳甲，撕裂打击给所有武器 +10% 撕裂，钢铁意志在韧性高于 75% 时 -50% 韧性伤害；输出与容错一起补。" },
      { k: "装填锁定 / 满载 / 远射 / 神射", v: "沿路顺手拿的弹匣、备弹与中远距增伤，不需要额外操作就能抬高等离子与动力剑的稳定输出。" },
      { k: "职责与荣耀 / 神射手 / 近距击杀区 / 掷弹兵", v: "职责与荣耀让战吼额外给全队 +75 韧性 10 秒；神射手与近距击杀区把技能后的 10 秒补成弱点 +20% 与近距 +15%；掷弹兵多带 1 枚手雷并 20% 额外出 1 枚，放大克拉克与爆破储备。" }
    ],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 2 / 8  狂信徒 · 重型开膛剑 · 金级通用（1.14 完整树）； ============ */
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
    kit: { melee: { mark: 'tigrus-mk-xv-heavy-eviscerator', bless: ['野蛮横扫', '粉碎'], perk: ['对防弹甲敌人伤害', '对硬壳甲敌人伤害'] }, ranged: { mark: 'zarona-mk-iia-quickdraw-stub-revolver', bless: ['荣耀猎手', '恐怖阻击'], perk: ['对专家远程伤害', '对狂人伤害'] } },
    setup: { keystone: 'zealot_martyrdom', ability: 'zealot_bolstering_prayer', blitz: 'zealot_throwing_knives', aura: 'zealot_toughness_damage_reduction_coherency_improved' },
    picked: ["zealot_toughness_on_heavy_kills","zealot_backstab_damage","zealot_increased_crit_and_weakspot_damage_after_dodge","zealot_throwing_knives","zealot_damage_vs_elites","zealot_resist_death","zealot_resist_death_golden_toughness","zealot_hits_grant_stacking_damage","zealot_ally_damage_taken_reduced","zealot_weapon_special_damage","zealot_toughness_damage_reduction_coherency_improved","zealot_elite_kills_empowers","zealot_attack_speed","zealot_bolstering_prayer","zealot_crits_grant_cd","base_melee_damage_node_buff_medium_1","base_toughness_damage_reduction_node_buff_medium_1","zealot_martyrdom","zealot_additional_wounds","zealot_increase_ranged_close_damage","zealot_multi_hits_increase_damage","zealot_toughness_while_shooting","zealot_toughness_in_melee","zealot_toughness_on_dodge","zealot_reduced_damage_from_ranged","zealot_crits_apply_bleed","zealot_crits_reduce_toughness_damage","zealot_heal_part_of_damage_taken","zealot_martyrdom_grants_attack_speed","zealot_martyrdom_grants_toughness"],
    points: { total: 30, spent: [{ k: '左线', n: 9 }, { k: '中线', n: 10 }, { k: '右线', n: 11 }] },
    brief: '开祷殉道流：开祷给团队不死与回韧窗口，殉道把缺失伤口换成近战伤害，卖血换输出。',
    sections: [
      { h: '核心思路', p: '开祷提供团队不死与韧性回复窗口，殉道把缺失的伤口直接换成近战伤害；整套围绕卖血—回血—再开祷的循环运转。', s: 0 },
      { h: '天赋路径', p: '中线取开祷（灵性坚韧咏唱）、至死不渝、殉道与持续突击、虔诚狂热、死亡祈召，并补狂徒与我不倒下；右线点决斗者、凶戾献祭与复起保命，再拿灾祸、坚忍信仰与恢复信仰。', s: 0 },
      { h: '武器联动', p: '重型开膛剑的重击横扫吃近战攻速与暴击冷却缩减（祝福选野蛮横扫 / 粉碎），左轮专门点名远处的狙击手与远程专家（祝福选荣耀猎手 / 恐怖阻击），不拿去对潮。', s: 0 },
      { h: '可换与不点', p: '生存压力小可把保命点换成背刺者打爆发；信仰之刃可换焚身手雷清潮；遮蔽之域与忠信之怒不在这套路线内。', s: 0 },
      { h: '输出循环', p: '开祷顶住第一波压力，靠开膛剑重击清潮并触发虔诚狂热；血量下降后进入殉道输出窗口，危险时靠至死不渝撑 8 秒不死，结束前用复起叠最大韧性并撤出。', s: 0 },
      { h: '版本备注', p: '1.14.0 未见狂信徒核心机制重做；天赋中文名为站点暂译，以游戏内中文为准。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '灵性坚韧咏唱', v: '每 0.8 秒脉冲一次；连携内队友处于不死状态并免疫眩晕，每次回复 45% 韧性；冷却 60 秒', src: '游戏内描述' },
      { tag: '天赋', k: '殉道', v: '每缺失 1 个伤口 +10% 近战伤害，最多 5 层', src: '游戏内描述' },
      { tag: '天赋', k: '至死不渝', v: '受到致命伤害改为进入 8 秒不死状态，每 120 秒触发一次', src: '游戏内描述' },
      { tag: '天赋', k: '复起', v: '至死不渝触发期间每秒 +5 最大韧性（上限 +40），持续 5 秒', src: '游戏内描述' },
      { tag: '天赋', k: '虔诚狂热', v: '近战攻击速度 +10%、移动速度 +5%', src: '游戏内描述' },
      { tag: '天赋', k: '死亡祈召', v: '近战暴击使技能冷却回复 +100%，持续 3.25 秒', src: '游戏内描述' },
      { tag: '祝福', k: '野蛮横扫 / 粉碎', v: '重型开膛剑祝福池：近战威力 +36%（野蛮横扫）、暴击率 +4%（粉碎）', src: '武器库祝福池（1.14 解包值）' },
      { tag: '专长', k: '对防弹甲敌人伤害 / 对硬壳甲敌人伤害', v: '近战专长池：对防弹甲敌人伤害 +25%、对硬壳甲敌人伤害 +25%（T4 数值）；左轮槽带 对专家远程伤害 / 对狂人伤害', src: '武器库专长池（1.14 解包值）' }
    ],
    refs: [
      { site: 'B站', url: 'https://www.bilibili.com/opus/772998344329920521', author: 'B站专栏《狂信徒全武器天赋配装推荐 26/12 版》', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Zealot_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 游戏内描述核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；补满 30 点（灾祸 / 坚忍信仰 / 恢复信仰 / 狂徒 / 我不倒下）；专长名对齐武器库" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明', 'Fextralife Wiki（节点名参考）'],
    why: [{"k":"殉道 + 灵性坚韧咏唱","v":"开祷给连携队友不死并每 0.8 秒回 45% 韧性（上限额外 +75），殉道按缺失伤口每处 +10% 近战伤害（最多 5 个）；卖血换输出是本套主轴。"},{"k":"至死不渝 + 复起","v":"至死不渝把致命伤害改成 8 秒不死（120 秒冷却），复起在不死期间每秒 +5 最大韧性（上限 +40）；轻蔑之盾再补受击减伤，一起给卖血兜底。"},{"k":"虔诚狂热 + 死亡祈召","v":"虔诚狂热给 +10% 近战攻速 / +5% 移速，死亡祈召靠近战暴击让冷却回复 +100% 持续 3.25 秒，缩短开祷空窗。"},{"k":"决斗者 + 凶戾献祭 + 重击","v":"决斗者在闪避后给灵巧 +50%，凶戾献祭让重击击杀回韧；配合开膛剑重击横扫，右线只为这一套重击循环服务。"},{"k":"狂徒 + 我不倒下 + 恢复信仰","v":"狂徒让殉道每层再 +6% 攻速、我不倒下每层再 +7.5% 韧性减伤，恢复信仰把受伤的 20% 在 4 秒内回成生命；卖血换来的层数同时补手感与生存。"},{"k":"灾祸 + 坚忍信仰","v":"灾祸让近战暴击挂流血并反哺最多 +30% 暴击率，坚忍信仰在暴击后 4 秒给 +40% 韧性减伤；开膛剑重击暴击既增伤又减伤。"}],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 3 / 8  灵能者 · 烈焰力场剑 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'obscurus-mk-ii-blaze-force-sword', bless: ['可格挡远程', '未卜先知'], perk: ['对精英伤害', '弱点伤害'] }, ranged: { mark: 'rifthaven-mk-ii-inferno-force-staff', bless: ['穿透火焰', '叹为观止'], perk: ['远程伤害', '对精英远程伤害'] } },
    setup: { keystone: 'psyker_passive_souls_from_elite_kills', ability: 'psyker_shout_vent_warp_charge', blitz: 'psyker_brain_burst_improved', aura: 'psyker_aura_damage_vs_elites' },
    picked: ["psyker_elite_kills_add_warpfire","psyker_toughness_on_vent","psyker_brain_burst_improved","base_toughness_node_buff_medium_5","psyker_aura_damage_vs_elites","base_toughness_damage_reduction_node_buff_medium_1","psyker_killing_enemy_with_warpfire_boosts","psyker_damage_resistance_stun_immunity","psyker_2_tier_3_name_2","psyker_spread_warpfire_on_kill","psyker_warp_charge_reduces_toughness_damage_taken","psyker_shout_vent_warp_charge","psyker_increased_warp_damage","base_toughness_node_buff_medium_4","psyker_passive_souls_from_elite_kills","psyker_warp_attacks_rending","psyker_damage_based_on_warp_charge","psyker_stat_mix","psyker_block_costs_warp_charge","psyker_toughness_on_warp_kill","psyker_crits_regen_toughness_movement_speed","psyker_toughness_on_melee","psyker_chance_to_vent_on_kill","psyker_crits_empower_next_attack","psyker_ability_increase_brain_burst_speed","psyker_smite_on_hit","psyker_damage_to_peril_conversion","psyker_improved_dodge","psyker_force_staff_bonus","psyker_cleave_from_peril"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '法杖灵魂火清潮：用持续灼烧处理密集群怪，再以脑裂与动能威压处理远处专家；核心矛盾是危力管理。',
    sections: [
      { h: '核心思路', p: '法杖灵魂火清潮：用持续灼烧处理密集群怪，再以脑裂与动能威压处理远处专家；核心矛盾是危力管理而非爆发。', s: 0 },
      { h: '天赋路径', p: '先点 Warp Rider 与 Focused Warp 拉高全局与亚空间伤害，再走灵魂火链：Perilous Combustion、Souldrinker、Wildfire；防御端取 Warp Ghost 与 One with the Warp。', s: 0 },
      { h: '武器联动', p: '炼狱力场杖叠灵魂火，烈焰力场剑补近战自保；法杖吃面板与祝福，低属性阶段先靠 Assail 与近战过渡。', s: 0 },
      { h: '可换与不点', p: '需要稳定控场可把脑裂换成 Smite；近战向可改走 Mechleeker 思路（力场大剑 + 偏转），但不与法杖流混点。', s: 0 },
      { h: '输出循环', p: '先挂灵魂火让 Perilous Combustion 连锁，再用脑裂点杀专家；危力接近上限时用慰藉尖啸或停手平息，别让危力爆表。', s: 0 },
      { h: '版本备注', p: '补丁移除多项平值节点、调整基础暴击并加入两条新天赋（数值见数值速查）；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '天赋', k: 'Warp Rider', v: '按危力提高伤害，最高 +20%（危力越高加成越高）', src: '游戏内描述' },
      { tag: '天赋', k: 'Focused Warp', v: '灵能攻击伤害 +15%', src: '游戏内描述' },
      { tag: '天赋', k: '基础暴击率', v: '灵能者基础暴击 7.5% → 10%（1.14.0）', src: '官方补丁 1.14.0 说明' },
      { tag: '天赋', k: 'Psykinetic\'s Aura', v: '改为仅自身击杀触发；持续 5 秒 → 3 秒（1.14.0）', src: '官方补丁 1.14.0 说明' }
    ],
    refs: [
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Psyker_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' },
      { site: 'DontLag', url: 'https://dontlag.com/articles/warhammer-40000-darktide-best-psyker-build', author: 'DontLag', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 社区描述核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    why: [
      { k: "亚空间虹吸", v: "击杀精英 / 专家叠亚空间充能（25 秒、4 层），每层 +4% 基础伤害；下一次战斗技能消耗全部充能、每层减 7.5% 冷却，是法杖清潮的增伤底座。" },
      { k: "慰藉尖啸 + 脑裂", v: "慰藉尖啸平息 50% 危力并使前方敌人踉跄，脑裂蓄力点杀重甲；一个泄压、一个点杀，覆盖灵能者最怕的危力与硬甲问题。" },
      { k: "动能威压 + 灵魂火线", v: "动能威压给全队对精英 +10% 伤害，灵魂火（灼烧 / 野火 / 噬魂）把法杖持续伤害滚起来，再靠脑裂收专家。" },
      { k: "烈焰力场剑 + 炼狱力场杖", v: "法杖负责铺灵魂火，力场剑负责格挡与回韧；不点念力护盾，因为这套要靠危力循环打输出而非站桩举盾。" }
    ],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 4 / 8  欧格林 · 板盾与战锤 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'orox-mk-ii-mk-iii-battle-maul-slab-shield', bless: ['粉碎者', '最后防线'], perk: ['对精英伤害', '对狂人伤害'] }, ranged: { mark: 'lorenz-mk-vi-rumbler', bless: ['连续发射', '全孔射击'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: 'ogryn_passive_heavy_hitter', ability: 'ogryn_taunt_shout', blitz: 'ogryn_box_explodes', aura: 'ogryn_melee_damage_coherency_improved' },
    picked: ["ogryn_box_explodes","ogryn_ogryn_killer","ogryn_multi_heavy_toughness","ogryn_more_hits_more_damage","ogryn_damage_reduction_after_elite_kill","ogryn_damage_reduction_on_high_stamina","base_toughness_damage_reduction_node_buff_medium_1","ogryn_taunt_shout","ogryn_melee_damage_coherency_improved","ogryn_weakspot_damage","ogryn_melee_stagger","ogryn_taunt_restore_toughness","ogryn_passive_heavy_hitter","ogryn_nearby_bleeds_reduce_damage_taken","ogryn_stacking_attack_speed","ogryn_damage_taken_by_all_increases_strength_tdr","ogryn_wield_speed_increase","ogryn_ally_elite_kills_grant_cooldown","ogryn_staggering_increases_damage","ogryn_blocking_reduces_push_cost","ogryn_targets_recieve_damage_taken_increase_debuff","ogryn_toughness_while_bracing","ogryn_revenge_damage","ogryn_single_heavy_toughness","ogryn_reload_speed_on_empty","ogryn_increased_coherency_toughness","ogryn_big_box_of_hurt_more_bombs","ogryn_melee_attacks_give_mtdr","ogryn_corruption_resistance","ogryn_bracing_reduces_damage_taken"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '盾锤保前排：用板盾与战锤顶住正面、靠重击者叠伤害，忠诚守护者负责嘲讽救场。',
    sections: [
      { h: '核心思路', p: '盾锤保前排：用板盾与战锤顶住正面、靠重击者叠伤害，忠诚守护者负责嘲讽救场；不追单体输出，追的是队友不倒。', s: 0 },
      { h: '天赋路径', p: '走 Loyal Protector 与 Heavy Hitter 两条主线，防御端取 No Hurting Friends! 与 Strongman，投掷端带 Bombs Away!（炸弹开路）；slap 流派另点 Hard Knocks。', s: 0 },
      { h: '武器联动', p: '板盾与战锤负责格挡、击退与嘲讽，轰鸣者榴弹炮清潮和打断；副武器可换 Foe-Rend 撕裂者补远程压制。', s: 0 },
      { h: '可换与不点', p: '队伍缺清潮可改走重击者 slap 流（近战轻击连段与 Hard Knocks）；已有另一名欧格林时光环换成 Stay Close!，避免光环重复。', s: 0 },
      { h: '输出循环', p: '正面举盾吃伤害，盾击与重击轮换触发重击者；怪群压上来先投弹再接嘲讽，把队友从倒地边缘拉回来。', s: 0 },
      { h: '版本备注', p: '补丁起 Havoc 潮里混编精英、游荡精英减少（对前排欧格林更友好）；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '天赋', k: 'No Hurting Friends!', v: '你或连携队友受伤叠 1 层，每层 +2% 强度（最多 5 层，持续 10 秒）；满层 +15% 韧性减伤', src: '游戏内描述' },
      { tag: '天赋', k: 'Heavy Hitter', v: '近战命中叠 1 层，每层 +3% 近战伤害（重击命中 2 层），最多 8 层，持续 7.5 秒', src: '游戏内描述' },
      { tag: '技能', k: 'Bombs Away!（炸弹开路）', v: '朝单体掷出一箱手雷造成高伤害；命中后箱体炸开，在目标周围释放 6 枚手雷', src: '游戏内描述' },
      { tag: '武器', k: 'Foe-Rend Mk V Ripper Gun', v: '把弹容压到 19 发可更快触发鼓舞弹幕（社区实测思路）', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/9f2e2f4e-c811-4701-a7fe-5e396fb08371/a-pimp-named-tauntback-slap-build-for-havoc-40-auric', author: 'Havoc 40 slap build', updated: '2026-12-22' },
      { site: 'Fextralife', url: 'https://darktide.wiki.fextralife.com/Ogryn_Builds', author: 'Fextralife Wiki', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方 / 社区描述核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    why: [
      { k: "重击者", v: "近战命中叠层，每层 +3% 近战伤害（重击命中 2 层，上限 8 层）；板盾战锤的盾击与重击都能续层，是最稳的常驻输出。" },
      { k: "忠诚守护者 + 不疼！", v: "忠诚守护者嘲讽 12 米内敌人 15 秒只攻击自己，不疼！按受影响敌人回韧；二者绑定，保证嘲讽期间血线不崩。" },
      { k: "炸弹开路！ + 碎骨者光环", v: "炸弹开路补单体与清群爆发，碎骨者光环给连携近战增伤；单前排时带自用，不抢另一名欧格林的位置。" },
      { k: "板盾与战锤 / 轰鸣者", v: "板盾格挡与盾击是叠重击者层数的载体，轰鸣者清潮与击倒；这套不追极限输出，核心是让队友站得住。" }
    ],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 5 / 8  仲裁官 · 电击锤与防暴盾 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'branx-mk-vi-shock-maul-and-suppression-shield', bless: ['格挡几率眩晕', '最后防线'], perk: ['对精英伤害', '冲击'] }, ranged: { mark: 'judgement-mk-iv-subductor-shotpistol-and-riot-shield', bless: ['散弹', '精英击杀回韧'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: 'adamant_companion_focus_elite', ability: 'adamant_stance', blitz: 'adamant_whistle', aura: 'adamant_companion_coherency' },
    picked: ["adamant_toughness_regen_near_companion","adamant_close_kills_restore_toughness","adamant_damage_after_reloading","adamant_whistle","base_ranged_damage_node_buff_medium_1","adamant_companion_coherency","adamant_damage_reduction_after_elite_kill","adamant_ammo_belt","adamant_armor","adamant_companion_focus_elite","adamant_plasteel_plates","adamant_stance_ranged_kills_transfer_ammo","adamant_stance","base_cleave_node_buff_medium_1","adamant_stance_elite_kills_stack_damage","adamant_stance_dog_bloodlust","adamant_elite_special_kills_offensive_boost","adamant_multiple_hits_attack_speed","adamant_dog_pounces_bleed_nearby","adamant_elite_special_kills_replenish_toughness","adamant_staggers_replenish_toughness","adamant_perfect_block_damage_boost","adamant_stamina_spent_replenish_toughness","adamant_shield_plates","base_toughness_damage_reduction_node_buff_medium_1","base_melee_damage_node_buff_medium_1","adamant_dog_attacks_electrocute","adamant_melee_weakspot_hits_count_as_stagger","adamant_pinning_dog_kills_buff_allies","adamant_staggered_enemies_deal_less_damage"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '防暴盾 + 电击锤打阵地控制：正面举盾顶远程、电击锤击晕打断，机械獒补自动支援位。',
    sections: [
      { h: '核心思路', p: '防暴盾 + 电击锤打阵地控制：正面举盾顶远程、电击锤击晕打断，机械獒补一个自动支援位；输出不是强项，价值在控场与让队友站得住。', s: 0 },
      { h: '天赋路径', p: '以 Castigator\'s Stance 为核心构筑输出窗口，控制端点盾击与电击相关节点，辅助端强化机械獒；节点已随 1.14 满树补齐。', s: 0 },
      { h: '武器联动', p: '电击锤与防暴盾负责前排，霰弹手枪近距破盾与收尾；社区评价其输出成长性一般，常规清潮交给队友。', s: 0 },
      { h: '可换与不点', p: '没有 Castigator\'s Stance 与爆弹枪时输出明显下滑，不建议投入武器特化点；Rotten Armor 局（腐烂护甲）强度会上调一档。', s: 0 },
      { h: '输出循环', p: '举盾推进吃正面火力，电击锤打眩晕控制关键目标，机械獒盯住漏网的专家；等队友就位再开惩戒者姿态输出。', s: 0 },
      { h: '版本备注', p: '补丁下调了 Branx Mk VI 电击锤与防暴盾重击连段前两目标伤害（数值见数值速查）；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: "Castigator's Stance", v: '进入 10 秒姿态：移速 +15%、承伤 -70%、强度 +20%、动作移速惩罚 -100%，但无法冲刺；激活回满韧性；冷却 50 秒', src: '游戏内描述' },
      { tag: '武器', k: '电击锤与防暴盾', v: '重击连段前 2 个目标的伤害在 1.14.0 被下调', src: '官方补丁 1.14.0 说明' },
      { tag: '其他', k: '机械獒', v: '1 只常驻战斗支援宠物，可扑咬与压制目标', src: '官方公告' },
      { tag: '其他', k: '职业强度（社区）', v: 'Rotten Armor 修正下评价上调；无此修正时输出成长性偏弱（社区讨论，仅作背景）', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087', author: 'Havoc 40 Tier List（背景阅读）', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区讨论 + 官方补丁核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    why: [
      { k: "释放凶性 + 机械獒", v: "释放凶性让机械獒优先精英 / 专家并 +25% 伤害，配合遥控引爆可炸出范围控场；基石围绕机械獒而不是个人面板。" },
      { k: "惩戒者姿态 + 受福武装", v: "惩戒者姿态提供 10 秒减伤与强度，受福武装在姿态期间把远程击杀转成回弹，让这 10 秒顶得住正面。" },
      { k: "遥控引爆 + 小队一员", v: "遥控引爆是机械獒位置的爆炸 + 触电，远程触发的范围控；小队一员让机械獒计入连携并给全队 +7.5% 韧性减伤。" },
      { k: "电击锤与防暴盾", v: "电击锤与防暴盾负责眩晕与格挡，霰弹手枪近距补刀；不选孤狼是因为整套都在强化机械獒。" }
    ],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 6 / 8  巢都渣滓 · 双持 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'catachan-mk-iii-combat-blade', bless: ['还击', '诡异打击'], perk: ['暴击率', '对精英伤害'] }, ranged: { mark: 'ius-mk-iv-shredder-autopistol', bless: ['接连不断', '扫射'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: 'broker_keystone_chemical_dependency', ability: 'broker_ability_stimm_field', blitz: 'broker_blitz_tox_grenade', aura: 'broker_coherency_anarchist' },
    picked: ["broker_blitz_tox_grenade","broker_passive_ninja_grants_crit_chance","broker_passive_first_target_damage","broker_coherency_anarchist","broker_passive_improved_dodges_at_full_stamina","broker_passive_dodge_melee_on_slide","broker_passive_stimm_increased_duration","broker_passive_stimm_cleanse_on_kill","broker_ability_stimm_field","broker_ability_stimm_field_sub_1","broker_passive_damage_after_toxined_enemies","base_toxin_power_boost_1","broker_passive_toxin_infected_enemies_take_increased_damage","broker_passive_increased_blitz_ammo","broker_keystone_chemical_dependency","broker_passive_reduced_damage_by_toxined","broker_passive_close_range_damage_on_dodge","broker_passive_restore_toughness_on_close_ranged_kill","broker_passive_restore_toughness_on_weakspot_kill","broker_passive_close_ranged_damage","broker_passive_reduced_toughness_damage_during_reload","broker_passive_stun_immunity_on_toughness_broken","broker_passive_reduce_swap_time","broker_passive_reload_speed_on_close_kill","base_toughness_node_buff_medium_1","broker_passive_replenish_toughness_on_ranged_toughness_damage","broker_passive_stamina_on_successful_dodge","broker_passive_ramping_backstabs","broker_passive_stimm_cd_on_kill","broker_ability_stimm_field_sub_2"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '双持游击 + 兴奋剂：靠高机动贴脸清专家、双持切换打节奏，是吃操作的技巧位。',
    sections: [
      { h: '核心思路', p: '双持游击 + 兴奋剂：靠高机动贴脸清专家、双持切换打节奏，是吃操作的技巧位；不是站桩输出职业。', s: 0 },
      { h: '天赋路径', p: '围绕双持、兴奋剂与暴击闪避走线；社区评价远程渣滓近几个补丁走弱、Rampage 增伤被削（数值见数值速查），近战双持更稳。节点已随 1.14 满树补齐。', s: 0 },
      { h: '武器联动', p: '战斗匕首打单体与游击，破片自动手枪清潮与补伤害；双持组合是职业特色，不强行换双手武器。', s: 0 },
      { h: '可换与不点', p: '远程枪手路线在近几个补丁被削弱，不建议新上手就走；兴奋剂相关的叠层与续航要点满再考虑输出节点。', s: 0 },
      { h: '输出循环', p: '用兴奋剂预热，匕首切入打专家与落单目标，被围时切自动手枪清潮并靠闪避脱离；不要第一个冲进正面火力网。', s: 0 },
      { h: '版本备注', p: '补丁修复了兴奋剂实验室效果叠加重复的问题（见数值速查）；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '其他', k: '双持', v: '可同时装备 2 把单手武器（如匕首 + 自动手枪）', src: '官方公告' },
      { tag: '其他', k: '兴奋剂', v: '自制战斗兴奋剂强化自身；1.14.0 修复兴奋剂实验室效果叠加重复', src: '官方补丁 1.14.0 说明' },
      { tag: '天赋', k: 'Rampage!（暴怒）', v: '回满韧性并进入 10 秒暴怒：+35% 近战强度、+20% 近战攻速、+25% 伤害减免；近战命中延长 0.3 秒（20 秒后衰减）', src: '游戏内描述' },
      { tag: '其他', k: '定位', v: '社区视为最吃操作的职业，远程路线近几版走弱', src: '社区整理' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087', author: 'Havoc 40 Tier List（背景阅读）', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区讨论 + 官方补丁核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方补丁 1.14.0 说明'],
    why: [
      { k: "化学依赖 + 兴奋剂补给", v: "化学依赖每层依赖 +10% 技能冷却缩减（最多 3 层），兴奋剂补给铺 20 秒医疗包并共享兴奋剂效果，是兴奋剂循环的核心。" },
      { k: "化学手雷", v: "化学手雷留 15 秒毒区并叠至多 6 层化学毒素，配合剧毒菌株 / 定向毒素把毒伤与减伤一起拉起来。" },
      { k: "无政府主义者 + 双持", v: "无政府主义者给连携 +5% 暴击率，配合双持匕首 + 自动手枪的高频命中；兴奋剂一开就能把暴击与冷却滚起来。" },
      { k: "不点暴怒", v: "暴怒与肾上腺素线吃贴脸连杀，本套吃兴奋剂与毒伤，点数留给冷却与毒区续航。" }
    ],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 7 / 8  护教军 · 电击锤 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'agni-mk-ia-shock-maul', bless: ['锤击', '机会主义者'], perk: ['对防弹甲敌人伤害', '对狂人伤害'] }, ranged: { mark: 'branx-mk-iv-arc-rifle', bless: ['增强电弧跳跃角度', '连续发射'], perk: ['对精英远程伤害', '远程弱点伤害'] } },
    setup: { keystone: 'cryptic_dissector', ability: 'cryptic_discharge', blitz: 'cryptic_servo_skull_improved', aura: 'cryptic_coherency_regen_aura_improved' },
    picked: ["cryptic_discharge_attack_speed_increase","cryptic_discharge","cryptic_damage_vs_electrocuted_scaling_on_charge","cryptic_afflicted_increased_damage","cryptic_melee_crits_electrocute_first","cryptic_toughness_per_charge","cryptic_discharge_toughness","cryptic_discharge_generates_arcs","cryptic_coherency_regen_aura_improved","cryptic_electrocution_applies_brittleness","cryptic_servo_skull_improved","cryptic_stamina_increases_damage","cryptic_crit_chance_based_on_charge","cryptic_crits_grant_tdr","cryptic_servo_skull_improved_tagging","cryptic_dissector","cryptic_dr_on_toughness_break","cryptic_melee_attacks_give_melee_attack_speed","cryptic_cleave_and_impact","cryptic_weakspot_kills_restore_toughness","cryptic_electrocution_defense","cryptic_toughness_on_damage_taken","cryptic_electrocution_toughness","cryptic_electrocution_push","cryptic_corruption_resistance_doom","cryptic_pushing_grants_cleave","cryptic_stun_dr_power","cryptic_multi_hits_grant_power","cryptic_increased_passive_cooldown_regen","cryptic_shared_toughness"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '围绕动力引擎充能与电容循环：电击锤近战触发眩晕与撕裂，弧光步枪点杀远程专家，伺服颅骨自动支援。',
    sections: [
      { h: '核心思路', p: '围绕动力引擎充能与电容循环：电击锤近战触发眩晕与撕裂，弧光步枪点杀远程专家，伺服颅骨在另一侧自动支援。', s: 0 },
      { h: '天赋路径', p: '点剥离协议与伏特发射器、伏特电弧一线；动力引擎充能是节奏核心，防守端取 Resurgence 光环。', s: 0 },
      { h: '武器联动', p: '电击锤配合伏特被动清潮并叠撕裂，弧光步枪处理远程专家；Noospheric Command 经补丁调整后电容消耗降低，但仍非必点。', s: 0 },
      { h: '可换与不点', p: '高难 Havoc 可把 Channelled Motive Force 换成 Medicae Servo-Skull 增加团队容错；电击手雷通常不如留给队友。', s: 0 },
      { h: '输出循环', p: '近战用电击锤打眩晕与撕裂，远程切弧光步枪点专家；电充满时用伏特发射器控场，尽量攒到两层以上再开以触发远程故障。', s: 0 },
      { h: '版本备注', p: '补丁下调了 Noospheric Command 的电容消耗并上调伺服颅骨默认伤害（数值见数值速查）；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '技能', k: '动力引擎（Motive Engine）', v: '基础 3 层充能；每秒 +2% 电容，满 100% 得 1 层；击杀 +2%、精英 / 专家 +4%', src: '官方公告（Skitarii 职业页）' },
      { tag: '技能', k: 'Voltaic Emitter', v: '12 米内触电 2 秒；≥2 层令 30 米内远程敌人武器故障 12 秒；≥3 层时接下来 15 秒攻击使命中敌人触电 2 秒', src: '游戏内描述' },
      { tag: '天赋', k: 'Noospheric Command', v: '电容消耗 30% → 25%（1.14.0）', src: '官方补丁 1.14.0 说明' },
      { tag: '其他', k: '默认 Servo-Skull', v: '默认伤害 100 → 130（1.14.0）', src: '官方补丁 1.14.0 说明' }
    ],
    refs: [
      { site: 'GamesLantern', url: 'https://darktide.gameslantern.com/builds/a29f242a-6421-495a-bf7b-4fea63afe1a3/the-noospheric-vanguard-beginner-friendly-to-auric-high-havoc', author: 'The Noospheric Vanguard', updated: '2026-12-22' },
      { site: '官方', url: 'https://playdarktide.com/news/skitarii-class-out-now', author: 'Fatshark', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（社区原型 + 官方公告核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方公告（Skitarii 职业页）', '官方补丁 1.14.0 说明'],
    why: [{"k":"剥离协议","v":"最多 6 层，每层 +2.5% 伤害与 +2.5% 韧性减伤；受伤掉 1 层、击杀精英 / 专家回 2 层并回 15% 韧性，攻防一体的基石。"},{"k":"伏特发射器 + 复苏","v":"伏特发射器 12 米触电 2 秒，≥2 层让 30 米内远程敌人武器故障 12 秒；复苏补韧性并让连携队友回韧。"},{"k":"工匠伺服颅骨（闪击位）","v":"提供自动火力与数据审讯，离线也能做事；需要直接清群时再换电弧手雷（电弧优先带甲与专家），本套优先省心支援。"},{"k":"电击锤 + 弧光步枪","v":"电击锤近战眩晕与破甲，弧光步枪点远程专家；动力引擎 3 层充能是整套节奏底座，靠击杀与电容循环回充。"}],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ 8 / 8  见习修女 · 修女剑盾 · 金级通用（1.14 完整树） ============ */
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
    kit: { melee: { mark: 'hallowed-mkia-novitiate-blade-and-shield', bless: ['最后防线', '盾击提升近战威力'], perk: ['格挡效率', '对狂人伤害'] }, ranged: { mark: 'banisher-mkvii-stakethrower', bless: ['精确打击', '出血穿透'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: 'dauntless_keystone_spell_slinger', ability: 'dauntless_ability_prayer', blitz: 'dauntless_ability_whip', aura: 'root' },
    picked: ["dauntless_ability_whip_allies","dauntless_ability_whip","dauntless_ability_prayer_holy","dauntless_ability_prayer","dauntless_ability_prayer_bubble","dauntless_ability_empowering_prayer","dauntless_keystone_spell_slinger","dauntless_passive_sanctification_toughness","dauntless_passive_toughness_sharing","dauntless_passive_allies_get_toughness_replenishment_and_corruption_resistance","dauntless_passive_toughness_share","dauntless_keystone_spell_slinger_improved_attack_mode","dauntless_keystone_spell_slinger_extra_ability_resource","dauntless_keystone_spell_slinger_lingering_modes","dauntless_ability_whip_replenish_toughness","dauntless_passive_toughness_on_hit","dauntless_passive_weakspot_toughness","dauntless_passive_ranged_kills_restore_toughness_over_time","dauntless_passive_spent_stamina_replenish_toughness","dauntless_passive_melee_hits_dmg","dauntless_passive_heavy_attacks_increases_heavy_attacks_damage","dauntless_passive_increased_weakspot_damage","dauntless_passive_ranged_dmg_on_elite_kill","dauntless_passive_coherency_radius_increase","dauntless_passive_windup_is_uninterruptible","dauntless_passive_damage_on_melee_multi_hit","dauntless_passive_attack_speed_based_on_faith","dauntless_passive_ranged_defense_while_sprinting","dauntless_passive_elite_and_special_ranged_kills_increase_ability_resource_restored","dauntless_passive_strength_on_ability_used"],
    points: { total: 30, spent: [{ k: '主路线', n: 12 }, { k: '辅路线', n: 10 }, { k: '功能点', n: 8 }] },
    brief: '信仰制支援：选两件信仰之举，用信仰驱动团队减伤、回韧与救场；输出交给队友，自己负责让队伍不倒。',
    sections: [
      { h: '核心思路', p: '信仰制支援：选两件信仰之举，用信仰驱动团队减伤、回韧与救场；输出交给队友，自己负责让队伍不倒。', s: 0 },
      { h: '天赋路径', p: '走战术指挥线取 Sainted Reliquae 与 Inspiring Piety，防御端补圣髑减伤；手法上先放主信仰之举拿进攻增益，再放副位拿防御增益。', s: 0 },
      { h: '武器联动', p: '修女剑盾负责正面格挡与盾击（可挡部分不可格挡重击），定罪钉矛弩远程点名并用信仰祝福钉矛；注意 Auto-Chastise 持远程时不回信仰。', s: 0 },
      { h: '可换与不点', p: '需要前排锚点可改走圣骑士线（God Emperor\'s Beacon）；想近战换血走悔罪者（Auto-Chastise），三者不要混点。', s: 0 },
      { h: '输出循环', p: '开局用信仰之举铺团队增益（圣髑进攻 / 防御二选一，不能同时挂），盾击稳住正面；危急时用盾之厌恶保队友，再用神经鞭与盾击把场面压回去。', s: 0 },
      { h: '版本备注', p: '见习修女随 1.14.0 上线，随后热修修崩溃；圣化等核心数值见数值速查；天赋树与点法已按 1.14 满树补齐。', s: 0 }
    ],
    mechanics: [
      { tag: '其他', k: '信仰（Faith）', v: '开局 100，每秒 +1；六种信仰之举消耗 20–100', src: '官方 Feature Highlight' },
      { tag: '天赋', k: 'Sainted Reliquae', v: '主信仰之举后进入攻击模式（连携内强度 +10%）；副信仰之举后进入防御模式（连携内耐力回复 +20%、韧性减伤 +15%）', src: '游戏内描述' },
      { tag: '天赋', k: '圣化（Sanctification）', v: '每秒造成 2.5% 当前生命伤害，每跳上限 200，最多叠 20 层', src: '官方 / 社区整理' },
      { tag: '技能', k: '盾之厌恶（Shield of Aversion）', v: '消耗 65 信仰；12.5 米内你与队友承伤 -75%、处于不死状态且无法失能 5 秒', src: '游戏内描述' }
    ],
    refs: [
      { site: '游侠网', url: 'https://3g.ali213.net/gl/html/1834273.html', author: '《见习修女天赋加点推荐》', updated: '2026-12-22' },
      { site: '官方', url: 'https://playdarktide.com/news/feature-highlight-sisters-novitiate-talents-and-acts-of-faith', author: 'Fatshark', updated: '2026-12-22' }
    ],
    revs: [{ patch: '1.14.0', date: '2026-12-22', note: '初版整理（官方 Feature Highlight + 中文攻略核对）' }, { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }],
    sources: ['游戏内描述（待实测抄录）', '官方 Feature Highlight（修女天赋与信仰之举）', '官方补丁 1.14.0 说明'],
    why: [{"k":"圣髑","v":"主信仰之举进攻击模式（连携强度 +10%），副信仰之举进防御模式（耐力回复 +20% / 韧性减伤 +15%）；一件换挡，两件都要带。"},{"k":"盾之厌恶 + 神经鞭","v":"盾之厌恶给 12.5 米内团队 75% 减伤与 5 秒不死，神经鞭扇形踉跄并触电 2 秒；一件保命、一件控场，构成信仰之举双位。"},{"k":"激昂言辞（起点）","v":"起点默认给小队 +1 伤口，连携内受伤还会在 16 秒内回 20% 伤害；不占点数，作为光环常驻。"},{"k":"圣髑强化线 + 基础生存","v":"圣徒之怒、崇敬圣髑与信仰回响补攻防模式收益和 50 信仰上限，圣化之盾 / 不可动摇的信仰 / 坚毅之盾把盾祷期间的反打与回信仰补齐。"}],
    note: '全 8 职业 1.14 天赋树已接入（坐标 / 连线 / 机制摘要取自社区 1.14 树数据，中文名为本站暂译，待对照游戏内校核）；picked 与 setup 已按真实树重排为可点亮路径，明细见下：理论构建、basis=theory 表示尚未实测。',
    updated: '2026-12-22'
  },

  /* ============ veteran · 老兵 · 等离子 · 金级漩涡 渗透狙杀 ============ */
  {
    id: "veteran-plasma-infiltrate-auric",
    type: "build",
    class: "veteran",
    name: "老兵 · 等离子 · 金级漩涡 渗透狙杀",
    en: "Veteran · Plasma Gun · Auric Infiltrator",
    badge: "老",
    role: "单体",
    env: ["auric"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "plasma-gun" },
    kit: { melee: { mark: 'catachan-mk-iii-combat-blade', bless: ['未卜先知', '还击'], perk: ['暴击率', '冲刺消耗'] }, ranged: { mark: 'm35-magnacore-mk-iii-plasma-gun', bless: ['聚能爆发', '专注冷却'], perk: ['远程弱点伤害', '对专家远程伤害'] } },
    setup: { keystone: "veteran_snipers_focus", ability: "veteran_invisibility_on_combat_ability", blitz: "veteran_smoke_grenade", aura: "veteran_movement_speed_coherency" },
    picked: ["veteran_smoke_grenade", "veteran_reduced_toughness_damage_in_coherency", "veteran_faster_reload_on_non_empty_clips", "veteran_all_kills_replenish_toughness", "veteran_movement_speed_coherency", "veteran_replenish_toughness_outside_melee", "veteran_better_deployables", "veteran_attack_speed", "veteran_improved_grenades", "veteran_invisibility_on_combat_ability", "base_melee_damage_node_buff_high_2", "veteran_reduced_threat_after_combat_ability", "veteran_toughness_bonus_leaving_invisibility", "veteran_increased_weakspot_power_after_combat_ability", "veteran_elite_kills_reduce_cooldown", "veteran_ads_drain_stamina", "veteran_ammo_increase", "veteran_rending_bonus", "veteran_big_game_hunter", "veteran_snipers_focus", "veteran_replenish_toughness_on_weakspot_kill", "veteran_elite_kills_replenish_toughness", "veteran_reload_speed_on_elite_kill", "veteran_increased_damage_based_on_range", "veteran_replenish_toughness_and_boost_allies", "veteran_reduce_swap_time", "veteran_replenish_grenades", "veteran_extra_grenade", "veteran_increase_damage_vs_elites", "veteran_tdr_on_high_toughness"],
    points: {
      total: 30,
      spent: [
        { k: "左线增伤", n: 12 },
        { k: "渗透功能", n: 10 },
        { k: "生存补点", n: 8 }
      ]
    },
    brief: "渗透绕后 + 神射手专注弱点爆发：烟雾封枪线，等离子在安全窗口点杀重甲与专家；打完就隐，不和潮硬拼。",
    sections: [
      { h: "核心思路", p: "这套不跟潮硬拼：用渗透绕到侧后，趁敌人没转火时用等离子点掉专家与精英；烟雾手雷封住远程视线，杀完靠移速拉开再等下一轮渗透。", s: 0 },
      { h: "天赋路径", p: "左线走远射、死亡射击到神射手专注，拿弱点层数与远程灵巧；中线点渗透及功能点低姿态、猎手决意、神射手，保证进出隐身有移速减伤与首轮强度；收尾补撕裂打击与满载。", s: 0 },
      { h: "武器联动", p: "等离子枪负责对重甲与远程专家的爆发，战斗匕首负责脱身与清落单；等离子过热时切匕首拉扯，渗透冷却转好再切回远程。", s: 0 },
      { h: "可换与不点", p: "更看重烟雾控场可把近战格杀换生存主义者，但会少一截转点移速；不点处刑者姿态与战吼，因为这套靠隐身窗口而非站桩对枪。", s: 0 },
      { h: "输出循环", p: "先丢烟雾遮蔽枪线，开渗透进场，等敌人丢失目标后蓄力等离子打弱点；被贴脸用匕首与低姿态脱战，隐身结束前撤到掩体后。", s: 0 },
      { h: "版本备注", p: "机制与数值取 1.14 社区树数据；节点中文名为站点暂译，以游戏内中文为准。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "渗透", v: "回满韧性并隐身 8 秒、移速 +25%；离开隐身时压制附近敌人；隐身期间及后 8 秒伤害 +30%，攻击会破隐；冷却 40 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "神射手专注", v: "远程弱点击杀叠 3 层专注（上限 10 层，持续 5 秒）；每层 +7.5% 远程灵巧强度、+1% 换弹速度", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "烟雾手雷", v: "掷出持续 15 秒的烟雾，遮蔽多数敌人视线并缩短烟雾内敌人视野", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "死亡射击", v: "远程次要攻击期间暴击率 +25%、晃动 -60%，但每秒失 0.33 耐力、每发再失 0.1", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "渗透 + 烟雾手雷", v: "一套保命窗口：烟雾挡住远程枪线，渗透给移速与增伤；不选战吼是因为这套要绕侧后，不站正面报点。" },
      { k: "神射手专注（左线基石）", v: "弱点击杀叠专注，每层加远程灵巧并返换弹；配合等离子蓄力弱点一枪滚雪球，比焦点目标更吃个人枪法。" },
      { k: "死亡射击 + 远射", v: "把远程输出集中在弱点与中远距离，避免和近战专家贴脸；代价是掉耐力，所以要用低姿态与匕首脱战补回来。" },
      { k: "低姿态 + 猎手决意", v: "低姿态让脱隐瞬间降仇恨，猎手决意给 50% 韧性减伤；两者都是渗透功能点，不靠数值硬顶。" },
      { k: "撕裂打击 + 满载", v: "收尾补 10% 撕裂处理重甲，满载补备弹，避免长线局打空等离子。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/9a60607c-f220-4903-9931-f21cb4cf0785/auric-maelstrom-lazy-mans-1-build-wonder",
        author: "jujubes69",
        updated: "2026-12-22"
      },
      { site: "B站", url: "https://www.bilibili.com/opus/983640496843784201", author: "B站专栏《老兵配装bd攻略 26年12月版》", updated: "2026-12-22" },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Veteran_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "Fextralife Wiki（节点名参考）"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ veteran · 老兵 · 电击锤 · 远征 处刑者清潮 ============ */
  {
    id: "veteran-shockmaul-stance-expedition",
    type: "build",
    class: "veteran",
    name: "老兵 · 电击锤 · 远征 处刑者清潮",
    en: "Veteran · Shock Maul · Expedition Executioner",
    badge: "老",
    role: "清潮",
    env: ["base", "expedition"],
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "shock-maul", ranged: "quickdraw-stub-revolver" },
    kit: { melee: { mark: 'agni-mk-ia-shock-maul', bless: ['锤击', '粉碎者'], perk: ['对精英伤害', '冲击'] }, ranged: { mark: 'zarona-mk-iia-quickdraw-stub-revolver', bless: ['精确打击', '近身平射'], perk: ['对精英远程伤害', '远程暴击伤害'] } },
    setup: { keystone: "veteran_weapon_switch_passive", ability: "veteran_combat_ability_elite_and_special_outlines", blitz: "veteran_grenade_apply_bleed", aura: "veteran_increased_damage_coherency" },
    picked: ["veteran_grenade_apply_bleed", "veteran_reduced_toughness_damage_in_coherency", "veteran_faster_reload_on_non_empty_clips", "veteran_all_kills_replenish_toughness", "veteran_increase_damage_vs_elites", "veteran_extra_grenade", "veteran_increased_damage_coherency", "veteran_replenish_toughness_outside_melee", "veteran_better_deployables", "veteran_combat_ability_coherency_outlines", "veteran_combat_ability_elite_and_special_outlines", "base_toughness_node_buff_medium_2", "veteran_combat_ability_ranged_roamer_outlines", "veteran_rending_bonus", "veteran_big_game_hunter", "veteran_elite_kills_reduce_cooldown", "veteran_weapon_switch_passive", "veteran_increase_damage_after_sprinting", "veteran_movement_speed_towards_downed", "veteran_increase_suppression", "veteran_ranged_power_out_of_melee", "veteran_allies_in_coherency_share_toughness_gain", "veteran_replenish_toughness_on_weakspot_kill", "veteran_elite_kills_replenish_toughness", "veteran_reload_speed_on_elite_kill", "veteran_increased_damage_based_on_range", "veteran_replenish_toughness_and_boost_allies", "veteran_reduce_swap_time", "veteran_replenish_grenades", "veteran_improved_grenades"],
    points: {
      total: 30,
      spent: [
        { k: "姿态中线", n: 10 },
        { k: "武器专家右线", n: 12 },
        { k: "生存补点", n: 8 }
      ]
    },
    brief: "处刑者姿态开远程爆发窗口，武器专家把切枪变成增益；电击锤控住贴脸怪，左轮与破片补近距清潮。",
    sections: [
      { h: "核心思路", p: "用近战击杀叠武器专家的远程专家层数，切远程瞬间吃满攻速与暴击；处刑者姿态负责在怪潮压上来时开一段稳定远程输出，电击锤与破片手雷清掉近身威胁。", s: 0 },
      { h: "天赋路径", p: "中线拿处刑者姿态与破片手雷，点强化目标优先级、反击火力补高亮与压制；底层与右线收武器专家、精英猎人、撕裂打击与满载，保证切枪后的爆发质量。", s: 0 },
      { h: "武器联动", p: "电击锤的范围击晕与破片手雷清小怪，速拔左轮吃处刑者姿态的暴击与弱点收益；武器专家让每次切枪都带攻速与下一发暴击率。", s: 0 },
      { h: "可换与不点", p: "想更稳可把处刑者姿态换战吼，但会失去远程窗口；不点渗透与生存主义者，因为这套靠击杀节奏滚起来，不吃隐身与弹药光环。", s: 0 },
      { h: "输出循环", p: "先用左轮点掉落单远程，切电击锤收近战叠武器专家；潮涌上来丢破片、开处刑者姿态打一轮弱点，姿态结束切回电击锤继续叠层。", s: 0 },
      { h: "版本备注", p: "1.14 节点与数值取自社区树数据；中文名为暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "处刑者姿态", v: "5 秒远程姿态：远程与弱点伤害各 +25%、每秒回 10% 韧性、散布后坐大减；高亮 6 秒内精英与专家，击杀刷新 6 秒，冷却 30 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "武器专家", v: "近战击杀叠远程专家（10 层）：持远程每层 +2% 远程攻速、+2% 换弹，下一发 +33% 远程暴击；远程击杀叠近战专家（1 层）", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "破片手雷", v: "掷出延迟爆炸手雷，使命中敌人流血 6 层", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "精英猎人", v: "对精英敌人基础伤害 +15%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "武器专家", v: "近战击杀换远程增伤、远程击杀换近战加速，正好覆盖切枪循环；不选焦点目标与神射手专注，因为这套要的是下一发暴击而不是持续标记。" },
      { k: "处刑者姿态 + 强化目标优先级", v: "姿态本身只有面板，强化目标优先级补 6 秒高亮与击杀续时，清专家才稳定。" },
      { k: "反击火力", v: "让姿态额外高亮所有人形远程敌人，左轮可优先点名；和「越大越难逃」同组二选一，常规局人形目标更多。" },
      { k: "火力小队 + 精英猎人", v: "火力小队给连携增伤，精英猎人稳定处理专家；两者不改变循环，只把伤害下限抬高。" },
      { k: "破片手雷", v: "相比克拉克更偏清潮，和电击锤一起处理贴脸小怪；把烟雾与克拉克留给生存或重甲压力更大的配置。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/9a60607c-f220-4903-9931-f21cb4cf0785/auric-maelstrom-lazy-mans-1-build-wonder",
        author: "jujubes69",
        updated: "2026-12-22"
      },
      { site: "B站", url: "https://www.bilibili.com/opus/983640496843784201", author: "B站专栏《老兵配装bd攻略 26年12月版》", updated: "2026-12-22" },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Veteran_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "Fextralife Wiki（节点名参考）"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ zealot · 狂信徒 · 动力剑 · 金级漩涡 炽热暴击 ============ */
  {
    id: "zealot-powersword-blazing-auric",
    type: "build",
    class: "zealot",
    name: "狂信徒 · 圣物剑 · 金级漩涡 炽热暴击",
    en: "Zealot · Relic Blade · Auric Blazing Piety",
    badge: "狂",
    role: "清潮",
    env: ["auric"],
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "relic-blade", ranged: "shredder-autopistol" },
    kit: { melee: { mark: 'munitorum-mk-x-relic-blade', bless: ['按热量提升威力', '完美格挡后攻速提升'], perk: ['暴击率', '对狂人伤害'] }, ranged: { mark: 'ius-mk-iv-shredder-autopistol', bless: ['接连不断', '持续射击'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: "zealot_fanatic_rage", ability: "zealot_attack_speed_post_ability", blitz: "zealot_improved_stun_grenade", aura: "zealot_stamina_cost_multiplier_aura" },
    picked: ["zealot_increased_crit_and_weakspot_damage_after_dodge", "zealot_toughness_on_dodge", "zealot_backstab_damage", "zealot_improved_stun_grenade", "zealot_damage_vs_elites", "zealot_stamina_cost_multiplier_aura", "zealot_reduced_damage_after_dodge", "zealot_damage_boosts_movement", "zealot_resist_death", "zealot_attack_speed", "zealot_attack_speed_post_ability", "zealot_crits_apply_bleed", "base_melee_damage_node_buff_medium_1", "zealot_stacking_melee_damage_after_dodge", "base_melee_damage_node_buff_medium_4", "base_toughness_damage_reduction_node_buff_medium_1", "zealot_bled_enemies_take_more_damage", "zealot_fanatic_rage", "zealot_melee_crits_restore_stamina", "zealot_shared_fanatic_rage", "zealot_fanatic_rage_improved", "zealot_increase_ranged_close_damage", "zealot_multi_hits_increase_damage", "zealot_toughness_while_shooting", "zealot_toughness_in_melee", "zealot_toughness_on_heavy_kills", "zealot_reduced_damage_from_ranged", "zealot_increased_damage_vs_resilient", "zealot_resist_death_golden_toughness", "zealot_resist_death_fire"],
    points: {
      total: 30,
      spent: [
        { k: "中线起手", n: 10 },
        { k: "暴击右线", n: 12 },
        { k: "基石补点", n: 8 }
      ]
    },
    brief: "炽热虔诚滚暴击、忠信之怒提供突进与必暴起手；圣物剑靠热量条打充能重击，破片自动手枪补远程与近距压制。",
    sections: [
      { h: "核心思路", p: "以高暴击与攻速滚雪球：用忠信之怒切入触发炽热虔诚，在狂怒窗口内靠圣物剑的充能斩击与自动手枪快速制造击杀，保持暴击增益不断档。", s: 0 },
      { h: "天赋路径", p: "中线取忠信之怒与震爆手雷，补虔诚狂热与至死不渝系（至死不渝 / 复起 / 至死不渝·改乙）作保底；右线走狂热（光环）、还击、血盲与不息，围绕暴击与流血堆伤害；基石点炽热虔诚并补感染热忱、正义战士强化狂怒收益。", s: 0 },
      { h: "武器联动", p: "圣物剑按热量条提升威力，完美格挡与弱点命中降温（祝福选按热量提升威力 / 完美格挡后攻速提升），破片自动手枪负责拉仇恨与补远程（祝福选接连不断 / 持续射击）；震爆手雷在冲入前打断敌群，给忠信之怒的第一次暴击创造窗口。", s: 0 },
      { h: "可换与不点", p: "队伍缺控可把震爆换焚身或信仰之刃；不点殉道（缺口增伤），因为这套要满血滚暴击，不靠卖伤口换面板；至死不渝系只作为致命伤保底，不是主轴。", s: 0 },
      { h: "输出循环", p: "先震爆手雷定住正面，开忠信之怒突进拿必暴与攻速；狂怒期内用圣物剑蓄力斩击（盯紧热量条）优先杀精英与专家叠暴击，血线压力大时切自动手枪拉开，等下一轮技能。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名为暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "炽热虔诚", v: "狂怒激活时暴击率 +15% 持续 8 秒；25 米内死亡 25 个敌人触发狂怒，暴击也计入触发进度", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "忠信之怒", v: "向前突进，回复 50% 韧性并获 +20% 攻速 10 秒；下一次近战命中 +25% 伤害、+100% 撕裂且必定暴击，冷却 30 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "灾祸", v: "近战暴击使目标流血；近战命中流血敌人获得 +10% 暴击率 3 秒，可叠 3 层", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "血盲", v: "流血的敌人受到的伤害 +15%，持续 5 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "武器", k: "圣物剑（Relic Blade）", v: "双手动力剑：按热量条提升威力，完美格挡与弱点命中降温；过热锁死后爆炸并短暂锁死", src: "武器库（1.14 解包）" },
      { tag: "祝福", k: "按热量提升威力 / 完美格挡后攻速提升", v: "圣物剑祝福池：威力 +4%（按热量提升威力）、近战攻速 +12%（完美格挡后攻速提升）", src: "武器库祝福池（1.14 解包值）" },
      { tag: "专长", k: "暴击率 / 对狂人伤害", v: "近战专长池：暴击率 +5%、对狂人伤害 +25%（T4）；自动手枪槽带 对狂人伤害 / 对防弹甲敌人伤害", src: "武器库专长池（1.14 解包值）" }
    ],
    why: [
      { k: "炽热虔诚 + 感染热忱 / 正义战士", v: "狂怒期间暴击率 +15%，正义战士再 +10%，感染热忱把 +10% 暴击率分享给连携；不选殉道是因为这套满血滚暴击，不靠缺口增伤。" },
      { k: "忠信之怒 + 虔诚狂热 + 回气", v: "忠信之怒突进 + 必暴 + 20% 攻速并回 50% 韧性；虔诚狂热再补 +10% 攻速 / +5% 移速，回气让闪避回 15% 韧性，起手与断档都有底。" },
      { k: "灾祸 + 血盲 + 还击 / 不息", v: "暴击挂流血、流血目标增伤 15%，还击叠闪避后近战伤害，不息让近战暴击回 10% 耐力；伤害与耐力一起滚起来。" },
      { k: "狂热 + 决斗者 / 背刺者 / 良好平衡 / 神速之怒", v: "狂热光环给连携 -15% 耐力消耗，决斗者闪避后灵巧 +50%，背刺者背侧 +25%，良好平衡闪避后 +25% 减伤，神速之怒受伤 +15% 移速。" },
      { k: "震爆手雷 + 精英 / 续航节点", v: "震爆手雷补瞬发控场，诛灭亵渎者对精英 +15%、蔑视叠命中增伤、荡涤不洁对感染 / 不屈 +20%、血之祝圣抬高近距远程伤害。" },
      { k: "至死不渝系 + 泰拉之声 / 内外皆敌 / 排队受死 / 凶戾献祭", v: "至死不渝 + 复起 + 至死不渝·改乙只作 8 秒不死保底；泰拉之声、内外皆敌与凶戾献祭补回韧，排队受死给远程抗性 +20%。" }
    ],
    refs: [
      { site: "B站", url: "https://www.bilibili.com/opus/772998344329920521", author: "B站专栏《狂信徒全武器天赋配装推荐 26/12 版》", updated: "2026-12-22" },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Zealot_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 近战改圣物剑（狂信徒可用）并重写武器联动；修正与已选节点矛盾的文案（殉道 / 虔诚朝圣者 / 狂热）；why 覆盖全部已选节点；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "Fextralife Wiki（节点名参考）"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ zealot · 狂信徒 · 战斗匕首 · 死灵试炼 隐匿处决 ============ */
  {
    id: "zealot-combatblade-shroudfield-mortis",
    type: "build",
    class: "zealot",
    name: "狂信徒 · 战斗匕首 · 死灵试炼 隐匿处决",
    en: "Zealot · Combat Blade · Mortis Shroudfield",
    badge: "狂",
    role: "单体",
    env: ["mortis", "expedition"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "quickdraw-stub-revolver" },
    kit: { melee: { mark: 'catachan-mk-iii-combat-blade', bless: ['无情背刺', '未卜先知'], perk: ['对精英伤害', '暴击伤害'] }, ranged: { mark: 'zarona-mk-iia-quickdraw-stub-revolver', bless: ['精确打击', '恐怖阻击'], perk: ['对专家远程伤害', '远程弱点伤害'] } },
    setup: { keystone: "zealot_quickness_passive", ability: "zealot_stealth", blitz: "zealot_throwing_knives", aura: "zealot_corruption_healing_coherency_improved" },
    picked: ["zealot_throwing_knives", "zealot_damage_vs_elites", "zealot_increased_crit_and_weakspot_damage_after_dodge", "zealot_toughness_on_dodge", "zealot_backstab_damage", "zealot_weapon_special_damage", "zealot_hits_grant_stacking_damage", "zealot_resist_death", "zealot_corruption_healing_coherency_improved", "zealot_revive_speed", "zealot_elite_kills_empowers", "zealot_stealth", "zealot_attack_speed", "zealot_increased_duration", "zealot_leaving_stealth_restores_toughness", "zealot_stealth_cooldown_regeneration", "zealot_quickness_passive", "zealot_backstab_kills_restore_cd", "base_melee_damage_node_buff_medium_4", "zealot_sprint_improvements", "zealot_quickness_increased_duration", "zealot_increase_ranged_close_damage", "zealot_multi_hits_increase_damage", "zealot_toughness_while_shooting", "zealot_toughness_in_melee", "zealot_toughness_on_heavy_kills", "zealot_reduced_damage_from_ranged", "zealot_increased_damage_vs_resilient", "zealot_resist_death_golden_toughness", "zealot_resist_death_fire"],
    points: {
      total: 30,
      spent: [
        { k: "潜行中线", n: 11 },
        { k: "动量右线", n: 11 },
        { k: "功能点", n: 8 }
      ]
    },
    brief: "遮蔽之域绕后处决：靠隐身背击与冷却返还连续点名精英；净化信标负责队伍腐化续航，专打死灵试炼与远征。",
    sections: [
      { h: "核心思路", p: "把遮蔽之域当短冷却刺杀键：隐身靠近高价值目标打背击，击杀后用完美主义返还冷却，再靠不倦热忱与永恒把节奏压短；净化信标处理试炼里的腐化。", s: 0 },
      { h: "天赋路径", p: "走遮蔽之域与信仰之刃，点大师级遮蔽之域、振奋启示延长窗口并补减伤；右线取完美主义、神圣工具与振奋启示；基石点无情裁决，补永恒与不倦热忱提高容错。", s: 0 },
      { h: "武器联动", p: "战斗匕首高机动高背击，速拔左轮处理被拉开距离的精英；左轮击杀也能触发冷却返还，匕首负责贴身后快速解决。", s: 0 },
      { h: "可换与不点", p: "需要团队保命可把净化信标换祝福，但死灵试炼腐化压力更大时优先净化信标；不点殉道与开祷，这套靠隐身而非站场。", s: 0 },
      { h: "输出循环", p: "先看高价值目标位置，开遮蔽之域贴背，匕首或左轮完成击杀触发返还；脱隐吃振奋启示减伤拉开，等冷却转好再下一次。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "遮蔽之域", v: "隐身 3 秒：移速 +20%、背击与灵巧伤害 +150%、暴击率 +100%、近战撕裂 +100%；攻击会打破隐身，冷却 30 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "完美主义", v: "潜行击杀返还技能冷却：巨兽 50%、欧格林 30%、其余 15%", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "振奋启示", v: "遮蔽之域回复 50% 韧性；离开隐身时获得 +30% 伤害抗性 8 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "净化信标", v: "你与连携队友每秒从当前伤口治疗 1.5 腐化", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "遮蔽之域 + 大师级遮蔽之域", v: "隐身给背击与灵巧 +150%，大师级再延 2 秒并在脱隐后给减伤与威胁降低；不选开祷是因为这套要主动找目标而不是守点。" },
      { k: "完美主义 + 不倦热忱", v: "击杀返还冷却（巨兽 / 欧格林 / 普通递减）与冲刺减耗、免减速一起，让潜行—击杀—再潜行的循环更紧。" },
      { k: "无情裁决 + 永恒", v: "移动叠动量、命中换成攻速与伤害，长时间潜行跑图正好叠满；永恒把增益拖到 10 秒，补隐身空窗。" },
      { k: "信仰之刃 + 神圣工具", v: "飞刀远距离补刀，神圣工具在武器特殊后给下一击增伤；不选焚身 / 震爆是因为隐身贴近后不需要范围控。" },
      { k: "净化信标", v: "死灵试炼与远征的腐化压力高，信标每秒清 1.5 腐化，换掉纯输出光环换队伍容错。" }
    ],
    refs: [
      { site: "B站", url: "https://www.bilibili.com/opus/772998344329920521", author: "B站专栏《狂信徒全武器天赋配装推荐 26/12 版》", updated: "2026-12-22" },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Zealot_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "Fextralife Wiki（节点名参考）"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ psyker · 灵能者 · 念力护盾 · Havoc 控场 ============ */
  {
    id: "psyker-shield-havoc",
    type: "build",
    class: "psyker",
    name: "灵能者 · 念力护盾 · Havoc 40 控场",
    en: "Psyker · Telekine Shield · Havoc 40 Controller",
    badge: "灵",
    role: "控场",
    env: ["havoc", "auric"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "blaze-force-sword", ranged: "quickdraw-stub-revolver" },
    kit: { melee: { mark: 'obscurus-mk-ii-blaze-force-sword', bless: ['可格挡远程', '优势'], perk: ['对狂人伤害', '对精英伤害'] }, ranged: { mark: 'zarona-mk-iia-quickdraw-stub-revolver', bless: ['精确打击', '荣耀猎手'], perk: ['对精英远程伤害', '对专家远程伤害'] } },
    setup: { keystone: "psyker_new_mark_passive", ability: "psyker_combat_ability_force_field", blitz: "psyker_grenade_chain_lightning", aura: "psyker_aura_crit_chance_aura" },
    picked: ["psyker_grenade_chain_lightning", "base_toughness_node_buff_medium_5", "psyker_crits_empower_next_attack", "psyker_crits_regen_toughness_movement_speed", "psyker_aura_crit_chance_aura", "base_toughness_damage_reduction_node_buff_medium_1", "psyker_damage_to_peril_conversion", "psyker_2_tier_3_name_2", "psyker_damage_resistance_stun_immunity", "psyker_shield_extra_charge", "psyker_combat_ability_force_field", "psyker_warp_charge_reduces_toughness_damage_taken", "psyker_shield_stun_passive", "psyker_new_mark_passive", "psyker_stat_mix", "psyker_block_costs_warp_charge", "base_toughness_node_buff_medium_4", "psyker_toughness_on_warp_kill", "psyker_toughness_on_vent", "psyker_toughness_on_melee", "psyker_elite_kills_add_warpfire", "psyker_chance_to_vent_on_kill", "psyker_chain_lightning_heavy_attacks", "psyker_chain_lightning_improved_target_buff", "psyker_improved_dodge", "psyker_force_staff_bonus", "psyker_killing_enemy_with_warpfire_boosts", "psyker_cleave_from_peril", "psyker_kills_stack_other_weapon_damage", "psyker_venting_improvements"],
    points: {
      total: 30,
      spent: [
        { k: "护盾中线", n: 11 },
        { k: "天命右线", n: 10 },
        { k: "危力管控", n: 9 }
      ]
    },
    brief: "念力护盾 + 强化护盾当移动掩体，惩击链住精英；扰乱天命补团队标记，给后排创造站桩输出窗口。",
    sections: [
      { h: "核心思路", p: "把念力护盾当团队掩体使用：架盾挡枪线，惩击打断并连锁控制，扰乱天命把精英标记出来给队友集火；自身靠烈焰力场剑格挡自保。", s: 0 },
      { h: "天赋路径", p: "中线取念力护盾、强化护盾与衰弱阈值，让护盾更耐打且给敌人上易伤；右线走扰乱天命补标记收益；辅助点无形专注、不过一场梦降低临界危力风险，光环预知给队伍暴击。", s: 0 },
      { h: "武器联动", p: "烈焰力场剑负责近身格挡与补伤害，速拔左轮点远；惩击蓄力控场期间由队友输出，护盾立起来后自己再切远程点残血。", s: 0 },
      { h: "可换与不点", p: "队伍不需要护盾可把强化护盾换念力穹顶打大范围；不点审视凝视与飞刃，因为这套危力要留给惩击与护盾循环。", s: 0 },
      { h: "输出循环", p: "先架念力护盾占住枪线，惩击锁住冲脸精英，给队友标记扰乱天命；危力接近临界时停手或用匕首拉开，靠不过一场梦把伤害转危力再泄掉。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "念力护盾", v: "在身前生成持续 17.5 秒的护盾，阻挡敌方远程攻击，你与队友可穿过它射击；基础冷却 40 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "强化护盾", v: "念力护盾可储存 2 次充能", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "衰弱阈值", v: "念力护盾有 20% 几率使穿过的敌人触电；专家 100% 触电，但会对护盾造成伤害", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "扰乱天命", v: "每秒有几率标记 40 米内敌人；击杀被标记敌人回复 25% 韧性、+20% 移速 2.5 秒，并获得 5 秒精准加成（每层 +1% 伤害）", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "惩击", v: "蓄力引导生化闪电，锁定并眩晕敌人，可扩散至附近敌人；蓄力提高扩散与伤害", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "念力护盾 + 强化护盾 + 衰弱阈值", v: "两层充能提高容错，衰弱阈值让穿过护盾的敌人触电易伤；不点念力穹顶是因为 Havoc 地形窄，固定掩体比大穹顶更好卡位。" },
      { k: "惩击", v: "蓄力锁敌并眩晕，是把冲脸专家按在护盾外的核心；不选脑裂 / 飞刃，因为这套危力预算要留给护盾与惩击。" },
      { k: "扰乱天命", v: "给队友 5 秒精准加成与击杀回韧，把个人控场转成团队增伤；不选强化灵能，是因为惩击本身伤害不是主轴。" },
      { k: "预知光环 + 无形专注 / 不过一场梦", v: "预知给全队 5% 暴击，无形专注与不过一场梦降低临界危力暴毙风险，保证长时间举盾不断档。" },
      { k: "烈焰力场剑 + 速拔左轮", v: "力场剑负责格挡与近身补伤，左轮点远；不投近战专精，省点数给护盾与危力管控。" }
    ],
    refs: [
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Psyker_Builds", author: "Fextralife Wiki", updated: "2026-12-22" },
      { site: "DontLag", url: "https://dontlag.com/articles/warhammer-40000-darktide-best-psyker-build", author: "DontLag", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ psyker · 灵能者 · 战斗匕首 · 金级漩涡 凝视近战 ============ */
  {
    id: "psyker-blade-scriers-auric",
    type: "build",
    class: "psyker",
    name: "灵能者 · 战斗匕首 · 金级漩涡 凝视近战",
    en: "Psyker · Combat Blade · Auric Scrier's Gaze",
    badge: "灵",
    role: "单体",
    env: ["auric"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "inferno-force-staff" },
    kit: { melee: { mark: 'catachan-mk-iii-combat-blade', bless: ['还击', '未卜先知'], perk: ['暴击率', '灵巧'] }, ranged: { mark: 'rifthaven-mk-ii-inferno-force-staff', bless: ['亚空间枢纽', '穿透火焰'], perk: ['对精英远程伤害', '对不屈敌人伤害'] } },
    setup: { keystone: "psyker_empowered_ability", ability: "psyker_combat_ability_stance", blitz: "psyker_grenade_throwing_knives", aura: "psyker_aura_damage_vs_elites" },
    picked: ["psyker_grenade_throwing_knives", "base_toughness_node_buff_medium_5", "psyker_crits_empower_next_attack", "psyker_crits_regen_toughness_movement_speed", "psyker_aura_damage_vs_elites", "base_toughness_damage_reduction_node_buff_medium_1", "psyker_combat_ability_stance", "psyker_warp_charge_reduces_toughness_damage_taken", "psyker_damage_resistance_stun_immunity", "psyker_2_tier_3_name_2", "psyker_overcharge_increased_movement_speed", "psyker_overcharge_stance_infinite_casting", "psyker_overcharge_reduced_warp_charge", "psyker_empowered_ability", "psyker_increased_blitz_damage", "psyker_damage_based_on_warp_charge", "base_toughness_node_buff_medium_4", "psyker_empowered_grenades_passive_improved", "psyker_empowered_grenades_increased_max_stacks", "psyker_toughness_on_warp_kill", "psyker_toughness_on_vent", "psyker_toughness_on_melee", "psyker_elite_kills_add_warpfire", "psyker_chance_to_vent_on_kill", "psyker_throwing_knives_piercing", "psyker_throwing_knives_cast_speed", "psyker_damage_to_peril_conversion", "psyker_improved_dodge", "psyker_force_staff_bonus", "psyker_killing_enemy_with_warpfire_boosts"],
    points: {
      total: 30,
      spent: [
        { k: "凝视中线", n: 11 },
        { k: "飞刃左线", n: 10 },
        { k: "基石与生存", n: 9 }
      ]
    },
    brief: "审视凝视 + 强化灵能：飞刃起手清远程，切战斗匕首吃凝视增伤与灵能充能，靠现实锚把危力压住。",
    sections: [
      { h: "核心思路", p: "开审视凝视后打近战爆发：飞刃先手清远程与上危力，切战斗匕首贴脸吃伤害与暴击增益；用现实锚、亚空间解放把危力风险压住。", s: 0 },
      { h: "天赋路径", p: "中线取审视凝视与其功能点亚空间疾行、亚空间解放；左线飞刃并补生物磁石；基石点强化灵能，补充能完毕让强化飞刃更稳；光环用动能威压抬对精英伤害。", s: 0 },
      { h: "武器联动", p: "炼狱力场杖远距离挂灵魂火与危力，战斗匕首近身收残；凝视期间力场杖与匕首交错，保持危力在可控区间。", s: 0 },
      { h: "可换与不点", p: "怕危力爆表可把飞刃换惩击，但会失去瞬发远程清杂；不点念力护盾与慰藉尖啸，因为这套不站桩。", s: 0 },
      { h: "输出循环", p: "先飞刃清远程并攒危力，开审视凝视加速贴近，匕首弱点连击；危力接近 100% 时切力场杖，用现实锚与凝视结束窗口泄压。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "审视凝视", v: "平息 50% 危力；+10% 伤害与弱点、+20% 暴击与韧性减伤；每秒回 2.5% 韧性并 +1% 伤害（最高 +30%）；危力 100% 结束，冷却 25 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "强化灵能", v: "击杀有 10% 几率强化下一次闪击：强化飞刃危力消耗 -100%、基础伤害 125 → 150 且不消耗充能", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "现实锚", v: "审视凝视期间危力生成 -20%、平息速度 +30%", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "生物磁石", v: "强化灵能触发几率由 10% 提高到 15%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "审视凝视 + 现实锚 / 亚空间解放", v: "凝视给 50% 平息、伤害暴击与每秒回韧，但危力会累积；现实锚降生成提平息，亚空间解放兜底防自爆。" },
      { k: "强化灵能 + 充能完毕", v: "击杀 10% 强化下一次闪击，飞刃强化后不耗充能且伤害 125 → 150；充能完毕让强化最多存 3 层，连续清场更稳。" },
      { k: "飞刃 + 生物磁石", v: "飞刃补远程与先手危力，生物磁石把强化触发率抬到 15%；不选惩击是因为这套要走位近战，需要瞬发。" },
      { k: "动能威压光环", v: "给全队对精英 +10% 伤害，近战收精英时收益直接；不选先知威压是因为冷却缩减对这套短循环帮助有限。" },
      { k: "战斗匕首", v: "高机动与灵巧加成吃凝视暴击，配合亚空间疾行 +20% 移速贴脸；不投力场剑专精，把点数留给凝视功能点。" }
    ],
    refs: [
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Psyker_Builds", author: "Fextralife Wiki", updated: "2026-12-22" },
      { site: "DontLag", url: "https://dontlag.com/articles/warhammer-40000-darktide-best-psyker-build", author: "DontLag", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ ogryn · 欧格林 · 板盾战锤 · Havoc 40 嘲讽守护 ============ */
  {
    id: "ogryn-feelnopain-havoc",
    type: "build",
    class: "ogryn",
    name: "欧格林 · 板盾战锤 · Havoc 40 嘲讽守护",
    en: "Ogryn · Slab Shield · Havoc 40 Feel No Pain",
    badge: "欧",
    role: "坦克",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "slab-shield-maul", ranged: "rumbler" },
    kit: { melee: { mark: 'gromm-mk-i-mk-v-battle-maul-slab-shield', bless: ['坚定打击', '最后防线'], perk: ['对精英伤害', '对狂人伤害'] }, ranged: { mark: 'lorenz-mk-vi-rumbler', bless: ['全孔射击', '惩罚射击'], perk: ['对精英远程伤害', '对杂兵远程伤害'] } },
    setup: { keystone: "ogryn_carapace_armor", ability: "ogryn_taunt_shout", blitz: "ogryn_grenade_frag", aura: "ogryn_toughness_regen_aura" },
    picked: ["ogryn_grenade_frag", "ogryn_ogryn_killer", "ogryn_multi_heavy_toughness", "ogryn_more_hits_more_damage", "ogryn_taunt_shout", "ogryn_ranged_damage_immunity", "ogryn_bracing_reduces_damage_taken", "base_toughness_damage_reduction_node_buff_medium_1", "ogryn_taunt_restore_toughness", "ogryn_taunt_damage_taken_increase", "ogryn_toughness_regen_aura", "ogryn_melee_stagger", "ogryn_carapace_armor", "ogryn_damage_taken_by_all_increases_strength_tdr", "ogryn_wield_speed_increase", "ogryn_ally_elite_kills_grant_cooldown", "ogryn_carapace_armor_trigger_on_zero_stacks", "ogryn_carapace_armor_add_stack_on_push", "ogryn_carapace_armor_more_toughness", "ogryn_targets_recieve_damage_taken_increase_debuff", "ogryn_toughness_while_bracing", "ogryn_revenge_damage", "ogryn_single_heavy_toughness", "ogryn_reload_speed_on_empty", "ogryn_increased_coherency_toughness", "ogryn_melee_attacks_give_mtdr", "ogryn_damage_reduction_on_high_stamina", "ogryn_corruption_resistance", "ogryn_damage_reduction_after_elite_kill", "ogryn_weakspot_damage"],
    points: {
      total: 30,
      spent: [
        { k: "嘲讽中线", n: 10 },
        { k: "减伤底层", n: 12 },
        { k: "清潮补点", n: 8 }
      ]
    },
    brief: "不知疼痛叠减伤、忠诚守护者嘲讽拉仇恨；靠近点！保连携回韧，专在 Havoc 高难里站住前排。",
    sections: [
      { h: "核心思路", p: "不追输出，目标是不倒：靠忠诚守护者把敌人嘲讽到自己身上，用不知疼痛与重击减伤吃掉第一波，再用破片炸弹与轰鸣者帮队伍清潮。", s: 0 },
      { h: "天赋路径", p: "中线走忠诚守护者与功能点不疼！、宝贵分心，让嘲讽期间回韧并让目标易伤；底层点不知疼痛并补痛楚爆发、最硬！、最强！；光环选靠近点！强化连携回韧。", s: 0 },
      { h: "武器联动", p: "板盾与战锤负责举盾格挡、盾击与重击叠不知疼痛；轰鸣者榴弹炮清密集潮并把漏网专家炸倒，帮队友减轻正面压力。", s: 0 },
      { h: "可换与不点", p: "队友已有稳定坦克可把靠近点！换碎骨者光环补输出，但不建议同时少掉两个生存点；不点重击者与爆发限制解除，因为这套不靠自我输出。", s: 0 },
      { h: "输出循环", p: "正面举盾接火，忠诚守护者嘲讽后接盾击与重击；掉层后靠痛楚爆发击退回韧，潮多时切轰鸣者炸一发再切回盾。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "不知疼痛", v: "获得 10 层：每层 +3% 韧性回复与 +3% 伤害减免；受伤移除 1 层，每 2 秒恢复 1 层", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "忠诚守护者", v: "嘲讽 12 米内敌人 15 秒只攻击你，效果在 3 秒与 6 秒后重复；冷却 50 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "不疼！", v: "忠诚守护者及其重复触发回复 10% 韧性，并每个受影响敌人每秒额外 0.5%（至多 10%），持续 3 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "靠近点！", v: "你与连携队友韧性回复 +20%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "不知疼痛 + 最硬！ + 痛楚爆发", v: "每层 +3% 回韧与减伤，受伤才掉层、2 秒回 1 层；痛楚爆发在低层时击退回血，形成抗压循环。" },
      { k: "忠诚守护者 + 不疼！ + 宝贵分心", v: "嘲讽把火力集中到自己，不疼！按受影响敌人回韧，宝贵分心让被嘲讽目标承受伤害 +20%，队友集火更快。" },
      { k: "靠近点！光环", v: "给连携队友 +20% 韧性回复，比碎骨者光环的纯输出更适合 Havoc 的持续消耗；队伍已有另一个欧格林时可换碎骨者。" },
      { k: "最强！ + 破片炸弹", v: "推击恢复不知疼痛层数、破片炸弹清近身潮，两个都是低操作成本的保命 / 清场补充。" },
      { k: "板盾与战锤", v: "举盾格挡与盾击是叠层与嘲讽的载体；不点重击者系，因为输出位交给队友。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/9f2e2f4e-c811-4701-a7fe-5e396fb08371/a-pimp-named-tauntback-slap-build-for-havoc-40-auric",
        author: "Havoc 40 slap build",
        updated: "2026-12-22"
      },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Ogryn_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ ogryn · 欧格林 · 轰鸣者 · 金级漩涡 抵近弹幕 ============ */
  {
    id: "ogryn-burst-barrage-auric",
    type: "build",
    class: "ogryn",
    name: "欧格林 · 轰鸣者 · 金级漩涡 抵近弹幕",
    en: "Ogryn · Rumbler · Auric Burst Limiter",
    badge: "欧",
    role: "清潮",
    env: ["auric"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "power-maul", ranged: "rumbler" },
    kit: { melee: { mark: 'achlys-mk-i-power-maul', bless: ['粉碎者', '雷霆打击'], perk: ['对精英伤害', '冲击'] }, ranged: { mark: 'lorenz-mk-vi-rumbler', bless: ['全孔射击', '连续发射'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: "ogryn_leadbelcher_no_ammo_chance", ability: "ogryn_special_ammo", blitz: "ogryn_box_explodes", aura: "ogryn_damage_vs_suppressed_coherency" },
    picked: ["ogryn_box_explodes", "ogryn_ogryn_killer", "ogryn_multi_heavy_toughness", "ogryn_more_hits_more_damage", "ogryn_big_box_of_hurt_more_bombs", "ogryn_special_ammo", "ogryn_ranged_damage_immunity", "ogryn_bracing_reduces_damage_taken", "base_toughness_damage_reduction_node_buff_medium_1", "ogryn_special_ammo_fire_shots", "ogryn_ranged_stance_toughness_regen", "ogryn_damage_vs_suppressed_coherency", "ogryn_increased_ammo_reserve", "ogryn_leadbelcher_no_ammo_chance", "ogryn_free_reload_after_ability", "ogryn_reloading_grants_damage", "ogryn_leadbelcher_crits", "ogryn_blo_wield_speed", "ogryn_leadbelcher_cooldown_reduction", "ogryn_targets_recieve_damage_taken_increase_debuff", "ogryn_toughness_while_bracing", "ogryn_revenge_damage", "ogryn_single_heavy_toughness", "ogryn_reload_speed_on_empty", "ogryn_increased_coherency_toughness", "ogryn_melee_attacks_give_mtdr", "ogryn_damage_reduction_on_high_stamina", "ogryn_corruption_resistance", "ogryn_damage_reduction_after_elite_kill", "ogryn_melee_stagger"],
    points: {
      total: 30,
      spent: [
        { k: "弹幕中线", n: 10 },
        { k: "轰炸左线", n: 10 },
        { k: "幸运子弹右线", n: 10 }
      ]
    },
    brief: "抵近弹幕把轰鸣者变持续火力，爆发限制解除靠幸运子弹返资源；炸弹开路与燃烧弹补爆发清潮。",
    sections: [
      { h: "核心思路", p: "用抵近弹幕的射速与换弹窗口打一轮榴弹压制，靠爆发限制解除的幸运子弹概率省弹药并续层，再把燃烧与爆炸范围拉满清潮。", s: 0 },
      { h: "天赋路径", p: "中线取抵近弹幕与炸弹开路！，点点燃它们与更大的痛苦之盒强化爆炸；底层走爆发限制解除并补好枪法、战斗热度，光环用懦夫剔除对压制目标增伤。", s: 0 },
      { h: "武器联动", p: "轰鸣者榴弹炮吃射速、换弹与爆炸加成，炸弹开路补单体爆发；动力锤（Achlys Mk I）负责被贴脸时用重击与冲击推开，触发爆炸后切回榴弹。", s: 0 },
      { h: "可换与不点", p: "队伍缺前排可把懦夫剔除换靠近点！保生存，但会少一截压制增伤；不点重击者与不知疼痛，因为这套是后排炮台而非抗线。", s: 0 },
      { h: "输出循环", p: "先炸弹开路炸散正面，开抵近弹幕接轰鸣者连射；潮近身切动力锤重击推开再切回，弹幕结束后用换弹窗口重新挂弹。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "抵近弹幕", v: "切并装填远程，12 秒内射速 +25%、换弹 +65%、架枪移速惩罚 -50%、近距伤害 +15%；期间耗弹返还 50%；冷却 60 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "爆发限制解除", v: "远程攻击 15% 几率触发幸运子弹且不耗弹药；远程击杀 +2% 远程伤害，最多 10 层，持续 10 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "点燃它们", v: "抵近弹幕期间远程攻击施加 4 层燃烧，最多 16 层", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "懦夫剔除", v: "你与连携队友对被压制敌人伤害 +20%，压制效果 +25%", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "炸弹开路！", v: "朝单体掷一箱手雷造成高伤害，命中后在目标周围释放 6 枚手雷", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "抵近弹幕 + 点燃它们", v: "弹幕的 12 秒窗口吃射速、换弹、近距增伤；点燃让每发叠 4 层燃烧（上限 16），把轰鸣者变成清潮炮台。" },
      { k: "爆发限制解除 + 好枪法 + 战斗热度", v: "幸运子弹触发时不耗弹，好枪法让触发那枪必暴，战斗热度每层 +1.5% 射速；远程击杀滚层，弹幕期输出最密。" },
      { k: "炸弹开路！ + 更大的痛苦之盒", v: "补单体爆发与 6+3 枚手雷的爆炸清场；不选破片 / 大石头是因为这套要可控爆发与堆爆炸。" },
      { k: "懦夫剔除光环", v: "对被压制目标 +20% 伤害并 +25% 压制，与榴弹爆炸的压制天然联动；换靠近点！只加容错不加输出。" },
      { k: "动力锤", v: "只用来近身重击击退与脱身，不投入重击者层数，点数全部让给弹幕与爆炸线。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/9f2e2f4e-c811-4701-a7fe-5e396fb08371/a-pimp-named-tauntback-slap-build-for-havoc-40-auric",
        author: "Havoc 40 slap build",
        updated: "2026-12-22"
      },
      { site: "Fextralife", url: "https://darktide.wiki.fextralife.com/Ogryn_Builds", author: "Fextralife Wiki", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 近战改动力锤（测试第二武器）；同步武器联动 / 输出循环 / why；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ arbites · 仲裁官 · 电击锤防暴盾 · Havoc 40 处决标记 ============ */
  {
    id: "arbites-execution-havoc",
    type: "build",
    class: "arbites",
    name: "仲裁官 · 电击锤防暴盾 · Havoc 40 处决标记",
    en: "Arbites · Shock Maul & Shield · Havoc Execution Order",
    badge: "仲",
    role: "控场",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "shock-maul-shield", ranged: "subductor-shotpistol" },
    kit: { melee: { mark: 'branx-mk-xi-shock-maul-and-suppression-shield', bless: ['踉跄目标承伤增加', '机会主义者'], perk: ['对精英伤害', '对狂人伤害'] }, ranged: { mark: 'judgement-mk-iv-subductor-shotpistol-and-riot-shield', bless: ['全孔射击', '散弹'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: "adamant_execution_order", ability: "adamant_stance", blitz: "adamant_grenade_improved", aura: "adamant_damage_vs_staggered_aura" },
    picked: ["adamant_grenade_improved", "base_melee_damage_node_buff_medium_1", "adamant_shield_plates", "adamant_close_kills_restore_toughness", "adamant_damage_after_reloading", "adamant_damage_vs_staggered_aura", "adamant_staggered_enemies_deal_less_damage", "adamant_ammo_belt", "adamant_armor", "adamant_stance_ranged_kills_transfer_ammo", "adamant_stance", "base_cleave_node_buff_medium_1", "adamant_plasteel_plates", "adamant_stance_elite_kills_stack_damage", "adamant_stance_dog_bloodlust", "adamant_execution_order", "adamant_crit_chance_on_kill", "adamant_dodge_grants_damage", "adamant_execution_order_crit", "adamant_execution_order_cdr", "adamant_execution_order_permastack", "adamant_elite_special_kills_offensive_boost", "adamant_multiple_hits_attack_speed", "adamant_dog_pounces_bleed_nearby", "adamant_elite_special_kills_replenish_toughness", "adamant_staggers_replenish_toughness", "adamant_perfect_block_damage_boost", "adamant_toughness_regen_near_companion", "adamant_stamina_spent_replenish_toughness", "base_ranged_damage_node_buff_medium_1"],
    points: {
      total: 30,
      spent: [
        { k: "姿态中线", n: 11 },
        { k: "处决右线", n: 11 },
        { k: "控场补点", n: 8 }
      ]
    },
    brief: "处决令标记精英让全队集火、惩戒者姿态保命反打；配合受福武装、处决令状把处刑窗口转成韧性收益。",
    sections: [
      { h: "核心思路", p: "用惩戒者姿态进入 10 秒减伤输出窗，靠受福武装与处决令状边打边回韧；基石处决令周期性标记精英，队友集火后回韧并强化机械獒。", s: 0 },
      { h: "天赋路径", p: "中线取惩戒者姿态、处决令状、受福武装与渴血，强化姿态内输出与机械獒；右线点处决令并补高效杀手、恶咒者、记录规程；光环用瓦解异议让全队打踉跄增伤。", s: 0 },
      { h: "武器联动", p: "电击锤与防暴盾负责控场与格挡，霰弹手枪近距补刀与触发压制；机械獒在处决令标记后增伤，配合仲裁手雷清群。", s: 0 },
      { h: "可换与不点", p: "队伍缺前排可把瓦解异议换小队一员补连携减伤；不点突破防线与孤狼，因为这套围绕惩戒者姿态与机械獒，不单走。", s: 0 },
      { h: "输出循环", p: "先仲裁手雷破阵，开惩戒者姿态顶住正面，电击锤打眩晕；处决令标记出现后优先集火，靠受福武装回弹与恶咒者刷冷却。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "惩戒者姿态", v: "10 秒姿态：移速 +15%、承伤 -70%、强度 +20%、动作移速惩罚 -100%，无法冲刺；激活回满韧性，冷却 50 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "处决令", v: "定期标记精英、专家与首领；击杀被标记敌人回复 15% 韧性，机械獒攻击后 8 秒内机械獒伤害 +150%，击杀者 +10% 伤害与攻速 8 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "受福武装", v: "惩戒者姿态期间远程击杀从备弹补充至多 10% 弹匣（向上取整），每次攻击最多一次", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "处决令状", v: "惩戒者姿态期间每次击杀精英或专家 +7.5% 伤害 12 秒，最多 6 层", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "瓦解异议", v: "你与连携队友对踉跄敌人伤害 +10%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "惩戒者姿态 + 受福武装 / 处决令状", v: "姿态给 70% 减伤与 20% 强度；受福武装把远程击杀转成回弹，处决令状按击杀叠伤害，让 10 秒窗口越打越值。" },
      { k: "处决令 + 高效杀手 / 恶咒者", v: "周期标记让队友有明确集火目标，击杀回 15% 韧性；高效杀手与恶咒者分别给暴击与冷却回复，补标记击杀后的窗口。" },
      { k: "仲裁手雷 + 瓦解异议", v: "手雷破甲并制造踉跄，瓦解异议让全队打踉跄目标 +10%；不用遥控引爆是因为 4 枚手雷的覆盖更稳。" },
      { k: "渴血 + 机械獒", v: "渴血在姿态期直接抬机械獒伤害，配合处决令的 150% 机械獒增伤，把伙伴当持续输出来源。" },
      { k: "不选孤狼", v: "孤狼要放弃机械獒换个人面板，这套从姿态到基石都在强化机械獒与标记循环，两者冲突。" }
    ],
    refs: [
      { site: "GamesLantern", url: "https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087", author: "Havoc 40 Tier List（背景阅读）", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ arbites · 仲裁官 · 伏特地雷 · 金级漩涡 孤狼突进 ============ */
  {
    id: "arbites-lonewolf-mine-auric",
    type: "build",
    class: "arbites",
    name: "仲裁官 · 伏特地雷 · 金级漩涡 孤狼突进",
    en: "Arbites · Voltaic Shock Mine · Auric Lone Wolf",
    badge: "仲",
    role: "单体",
    env: ["auric"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "shock-maul-shield", ranged: "exaction-shotgun" },
    kit: { melee: { mark: 'branx-mk-vi-shock-maul-and-suppression-shield', bless: ['锤击', '高压电'], perk: ['对精英伤害', '对狂人伤害'] }, ranged: { mark: 'exaction-mk-iii-exterminator-shotgun', bless: ['全孔射击', '处决'], perk: ['远程伤害', '对狂人伤害'] } },
    setup: { keystone: "adamant_disable_companion", ability: "adamant_charge", blitz: "adamant_shock_mine", aura: "adamant_reload_speed_aura" },
    picked: ["adamant_shock_mine", "base_toughness_damage_reduction_node_buff_medium_1", "adamant_shield_plates", "adamant_close_kills_restore_toughness", "adamant_damage_after_reloading", "adamant_reload_speed_aura", "adamant_damage_reduction_after_elite_kill", "adamant_ammo_belt", "adamant_armor", "adamant_disable_companion", "adamant_plasteel_plates", "adamant_charge", "base_impact_node_buff_medium_1", "adamant_charge_toughness", "adamant_charge_cooldown_reduction", "adamant_dog_damage_after_ability", "adamant_charge_longer_distance", "adamant_dodge_grants_damage", "adamant_stacking_damage", "adamant_dodge_improvement", "adamant_elite_special_kills_offensive_boost", "adamant_multiple_hits_attack_speed", "adamant_dog_pounces_bleed_nearby", "adamant_elite_special_kills_replenish_toughness", "adamant_staggers_replenish_toughness", "adamant_perfect_block_damage_boost", "adamant_toughness_regen_near_companion", "adamant_stamina_spent_replenish_toughness", "base_ranged_damage_node_buff_medium_1", "base_melee_damage_node_buff_medium_1"],
    points: {
      total: 30,
      spent: [
        { k: "冲锋中线", n: 12 },
        { k: "孤狼右线", n: 10 },
        { k: "生存补点", n: 8 }
      ]
    },
    brief: "孤狼放弃机械獒换个人面板与闪击充能，突破防线突进打踉跄，伏特地雷封路控场，吃满单体爆发。",
    sections: [
      { h: "核心思路", p: "孤狼提供稳定的个人增伤与减伤，突破防线负责先手突进与制造踉跄，因罪受赏、精准残暴在命中后立刻回韧并刷冷却，形成不停顿的突进节奏。", s: 0 },
      { h: "天赋路径", p: "中线取突破防线，点冲锋、精准残暴、因罪受赏与击杀令；基石孤狼并在外围补仲裁启示、街头智慧；光环用无情效率换弹速度，伏特地雷补控场。", s: 0 },
      { h: "武器联动", p: "电击锤与防暴盾贴身突进打眩晕，处决者霰弹枪在冲锋后贴脸收尾（祝福选全孔射击 / 处决，专长带远程伤害 / 对狂人伤害）；伏特地雷落地后封住侧面走廊，让突破防线只面对正面。", s: 0 },
      { h: "可换与不点", p: "需要团队减伤可把无情效率换小队一员，但会失去换弹节奏；不再追加机械獒系投入：孤狼已放弃机械獒，击杀令、剃刀颌强化与人与机械獒是沿途顺带点到的 3 点，其余点数全部投给突进与生存。", s: 0 },
      { h: "输出循环", p: "先在侧面丢伏特地雷封路，突破防线突进打踉跄；接电击锤盾击吃因罪受赏回韧，残血用处决者霰弹枪收，等技能冷却再冲。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "孤狼", v: "不再携带机械獒；获得 +15% 韧性减伤、+10% 攻速、+20% 伤害，闪击 +1 充能；伏特地雷每 90 秒回充，仲裁手雷 45 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "突破防线", v: "向前猛击，对前方敌人造成高踉跄，获得 +25% 伤害与 +50% 冲击 6 秒；猛击期间视为格挡，冷却 20 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "因罪受赏", v: "每命中一个精英、专家或巨兽回复 20% 韧性与 15% 耐力，上限分别 100% / 75%", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "伏特地雷", v: "掷出落地即启动的伏特地雷，15 秒内使 3 米内所有敌人触电", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "精准残暴", v: "每命中一个敌人恢复 0.5 秒技能冷却，精英 / 专家 / 巨兽为 1 秒，最多 5 秒", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "孤狼", v: "放弃机械獒换 +15% 韧性减伤、+10% 攻速、+20% 伤害与闪击 +1 充能；对单突进更直接，且伏特地雷充能更快回。" },
      { k: "突破防线 + 冲锋 / 精准残暴 / 因罪受赏", v: "突进带 6 秒格挡与高踉跄，精准残暴按命中减冷却，因罪受赏按精英命中回韧回耐力；三件功能点都在放大一次冲锋的收益。" },
      { k: "伏特地雷", v: "孤狼给额外充能与定时回充，地雷封走廊并触电；相比仲裁手雷更偏阵地控制，适合边打边退的突进流。" },
      { k: "无情效率光环", v: "+12.5% 换弹速度补处决者霰弹枪换弹空窗；不选瓦解异议是因为这套单人突进多、队友跟伤不稳定。" },
      { k: "仲裁启示 + 街头智慧", v: "闪避后增伤与额外有效闪避、闪避时长，配合突进后拉扯保命，不把点数压在机械獒。" }
    ],
    refs: [
      { site: "GamesLantern", url: "https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087", author: "Havoc 40 Tier List（背景阅读）", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 远程改处决者霰弹枪（测试第二武器）；同步武器联动 / 输出循环 / why；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ hive-scum · 巢都渣滓 · 双持 · 金级漩涡 暴怒狂战 ============ */
  {
    id: "hive-scum-adrenaline-rampage-auric",
    type: "build",
    class: "hive-scum",
    name: "巢都渣滓 · 双持 · 金级漩涡 暴怒狂战",
    en: "Hive Scum · Dual Wield · Auric Adrenaline Rampage",
    badge: "滓",
    role: "单体",
    env: ["auric"],
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "shredder-autopistol" },
    kit: { melee: { mark: 'catachan-mk-vi-combat-blade', bless: ['还击', '未卜先知'], perk: ['弱点伤害', '暴击率'] }, ranged: { mark: 'ius-mk-iv-shredder-autopistol', bless: ['接连不断', '扫射'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: "broker_keystone_adrenaline_junkie", ability: "broker_ability_punk_rage", blitz: "broker_blitz_flash_grenade_improved", aura: "broker_coherency_melee_damage" },
    picked: ["broker_blitz_flash_grenade_improved", "broker_passive_reload_speed_on_close_kill", "broker_passive_close_ranged_damage", "broker_coherency_melee_damage", "broker_passive_stimm_cd_on_kill", "broker_passive_replenish_toughness_on_ranged_toughness_damage", "broker_ability_punk_rage_sub_1", "broker_ability_punk_rage", "broker_passive_stimm_cleanse_on_kill", "broker_ability_punk_rage_sub_2", "broker_ability_punk_rage_sub_4", "broker_ability_punk_rage_sub_3", "broker_keystone_adrenaline_junkie_sub_1", "broker_keystone_adrenaline_junkie", "broker_passive_melee_damage_carry_over", "broker_passive_damage_vs_elites_monsters", "base_melee_damage_node_buff_medium_1", "broker_keystone_adrenaline_junkie_sub_2", "broker_keystone_adrenaline_junkie_sub_3", "broker_keystone_adrenaline_junkie_sub_4", "broker_keystone_adrenaline_junkie_sub_5", "broker_passive_close_range_damage_on_dodge", "broker_passive_restore_toughness_on_close_ranged_kill", "broker_passive_restore_toughness_on_weakspot_kill", "broker_passive_reduced_toughness_damage_during_reload", "broker_passive_stun_immunity_on_toughness_broken", "broker_passive_reduce_swap_time", "broker_passive_first_target_damage", "base_toughness_node_buff_medium_1", "broker_passive_ninja_grants_crit_chance"],
    points: {
      total: 30,
      spent: [
        { k: "暴怒中线", n: 11 },
        { k: "肾上腺素右线", n: 11 },
        { k: "生存补点", n: 8 }
      ]
    },
    brief: "暴怒连杀 + 肾上腺素狂热叠攻速：黑屏打断起手，恶棍抬连携近战，专杀精英与专家。",
    sections: [
      { h: "核心思路", p: "近战命中叠肾上腺素，暴击多叠，30 层进狂热；暴怒！提供 10 秒减伤与近战强度，引导侵略、粉碎打击、沸腾之血与铸造者怒吼一起把暴怒窗口拉长。", s: 0 },
      { h: "天赋路径", p: "中线取暴怒与引导侵略、粉碎打击、沸腾之血、铸造者怒吼；底层走肾上腺素狂热，点刺客、重击、怒火中烧、失控侵略与肾上腺素解放；黑屏负责起手控，光环选恶棍。", s: 0 },
      { h: "武器联动", p: "战斗匕首快攻速滚肾上腺素层数，破片自动手枪在暴怒间隙补远程与触发暴击；黑屏丢进怪堆后立刻切匕首开暴怒。", s: 0 },
      { h: "可换与不点", p: "队伍缺远程可把黑屏换轰击者，但会失去瞬发打断；不点秃鹫印记与化学依赖，因为这套要近战叠层而不是远程标记或兴奋剂循环。", s: 0 },
      { h: "输出循环", p: "黑屏打断后开暴怒冲进精英堆，匕首连击叠肾上腺素；暴怒结束前用铸造者怒吼续压制，靠沸腾之血与失控侵略维持层数。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "暴怒！", v: "回满韧性，10 秒内 +35% 近战强度、+20% 近战攻速、+25% 伤害减免并免疫眩晕与压制；近战命中延长 0.3 秒，冷却 30 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "肾上腺素狂热", v: "近战命中叠 1 层（暴击 +1），2 秒未叠则掉 1 层；30 层清空并进入狂热：+10% 攻速、+25% 近战伤害 10 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "引导侵略", v: "暴怒激活期间重击 +25% 撕裂", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "铸造者怒吼", v: "暴怒激活时怒吼使敌人踉跄、攻击间隔 +50% 持续 5 秒；暴怒结束时再吼一次", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "肾上腺素解放", v: "肾上腺素狂热激活期间每秒回复 5% 韧性", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "暴怒！ + 引导侵略 / 粉碎打击", v: "暴怒给减伤、近战强度与攻速，是唯一站桩窗口；引导侵略补重击撕裂、粉碎打击按秒叠近战强度，让窗口后期更疼。" },
      { k: "铸造者怒吼 + 沸腾之血", v: "怒吼按 5 秒节奏打断并拉开敌人攻击间隔，沸腾之血让对精英 / 巨兽命中延长暴怒 1 秒，窗口能续得更久。" },
      { k: "肾上腺素狂热 + 刺客 / 重击 / 解放", v: "近战叠层到 30 进狂热，刺客用弱点多叠、重击用击杀多叠，解放每秒回 5% 韧性；不选化学依赖是因为不吃兴奋剂循环。" },
      { k: "黑屏 + 恶棍光环", v: "黑屏是最快打断并制造踉跄的闪击，恶棍给连携近战 +10%；这套全近战收益，不需要远程光环。" },
      { k: "战斗匕首 + 破片自动手枪", v: "匕首负责叠层与暴击，自动手枪只补远程残血；不投入远程特化，节省点数给暴怒与狂热。" }
    ],
    refs: [
      { site: "GamesLantern", url: "https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087", author: "Havoc 40 Tier List（背景阅读）", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；修正分线名多余空格" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ hive-scum · 巢都渣滓 · 化学手雷 · 死灵试炼 毒伤游击 ============ */
  {
    id: "hive-scum-vulture-toxin-mortis",
    type: "build",
    class: "hive-scum",
    name: "巢都渣滓 · 化学手雷 · 死灵试炼 毒伤游击",
    en: "Hive Scum · Chem Grenade · Mortis Toxic Skirmisher",
    badge: "滓",
    role: "清潮",
    env: ["mortis", "expedition"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "needle-pistol" },
    kit: { melee: { mark: 'catachan-mk-iii-combat-blade', bless: ['还击', '未卜先知'], perk: ['暴击率', '对狂人伤害'] }, ranged: { mark: 'branx-mkvi-needle-pistol', bless: ['集中火力', '暴击击杀回韧'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: "broker_keystone_vultures_mark_on_kill", ability: "broker_ability_focus_improved", blitz: "broker_blitz_tox_grenade", aura: "broker_aura_gunslinger_improved" },
    picked: ["broker_blitz_tox_grenade", "broker_passive_ninja_grants_crit_chance", "broker_passive_first_target_damage", "broker_aura_gunslinger_improved", "broker_passive_stimm_cd_on_kill", "broker_passive_replenish_toughness_on_ranged_toughness_damage", "broker_ability_focus_sub_2", "broker_ability_focus_improved", "broker_passive_stimm_increased_duration", "broker_ability_focus_sub_3", "broker_passive_damage_after_toxined_enemies", "base_toxin_power_boost_1", "base_melee_damage_node_buff_medium_1", "broker_keystone_vultures_mark_on_kill", "broker_passive_crit_grants_damage", "broker_passive_damage_on_reload", "base_crit_chance_node_buff_low_1", "broker_passive_toxin_infected_enemies_take_increased_damage", "broker_passive_increased_blitz_ammo", "broker_passive_reduced_damage_by_toxined", "broker_keystone_vultures_mark_aoe_stagger", "broker_keystone_vultures_mark_increased_duration", "broker_keystone_vultures_mark_dodge_on_ranged_crit", "broker_passive_close_range_damage_on_dodge", "broker_passive_restore_toughness_on_close_ranged_kill", "broker_passive_restore_toughness_on_weakspot_kill", "broker_passive_close_ranged_damage", "broker_passive_reduced_toughness_damage_during_reload", "broker_passive_stun_immunity_on_toughness_broken", "broker_passive_reduce_swap_time"],
    points: {
      total: 30,
      spent: [
        { k: "毒伤中线", n: 10 },
        { k: "亡命徒右线", n: 11 },
        { k: "印记补点", n: 9 }
      ]
    },
    brief: "化学手雷铺毒、秃鹫印记滚远程增伤；强化亡命徒提供机动，毒伤与远程击杀在试炼里持续消耗。",
    sections: [
      { h: "核心思路", p: "以化学毒素与远程标记滚雪球：化学手雷铺持续毒伤，选好目标与专注解决让强化亡命徒期间的远程击杀回冷却并叠伤，秃鹫印记负责收精英。", s: 0 },
      { h: "天赋路径", p: "中线取强化亡命徒、化学手雷与神枪手（强化），点选好目标与专注解决；基石走秃鹫印记并补耐心猎手、秃鹫推击与秃鹫闪避；毒伤线点剧毒菌株、毒素狂热、定向毒素。", s: 0 },
      { h: "武器联动", p: "毒针手枪点杀远处精英并触发秃鹫印记，战斗匕首在换弹或近身时补伤害（近战祝福选还击 / 未卜先知，专长带暴击率 / 对狂人伤害）；化学手雷封路，让敌人站在毒里叠层再被远程点掉。", s: 0 },
      { h: "可换与不点", p: "偏单体可把化学手雷换轰击者，但会失去持续毒区；不点暴怒与肾上腺素线，因为这套要中距离拉扯而非贴脸连杀。", s: 0 },
      { h: "输出循环", p: "先往走廊丢化学手雷，开强化亡命徒拉远，毒针手枪点毒里的精英；叠满秃鹫印记后用匕首收近身残血，等下一轮手雷。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "化学手雷", v: "毒液扩散 15 秒；其中敌人随时间叠至多 6 层化学毒素，死亡时爆炸；最多携带 2 枚", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "强化亡命徒", v: "10 秒内视为闪避远程攻击、冲刺不耗耐力且冲刺速度 +20%，装填不扣备弹；击杀高亮敌人延长 1 秒，冷却 45 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "选好目标", v: "强化亡命徒激活期间远程攻击 +15% 撕裂；击杀被高亮敌人额外 +3% 远程伤害，可叠 5 次", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "秃鹫印记", v: "远程击杀专家或精英获得 1 层 8 秒（叠 3 层），每层 +5% 远程伤害、暴击率与移速；满层时远程击杀专家 / 精英为连携全员回 15% 韧性", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "定向毒素", v: "被你感染化学毒素的敌人伤害 -15%；巨兽为 -30%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "化学手雷 + 剧毒菌株 / 定向毒素", v: "手雷铺 15 秒毒区，菌株让感染者受到的所有伤害 +10%，定向毒素让感染者伤害 -15%（巨兽 -30%），攻防一体。" },
      { k: "秃鹫印记 + 耐心猎手 / 秃鹫推击 / 闪避", v: "远程击杀精英叠 3 层印记得伤害、暴击与移速，耐心把持续时间拉到 12 秒，推击与闪避给拉扯空间。" },
      { k: "强化亡命徒 + 选好目标 / 专注解决", v: "10 秒机动窗口里带撕裂与高亮，选好目标把击杀转成远程增伤，专注解决按击杀回冷却，缩短下一轮技能。" },
      { k: "神枪手（强化）光环 + 毒素狂热", v: "拾取弹药全队回弹，毒素狂热附近每名感染者给 +5% 基础伤害（最高 15%），把毒区变团队增伤。" },
      { k: "毒针手枪 + 匕首", v: "毒针手枪负责远程点杀与叠毒，专长带对精英远程伤害 / 对狂人伤害；匕首只作近身补刀；不投暴怒线，避免和远程循环抢点数。" }
    ],
    refs: [
      { site: "GamesLantern", url: "https://darktide.gameslantern.com/tier-lists/classes/a2e12fa6-9b1e-4b5c-8a56-2c2218546087", author: "Havoc 40 Tier List（背景阅读）", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 远程改毒针手枪（测试第二武器）；同步武器联动 / 输出循环 / why；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ skitarii · 护教军 · 电击锤 · Havoc 40 能量过载 ============ */
  {
    id: "skitarii-overload-havoc",
    type: "build",
    class: "skitarii",
    name: "护教军 · 电击锤 · Havoc 40 能量过载",
    en: "Skitarii · Shock Maul · Havoc 40 Power Overload",
    badge: "机",
    role: "清潮",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "shock-maul", ranged: "arc-rifle" },
    kit: { melee: { mark: 'munitorum-mk-iii-shock-maul', bless: ['机会主义者', '高压电'], perk: ['对狂人伤害', '对精英伤害'] }, ranged: { mark: 'branx-mk-iv-arc-rifle', bless: ['增强电弧跳跃角度', '振奋弹幕'], perk: ['对精英远程伤害', '对专家远程伤害'] } },
    setup: { keystone: "cryptic_overload_keystone", ability: "cryptic_discharge", blitz: "cryptic_grenade_ability_arc_grenade", aura: "cryptic_aura_weapon_improved" },
    picked: ["cryptic_discharge_attack_speed_increase", "cryptic_discharge", "cryptic_damage_vs_electrocuted_scaling_on_charge", "cryptic_afflicted_increased_damage", "cryptic_melee_crits_electrocute_first", "cryptic_toughness_per_charge", "cryptic_discharge_generates_arcs", "cryptic_arc_grenades_brittleness", "cryptic_grenade_ability_arc_grenade", "cryptic_overload_keystone_bigger_explosion", "cryptic_overload_keystone", "cryptic_hybrid_damage", "cryptic_next_hit_all_damage_on_dodge", "cryptic_damage_on_ability", "cryptic_elite_kills_toughness", "cryptic_overload_keystone_toughness_stamina", "cryptic_overload_keystone_permastack", "cryptic_overload_keystone_abilities", "cryptic_aura_weapon_improved", "cryptic_melee_attacks_give_melee_attack_speed", "cryptic_cleave_and_impact", "cryptic_weakspot_kills_restore_toughness", "cryptic_discharge_toughness", "cryptic_electrocution_defense", "cryptic_toughness_on_damage_taken", "cryptic_arc_grenades_weapon_malfunction", "cryptic_electrocution_applies_brittleness", "cryptic_electrocution_toughness", "cryptic_corruption_resistance_doom", "cryptic_pushing_grants_cleave"],
    points: {
      total: 30,
      spent: [
        { k: "伏特中线", n: 10 },
        { k: "过载右线", n: 12 },
        { k: "电弧左线", n: 8 }
      ]
    },
    brief: "能量过载满 30 层给全队 15% 增伤与减伤；伏特发射器、电弧手雷快速叠层，电击锤近战清潮，Havoc 团队增益核心。",
    sections: [
      { h: "核心思路", p: "围绕能量过载叠层：伏特发射器与电弧手雷的击杀都叠层，满 30 层触发 8 秒全队 +15% 伤害与 +15% 韧性减伤；用动力驱动、临界能量过载与振奋过载把过载窗口放大。", s: 0 },
      { h: "天赋路径", p: "中线取伏特发射器与伏特电弧、临界能量过载、振奋过载；基石点能量过载，补动力驱动、静电电容汲取与能量过载专属强化；光环走裂敌信条加劈砍与撕裂。", s: 0 },
      { h: "武器联动", p: "电击锤近战清潮并触发眩晕，弧光步枪点远程专家；伏特发射器留到怪物密集或 BOSS 前开，电弧手雷先手炸群叠层。", s: 0 },
      { h: "可换与不点", p: "队伍缺控可把电弧手雷换工匠伺服颅骨，但会少一层过载来源；不点红线电容与剥离协议，因为这套核心是能量过载而非电容或近战成长。", s: 0 },
      { h: "输出循环", p: "弧光步枪点掉远程，怪群贴近切电击锤；伏特发射器 + 电弧手雷叠到 30 层触发过载，团队跟上打 8 秒爆发，随后用近战维持续航。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "能量过载", v: "你与连携队友击杀叠 1 层（精英与专家 2 层），上限 30；满层清零并为全队提供 +15% 伤害与 +15% 韧性减伤 8 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "伏特发射器", v: "12 米内触电 2 秒；≥2 层令 30 米内远程敌人武器故障 12 秒；≥3 层时 15 秒内攻击使命中敌人触电 2 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "电弧手雷", v: "电爆电弧 4 次，优先带甲与专家；击杀精英或专家生成 4 点电容", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "动力驱动", v: "使用战斗技能时，每消耗 1 层充能获得 5 层能量过载", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "振奋过载", v: "过载时你与连携队友恢复 20% 韧性与 20% 耐力", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "能量过载 + 动力驱动 / 振奋过载", v: "满 30 层触发 8 秒全队 +15% 伤害与 +15% 韧性减伤；动力驱动开技能送 5 层 / 充能，振奋过载在触发时回 20% 韧性与耐力。" },
      { k: "伏特发射器 + 伏特电弧 / 临界能量过载", v: "12 米眩晕是稳定触发源，伏特电弧每充能放一道电弧清群，临界能量过载让过载同时施加触电并 +15% 承伤，扩大团队爆发。" },
      { k: "电弧手雷 + 超载电弧手雷", v: "电弧弹射 4 次优先带甲与专家，超载再 +2 道并给 8 层脆弱；作为先手清场与叠层最稳。" },
      { k: "裂敌信条光环", v: "给全队 +15% 劈砍与 +7.5% 撕裂，清潮收益高于弹药补给的备弹 +15%。" },
      { k: "静电电容汲取", v: "过载 8 / 16 / 24 次分别给伤害、韧性减伤与电容生成永久增益，越打越强；不投红线电容线避免分散点数。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a29f242a-6421-495a-bf7b-4fea63afe1a3/the-noospheric-vanguard-beginner-friendly-to-auric-high-havoc",
        author: "The Noospheric Vanguard",
        updated: "2026-12-22"
      },
      { site: "Fatshark", url: "https://playdarktide.com/news/skitarii-class-out-now", author: "Fatshark", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方公告（Skitarii 职业页）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ skitarii · 护教军 · 弦爪打击 · 金级漩涡 红线近战 ============ */
  {
    id: "skitarii-redline-chordclaw-auric",
    type: "build",
    class: "skitarii",
    name: "护教军 · 弦爪打击 · 金级漩涡 红线近战",
    en: "Skitarii · Chordclaw Strike · Auric Redline Capacitors",
    badge: "机",
    role: "单体",
    env: ["auric", "expedition"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "shock-maul", ranged: "galvanic-rifle" },
    kit: { melee: { mark: 'agni-mk-ia-shock-maul', bless: ['锤击', '机会主义者'], perk: ['暴击伤害', '对精英伤害'] }, ranged: { mark: 'branx-mk-cv-galvanic-rifle', bless: ['致命精准', '弱点叠加暴击率'], perk: ['对精英远程伤害', '对狂人伤害'] } },
    setup: { keystone: "cryptic_redline", ability: "cryptic_chordclaw", blitz: "cryptic_grenade_ability_force_field", aura: "cryptic_ammo_aura" },
    picked: ["cryptic_redline_strength", "cryptic_redline", "cryptic_ally_coherency_defenses", "cryptic_revive_speed_and_dr", "cryptic_specials_marking", "cryptic_crits_grant_tdr", "cryptic_redline_extra_max_stacks", "cryptic_redline_rending", "cryptic_redline_toughness", "cryptic_ammo_aura", "cryptic_elite_kills_damage", "cryptic_ammo_reserve", "cryptic_elite_kills_toughness", "cryptic_chordclaw", "cryptic_coherency_toughness_on_ability", "cryptic_stamina_increases_damage", "cryptic_tdr_based_on_charge", "cryptic_chordclaw_horizontal_swipe", "cryptic_chordclaw_consecutive_bonus", "cryptic_grenade_ability_force_field", "cryptic_stacking_melee_damage", "cryptic_stacking_tdr", "cryptic_weakspot_kills_restore_toughness", "cryptic_force_field_duration_increase", "cryptic_force_field_capacitance_restore", "cryptic_multi_hits_grant_power", "cryptic_pushing_grants_cleave", "cryptic_electrocution_applies_brittleness", "cryptic_electrocution_defense", "cryptic_damage_vs_electrocuted_scaling_on_charge"],
    points: {
      total: 30,
      spent: [
        { k: "电容左线", n: 11 },
        { k: "弦爪中线", n: 11 },
        { k: "折射右线", n: 8 }
      ]
    },
    brief: "红线电容叠层给电容与减伤，弦爪打击打必暴撕裂重击；集成折射发射器当护盾，供高压环境切进切出。",
    sections: [
      { h: "核心思路", p: "用红线电容的 4 层减伤与电容生成打底，弦爪打击提供必暴重击，集成折射发射器吸收远程火力；高级能量管理、资源优化圣歌与浪涌延展把电容与层数转成连续输出。", s: 0 },
      { h: "天赋路径", p: "中线取伏特恢复（使用技能时为你与连携队友回韧）等技能向功能点，基石点红线电容并补电容上限超控、资源优化圣歌、浪涌延展、高级能量管理；攻击线取弦爪打击、轴向斩击与切斩；光环走弹药补给。", s: 0 },
      { h: "武器联动", p: "弦爪重击负责单体爆发，电击锤与电流步枪补清潮和远程（步枪祝福选致命精准 / 弱点叠加暴击率，专长带对精英远程伤害 / 对狂人伤害）；集成折射发射器在换弹或被集火时开，吸收远程伤害并触发折射反击。", s: 0 },
      { h: "可换与不点", p: "更偏清潮可把弹药补给换裂敌信条，但长线缺弹明显；不点能量过载与剥离协议，因为层数资源要留给红线电容。", s: 0 },
      { h: "输出循环", p: "先电流步枪点远程，近身用电击锤清杂叠电容；电容够时开弦爪打击打必暴重击，被集火就开折射发射器顶住再切回近战。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "红线电容", v: "消耗或获得充能时 +5% 韧性减伤与 +5% 电容生成 12 秒，可叠 4 层逐层衰减；技能最大充能 +1", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "弦爪打击", v: "用弦爪发动强力重击，必定暴击且 +50% 撕裂", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "集成折射发射器", v: "护盾吸收所有远程伤害 8 秒；起止时 5 米内电爆并施加触电；3 次充能，冷却 75 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "电容上限超控", v: "拥有 3 层以上红线电容时 +15% 撕裂", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "动能排斥", v: "集成折射发射器期间每吸收一次攻击生成 2.5% 电容，最多 75%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "红线电容 + 电容上限超控 / 浪涌延展", v: "4 层红线电容给 +20% 韧性减伤与 +20% 电容生成；3 层起再 +15% 撕裂，浪涌在获得层数时回 25% 韧性。" },
      { k: "弦爪打击 + 轴向斩击 / 切斩", v: "必暴重击 +50% 撕裂是单体核心，轴向斩击变横扫清群，切斩在使用后 5 秒内 +20% 弦爪伤害；三者补近战形态。" },
      { k: "集成折射发射器 + 动能排斥 / 超载折射发射器", v: "吸收远程并反弹电弧，动能排斥把吸收转成电容，超载把护盾延到 12 秒并在中点再电一次，保命兼充电。" },
      { k: "高级能量管理 + 资源优化圣歌", v: "开技能按消耗充能叠强度，资源优化让技能多 1 充能并提高红线电容上限，支撑长线层数。" },
      { k: "弹药补给光环", v: "备弹 +15% 补远程与电弧消耗；不选裂敌信条是因为这套更缺持续弹药而非劈砍。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a29f242a-6421-495a-bf7b-4fea63afe1a3/the-noospheric-vanguard-beginner-friendly-to-auric-high-havoc",
        author: "The Noospheric Vanguard",
        updated: "2026-12-22"
      },
      { site: "Fatshark", url: "https://playdarktide.com/news/skitarii-class-out-now", author: "Fatshark", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 远程改电流步枪（测试第二武器）；文案「伏特发射器」改「伏特恢复」；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方公告（Skitarii 职业页）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ sister-novitiate · 见习修女 · 盾祷 · Havoc 40 守护圣髑 ============ */
  {
    id: "sister-sainted-havoc",
    type: "build",
    class: "sister-novitiate",
    name: "见习修女 · 盾祷 · Havoc 40 守护圣髑",
    en: "Sister Novitiate · Shield & Prayer · Havoc 40 Sainted Reliquae",
    badge: "修",
    role: "支援",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "novitiate-blade-shield", ranged: "condemnor-stakethrower" },
    kit: { melee: { mark: 'hallowed-mkiib-novitiate-blade-and-shield', bless: ['坚定打击', '格挡几率眩晕'], perk: ['格挡效率', '对精英伤害'] }, ranged: { mark: 'banisher-mkvii-stakethrower', bless: ['集中火力', '幽灵'], perk: ['对精英远程伤害', '对专家远程伤害'] } },
    setup: { keystone: "dauntless_keystone_spell_slinger", ability: "dauntless_ability_prayer", blitz: "dauntless_ability_syringe", aura: "root" },
    picked: ["dauntless_ability_prayer_holy", "dauntless_ability_prayer", "dauntless_ability_prayer_bubble", "dauntless_ability_empowering_prayer", "dauntless_ability_syringe", "dauntless_ability_syringe_group_heal", "dauntless_keystone_spell_slinger", "dauntless_passive_sanctification_toughness", "dauntless_passive_toughness_sharing", "dauntless_passive_allies_get_toughness_replenishment_and_corruption_resistance", "dauntless_passive_toughness_share", "dauntless_keystone_spell_slinger_improved_attack_mode", "dauntless_keystone_spell_slinger_extra_ability_resource", "dauntless_keystone_spell_slinger_lingering_modes", "dauntless_ability_syringe_dash", "dauntless_ability_syringe_cleanse", "dauntless_passive_toughness_on_hit", "dauntless_passive_weakspot_toughness", "dauntless_passive_ranged_kills_restore_toughness_over_time", "dauntless_passive_spent_stamina_replenish_toughness", "dauntless_passive_melee_hits_dmg", "dauntless_passive_heavy_attacks_increases_heavy_attacks_damage", "dauntless_passive_increased_weakspot_damage", "dauntless_passive_ranged_dmg_on_elite_kill", "dauntless_passive_coherency_radius_increase", "dauntless_passive_windup_is_uninterruptible", "dauntless_passive_damage_on_melee_multi_hit", "dauntless_passive_attack_speed_based_on_faith", "dauntless_passive_ranged_defense_while_sprinting", "dauntless_passive_elite_and_special_ranged_kills_increase_ability_resource_restored"],
    points: {
      total: 30,
      spent: [
        { k: "护盾中线", n: 11 },
        { k: "圣髑基石", n: 11 },
        { k: "信仰与生存", n: 8 }
      ]
    },
    brief: "圣髑双模式切换配盾之厌恶保人，外科工具救急；只带盾之厌恶与外科工具两件信仰之举，把团队容错拉满。",
    sections: [
      { h: "核心思路", p: "以圣髑为主：先放一件信仰之举进入攻击或防御模式，再按战况切第二件；盾之厌恶提供 5 秒团队减伤与不死，外科工具负责把残血与腐化拉回来。", s: 0 },
      { h: "天赋路径", p: "中线取盾之厌恶与外科工具，点圣化之盾、不可动摇的信仰、坚毅之盾、奇迹恢复；基石点圣髑并补圣徒之怒、崇敬圣髑、信仰回响；激昂言辞为根光环。", s: 0 },
      { h: "武器联动", p: "修女剑盾负责正面格挡与盾击，定罪钉矛弩在主信仰之举后处理远处精英；信仰资源优先留给盾之厌恶与外科工具，不随便射弩。", s: 0 },
      { h: "可换与不点", p: "队友不需要保命可把外科工具换神经鞭补控，但 Havoc 高压下双保命更稳；不点神皇信标与自动惩戒，因为点数集中在圣髑与盾祷。", s: 0 },
      { h: "输出循环", p: "先放盾之厌恶顶住第一波，剑盾盾击稳线；队友残血或倒地前切外科工具拉人，空闲时用钉矛弩补远程，第二件信仰之举留给下一波。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "圣髑", v: "主信仰之举后攻击模式（连携强度 +10%）；副信仰之举后防御模式（连携耐力回复 +20%、韧性减伤 +15%）", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "盾之厌恶", v: "消耗 65 信仰；12.5 米内你与队友承伤 -75%、处于不死状态且无法失能 5 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "外科工具", v: "对队友使用给予 100 镀金生命、自己 25；10 秒后每 0.5 秒衰减 1；消耗 75 信仰", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "圣化之盾", v: "处于盾之厌恶期间及之后 5 秒，你的所有攻击使敌人获得 2 层圣化", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "坚毅之盾", v: "盾之厌恶使附近敌人踉跄，并使你 +20% 移速、免疫眩晕与压制，持续期间及后 5 秒", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "圣髑", v: "一件信仰之举切攻击（连携强度 +10%）、另一件切防御（耐力回复 +20%、韧性减伤 +15%）；不选神皇信标是因为这套不需要叠光辉打输出。" },
      { k: "盾之厌恶 + 圣化之盾 / 坚毅之盾 / 不可动摇的信仰", v: "盾之厌恶给 5 秒 75% 减伤 + 不死，圣化之盾把攻击转成圣化，坚毅之盾反推敌人，不可动摇的信仰在受压时回信仰。" },
      { k: "外科工具 + 奇迹恢复", v: "100 镀金生命 + 往外扩散治疗，是腐化与残血的主要修复手段；两件信仰之举刚好填满信仰之举的两个名额。" },
      { k: "圣徒之怒 / 崇敬圣髑 / 信仰回响", v: "圣徒之怒补模式对首领 / 巨兽的攻防收益，崇敬圣髑加 50 信仰上限，信仰回响让切换后效果多留 10 秒。" },
      { k: "修女剑盾 + 定罪钉矛弩", v: "剑盾格挡与盾击是站住前排的载体，钉矛弩只在安全时机补刀，信仰优先给盾与外科工具。" }
    ],
    refs: [
      { site: "游侠网", url: "https://3g.ali213.net/gl/html/1834273.html", author: "《见习修女天赋加点推荐》", updated: "2026-12-22" },
      { site: "Fatshark", url: "https://playdarktide.com/news/feature-highlight-sisters-novitiate-talents-and-acts-of-faith", author: "Fatshark", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit（型号 / 祝福 / 专长，名称取自武器库池）" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方 Feature Highlight（修女天赋与信仰之举）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ sister-novitiate · 见习修女 · 定罪弩 · 金级漩涡 信标鞭笞 ============ */
  {
    id: "sister-beacon-auric",
    type: "build",
    class: "sister-novitiate",
    name: "见习修女 · 手持喷火器 · 金级漩涡 信标鞭笞",
    en: "Sister Novitiate · Hand Flamer · Auric Beacon",
    badge: "修",
    role: "清潮",
    env: ["auric"],
    cond: [],
    mode: "niche",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "novitiate-blade-shield", ranged: "hand-flamer" },
    kit: { melee: { mark: 'hallowed-mkia-novitiate-blade-and-shield', bless: ['锤击', '完美格挡后攻速提升'], perk: ['对精英伤害', '冲击'] }, ranged: { mark: 'purgatus-mkiv-hand-flamer', bless: ['永燃烈焰', '穿透火焰'], perk: ['对感染敌人伤害', '对狂人伤害'] } },
    setup: { keystone: "dauntless_keystone_radiance", ability: "dauntless_ability_whip", blitz: "dauntless_ability_holy_grenade", aura: "root" },
    picked: ["dauntless_ability_whip_allies", "dauntless_ability_whip", "dauntless_ability_whip_holy_debuff", "dauntless_ability_holy_grenade", "dauntless_ability_holy_grenade_condemning", "dauntless_keystone_radiance", "dauntless_passive_sanctification_melee_hits", "dauntless_passive_damage_on_melee_multi_hit", "dauntless_passive_melee_hits_dmg", "dauntless_passive_toughness_on_hit", "dauntless_keystone_radiance_damage_vs_burn_holy", "dauntless_keystone_radiance_burn", "dauntless_passive_ranged_holy_debuff", "dauntless_passive_cleave_ranged_reload", "dauntless_passive_sanctification_toughness", "dauntless_passive_damage_vs_close_targets", "dauntless_passive_burn_on_melee_hit", "dauntless_passive_increased_melee_damage_on_first_target", "dauntless_passive_resist_death", "dauntless_passive_melee_kills_reload_ammo", "dauntless_passive_melee_hits_give_impact", "dauntless_ability_whip_replenish_toughness", "dauntless_ability_holy_grenade_cleanse", "dauntless_ability_holy_grenade_smoke", "dauntless_passive_toughness_share", "dauntless_passive_weakspot_toughness", "dauntless_passive_ranged_kills_restore_toughness_over_time", "dauntless_passive_allies_get_toughness_replenishment_and_corruption_resistance", "dauntless_passive_spent_stamina_replenish_toughness", "dauntless_passive_heavy_attacks_increases_heavy_attacks_damage"],
    points: {
      total: 30,
      spent: [
        { k: "鞭笞中线", n: 10 },
        { k: "信标右线", n: 12 },
        { k: "信仰与生存", n: 8 }
      ]
    },
    brief: "神皇信标叠光辉打放射爆发，神经鞭与圣化手雷铺圣化，靠祝福弹道与净化之焰把圣化转成清潮伤害。",
    sections: [
      { h: "核心思路", p: "以神皇信标为核心：靠格挡与踉跄叠光辉，满层消耗信仰放射推开敌人并拿冲击与劈砍；神圣武器、燃烧之光把圣化与燃烧转成增伤。", s: 0 },
      { h: "天赋路径", p: "中线取神经鞭与圣化手雷，点鞭笞狂热、惩戒神经鞭、圣化爆裂；基石点神皇信标并补燃烧之光、神圣武器；祝福弹道、净化之焰与圣化惩罚负责圣化叠层。", s: 0 },
      { h: "武器联动", p: "神经鞭与圣化手雷负责群体上圣化，修女剑盾稳住正面（祝福选锤击 / 完美格挡后攻速提升），手持喷火器在信仰富余时近距喷燃烧、配合净化之焰清潮；神皇信标满层后的放射用来开团或救人。", s: 0 },
      { h: "可换与不点", p: "队伍缺保命可把圣化手雷换盾之厌恶，但会少一片圣化来源；不点圣髑与自动惩戒，因为这套围绕信标叠层与放射爆发。", s: 0 },
      { h: "输出循环", p: "剑盾格挡与神经鞭起手叠光辉，圣化手雷铺场；光辉满 25 层后消耗 15 点以上信仰放射清场，再接神经鞭与手持喷火器扫残。", s: 0 },
      { h: "版本备注", p: "1.14 树数据；中文名暂译。", s: 0 }
    ],
    mechanics: [
      { tag: "天赋", k: "神皇信标", v: "踉跄或格挡叠 1 层光辉（+1% 减伤、+1.5% 信仰回复，8 秒，最多 25 层）；满层时消耗 15+ 信仰用 25 层放射：推开敌人并 +50% 冲击与劈砍 8 秒", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "神经鞭", v: "扇形挥鞭使敌人踉跄，近距触电 2 秒；可连续使用，消耗 20 信仰", src: "游戏内描述（1.14 树数据）" },
      { tag: "技能", k: "圣化手雷", v: "留下 15 秒圣烟；进入的敌人每 0.5 秒获 1 层圣化，最多 10 层；消耗 35 信仰", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "惩戒神经鞭", v: "神经鞭命中的敌人不再触电，改为获得 8 层圣化", src: "游戏内描述（1.14 树数据）" },
      { tag: "天赋", k: "燃烧之光", v: "放射使 12.5 米内敌人获得 2 层燃烧，并使神皇信标推击冲击 +100%", src: "游戏内描述（1.14 树数据）" }
    ],
    why: [
      { k: "神皇信标", v: "格挡与踉跄就能叠光辉，满 25 层放射给 8 秒 +50% 冲击与劈砍并推怪；不选圣髑是因为这套要靠攻击叠层而非切换模式。" },
      { k: "神经鞭 + 惩戒神经鞭 / 鞭笞狂热", v: "神经鞭扇形上踉跄并叠圣化，惩戒神经鞭把触电改成 8 层圣化，鞭笞狂热给命中队友攻速等增益，近战循环更顺。" },
      { k: "圣化手雷 + 圣化爆裂 / 净化之焰", v: "手雷留 15 秒圣烟持续叠圣化，爆裂强化爆炸对感染 / 不屈伤害，净化之焰让近战每次叠 1 层燃烧；圣化与燃烧都吃神圣武器 +10%。" },
      { k: "燃烧之光 + 祝福弹道", v: "放射附加 2 层燃烧并让推击冲击翻倍，祝福弹道让近距远程命中按弹药比例叠 1–4 层圣化；两件都在放大开团与远程补层。" },
      { k: "修女剑盾 + 手持喷火器", v: "剑盾格挡既能叠光辉又能保命；手持喷火器在信仰够用时近距喷燃烧（祝福选永燃烈焰 / 穿透火焰），配合净化之焰与圣化清潮；不投入盾之厌恶，把信仰留给放射。" }
    ],
    refs: [
      { site: "游侠网", url: "https://3g.ali213.net/gl/html/1834273.html", author: "《见习修女天赋加点推荐》", updated: "2026-12-22" },
      { site: "Fatshark", url: "https://playdarktide.com/news/feature-highlight-sisters-novitiate-talents-and-acts-of-faith", author: "Fatshark", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（1.14 完整树节点 + 社区流派归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 远程改手持喷火器（测试第二武器）；同步名称 / 武器联动 / 输出循环 / why；补结构化配装 kit" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方 Feature Highlight（修女天赋与信仰之举）", "官方补丁 1.14.0 说明"],
    note: "1.14 完整树推荐：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；basis=theory 表示尚未实测。",
    updated: "2026-12-22"
  },

  /* ============ veteran · 老兵 · 动力剑 & 等离子枪 · Havoc 40 战吼标记 ============ */
  {
    id: "veteran-power-sword-havoc40",
    type: "build",
    class: "veteran",
    name: "老兵 · 动力剑 & 等离子枪 · Havoc 40 战吼标记",
    en: "Veteran · Power Sword & Plasma · Havoc 40 Voice of Command",
    badge: "老",
    role: "清潮",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "power-sword", ranged: "plasma-gun" },
    kit: { melee: { mark: 'scandar-mk-iii-power-sword', bless: ['超级充能', '破甲'], perk: ['对硬壳甲敌人伤害', '对狂人伤害'] }, ranged: { mark: 'm35-magnacore-mk-ii-plasma-gun', bless: ['升温', '连续射击降低过热'], perk: ['对硬壳甲敌人伤害', '对不屈敌人伤害'] } },
    setup: { keystone: "veteran_improved_tag", ability: "veteran_combat_ability_stagger_nearby_enemies", blitz: "veteran_krak_grenade", aura: "veteran_aura_gain_ammo_on_elite_kill_improved" },
    picked: ["veteran_krak_grenade", "veteran_reduced_toughness_damage_in_coherency", "veteran_faster_reload_on_non_empty_clips", "veteran_all_kills_replenish_toughness", "veteran_extra_grenade", "veteran_replenish_grenades", "veteran_improved_grenades", "veteran_increase_damage_vs_elites", "veteran_tdr_on_high_toughness", "veteran_better_deployables", "veteran_aura_gain_ammo_on_elite_kill_improved", "veteran_replenish_toughness_outside_melee", "veteran_combat_ability_increase_and_restore_toughness_to_coherency", "veteran_combat_ability_stagger_nearby_enemies", "base_toughness_node_buff_medium_2", "veteran_elite_kills_reduce_cooldown", "veteran_increased_weakspot_damage", "veteran_rending_bonus", "veteran_big_game_hunter", "veteran_improved_tag", "veteran_improved_tag_dead_bonus", "veteran_improved_tag_dead_coherency_bonus", "veteran_kill_grants_damage_to_other_slot", "veteran_continous_hits_apply_rending", "veteran_improved_tag_more_damage", "veteran_replenish_toughness_on_weakspot_kill", "veteran_elite_kills_replenish_toughness", "veteran_reload_speed_on_elite_kill", "veteran_increased_damage_based_on_range", "veteran_replenish_toughness_and_boost_allies"],
    points: {
      total: 30,
      spent: [
        { k: "左线", n: 8 },
        { k: "中线", n: 16 },
        { k: "右线", n: 6 }
      ]
    },
    brief: "浩劫 40 野队老兵标准答案：战吼保底，焦点目标增伤，克拉克清硬壳；动力剑清潮、等离子点杀重甲与专家。",
    sections: [
      { h: "核心思路", p: "H40 老兵就做三件事：战吼保底、焦点目标增伤、克拉克清硬壳。动力剑清潮、等离子点重甲与专家，靠切枪与回雷把节奏拉满。", s: 0 },
      { h: "天赋路径", p: "中线拿战吼、职责与荣耀，并补焦点目标分支（集火、击倒目标、转移火力）；右线克拉克三件套（爆破储备、手雷改装、战地改装），左线补灵活交战、撕裂打击与钢铁意志。", s: 0 },
      { h: "武器联动", p: "动力剑充能轻击清潮、砍罐头（祝福选超级充能 / 破甲，专长带对硬壳甲敌人伤害 / 对狂人伤害）；等离子蓄力点杀重甲与远程专家（祝福选升温 / 连续射击降低过热，专长带对硬壳甲敌人伤害 / 对不屈敌人伤害）。", s: 0 },
      { h: "可换与不点", p: "缺机动可把动力剑换成决斗剑（更吃站位、少清潮）；队伍已有人负责标记时可按需微调焦点目标分支，但战吼、克拉克回雷与生存主义者不动。渗透、处刑者姿态不建议带进 H40 野队。", s: 0 },
      { h: "输出循环", p: "开波前先标签记精英，近战清潮同时叠灵活交战；硬壳与不屈群直接丢克拉克；等离子处理被标记的专家和 Boss；崩血立刻战吼，给全队套 +75 韧性硬吃下一波。", s: 0 },
      { h: "版本备注", p: "按 1.14.0 树与社区 1.14 数据整理，H40 具体表现与数值仍属理论（basis=theory）；后续补丁若有改动以官方说明为准。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "战吼", v: "冷却 40 秒；回复自身韧性并使 9 米内所有敌人踉跄", src: "游戏内描述" },
      { tag: "天赋", k: "职责与荣耀", v: "战吼额外为你与连携队友 +75 韧性 10 秒，可超过韧性上限", src: "游戏内描述" },
      { tag: "天赋", k: "焦点目标", v: "每 1.5 秒 +1 层（上限 4）；标记时把层数挂给目标，每层使其额外承受 5% 伤害", src: "游戏内描述" },
      { tag: "天赋", k: "集火", v: "焦点目标层数上限提高到 6 层", src: "游戏内描述" },
      { tag: "天赋", k: "击倒目标", v: "被标记敌人死亡时，按层数每层为你与连携队友回复 5% 韧性与 5% 耐力", src: "游戏内描述" },
      { tag: "天赋", k: "转移火力", v: "被标记敌人死亡时，按层数每层为你与连携队友 +2.5% 伤害 10 秒", src: "游戏内描述" },
      { tag: "天赋", k: "灵活交战", v: "近战击杀使远程伤害 +25%，远程击杀使近战伤害 +25%，持续 6 秒", src: "游戏内描述" },
      { tag: "天赋", k: "手雷改装", v: "克拉克手雷伤害 +75%；破片手雷伤害与范围 +25%；烟雾手雷持续时间 +100%", src: "游戏内描述" },
      { tag: "天赋", k: "战地改装", v: "弹药箱额外补充手雷；医疗包治疗速度 +100%，净化腐化并每秒回复 1% 韧性", src: "游戏内描述" },
      { tag: "天赋", k: "爆破储备", v: "定期回复 1 枚手雷：烟雾 / 破片每 60 秒，克拉克每 90 秒", src: "游戏内描述" },
      { tag: "天赋", k: "生存主义者", v: "连携内任一成员击杀精英或专家时为全员回复 0.5% 弹药，每 5 秒最多一次", src: "游戏内描述" },
      { tag: "天赋", k: "钢铁意志", v: "韧性高于 75% 时，所受韧性伤害 -50%", src: "游戏内描述" },
      { tag: "天赋", k: "撕裂打击", v: "所有武器 +10% 撕裂（提高对护甲目标的伤害效率）", src: "游戏内描述" }
    ],
    why: [
      { k: "战吼 + 职责与荣耀", v: "H40 最稳的团队保命键：战吼回韧并把 9 米内敌人全部踉跄，职责与荣耀再给全队 +75 韧性 10 秒，顶住高压波次。" },
      { k: "焦点目标 + 集火 / 击倒目标 / 转移火力", v: "1.5 秒自动叠层，标记给精英后每层 +5% 承伤；击杀再按层数回韧回耐力并给全队 +2.5%/层增伤，越打雪球越大。" },
      { k: "克拉克三件套", v: "爆破储备定时回雷、手雷改装 +75% 伤害、战地改装让弹药箱补雷；H40 硬壳与不屈精英多，克拉克是处理罐头和 Boss 的主力消耗品。" },
      { k: "灵活交战 + 撕裂打击 + 钢铁意志", v: "切枪给 +25% 增伤窗口配等离子爆发；撕裂补对甲效率；钢铁意志在韧性高于 75% 时减半韧性伤害，防高压波次猝死。" },
      { k: "不选渗透 / 处刑者姿态", v: "H40 野队更需要战吼的群体容错和标记增伤；渗透吃熟练度与队友配合，处刑者姿态窗口短，都不如战吼稳。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a1209123-2ebc-4e80-8ca9-1bf14b580ac3/the-havoc40-vet-build-2026",
        author: "THE Havoc40 Vet Build 2026",
        updated: "2026-12-22"
      },
      {
        site: "Steam社区",
        url: "https://steamcommunity.com/app/1361210/discussions/0/805723292794114399",
        author: "Steam 讨论《What is currently the best build for havoc 40 as veteran》",
        updated: "2026-12-22"
      },
      { site: "B站", url: "https://www.bilibili.com/opus/1006387352338169881", author: "B站专栏《老兵职业BD配装【猫猫秘籍】》", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（H40 专项；1.14 完整树节点 + 社区 H40 构筑归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；武器联动祝福 / 专长名对齐武器库池" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "游戏内机制（社区 H40 讨论，仅作线索）"],
    note: "1.14 完整树推荐（H40 专项）：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；H40 实战表现与数值仍属理论（basis=theory），待实测。",
    updated: "2026-12-22"
  },

  /* ============ zealot · 狂信徒 · 战斗匕首 · Havoc 40 咏唱殉道 ============ */
  {
    id: "zealot-combatblade-chorus-havoc40",
    type: "build",
    class: "zealot",
    name: "狂信徒 · 战斗匕首 · Havoc 40 咏唱殉道",
    en: "Zealot · Combat Blade · Havoc 40 Chorus & Martyrdom",
    badge: "狂",
    role: "支援",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "shredder-autopistol" },
    kit: { melee: { mark: 'catachan-mk-vi-combat-blade', bless: ['无情背刺', '还击'], perk: ['对硬壳甲敌人伤害', '对不屈敌人伤害'] }, ranged: { mark: 'ius-mk-iv-shredder-autopistol', bless: ['接连不断', '扫射'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: "zealot_martyrdom", ability: "zealot_bolstering_prayer", blitz: "zealot_throwing_knives", aura: "zealot_stamina_cost_multiplier_aura" },
    picked: ["zealot_toughness_in_melee", "zealot_increase_ranged_close_damage", "zealot_toughness_on_dodge", "zealot_throwing_knives", "zealot_damage_vs_elites", "zealot_increased_damage_vs_resilient", "zealot_ally_damage_taken_reduced", "zealot_resist_death", "zealot_stamina_cost_multiplier_aura", "zealot_reduced_damage_after_dodge", "zealot_revive_speed", "zealot_bolstering_prayer", "zealot_attack_speed", "zealot_channel_grants_damage", "zealot_crits_apply_bleed", "base_melee_damage_node_buff_medium_1", "base_toughness_damage_reduction_node_buff_medium_1", "zealot_crits_grant_cd", "zealot_crits_reduce_toughness_damage", "zealot_martyrdom", "zealot_additional_wounds", "zealot_martyrdom_grants_toughness", "zealot_martyrdom_grants_attack_speed", "zealot_martyrdom_toughness_modifier", "zealot_multi_hits_increase_damage", "zealot_backstab_damage", "zealot_toughness_while_shooting", "zealot_toughness_on_heavy_kills", "zealot_reduced_damage_from_ranged", "zealot_increased_crit_and_weakspot_damage_after_dodge"],
    points: {
      total: 30,
      spent: [
        { k: "左线", n: 6 },
        { k: "中线", n: 14 },
        { k: "右线", n: 10 }
      ]
    },
    brief: "开祷流 H40 团队核心：匕首暴击刷冷却，开祷给全队不死、增伤与减伤；殉道把空伤口换成攻速与近战面板。",
    sections: [
      { h: "核心思路", p: "以开祷为轴：近战暴击刷冷却，空出窗口就举圣物，给全队上不死、增伤和韧性减伤；殉道把承伤换成攻速与近战面板，残血也能反打。", s: 0 },
      { h: "天赋路径", p: "中线拿咏唱、教宗召唤；下路死亡祈召、灾祸、坚忍信仰补冷却与暴击生存；基石走殉道，带狂徒、我不倒下、恢复诗篇；光环选狂热减耐力消耗；闪击信仰之刃补远程。", s: 0 },
      { h: "武器联动", p: "战斗匕首主打暴击与闪避，专长选对硬壳甲敌人伤害 / 对不屈敌人伤害，祝福用无情背刺、还击等暴击向；破片自动手枪负责点远程专家和打断，祝福用接连不断 / 扫射，专长带对狂人伤害 / 对防弹甲敌人伤害。", s: 0 },
      { h: "可换与不点", p: "缺远程处理可把自动手枪换成速拔左轮；队伍有灵能者穹顶时可把轻蔑之盾换成净化信标。不建议把匕首换成重型开膛剑：开祷流吃攻速与暴击，慢武器刷不动冷却。", s: 0 },
      { h: "输出循环", p: "接敌先匕首轻击刷暴击触发死亡祈召；波次高压或队友倒地就开祷，站在连携里叠满 5 层；空档飞刀点特感，残血靠殉道减伤与内外皆敌硬顶。", s: 0 },
      { h: "版本备注", p: "按 1.14.0 树整理；社区 H40 经验认为咏唱应配高暴击 / 高攻速近战（匕首、战术斧、决斗剑）而非慢速重武器；数值与中文名为站点暂译，待实测校核。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "灵性坚韧咏唱", v: "每 0.8 秒脉冲使附近敌人踉跄；连携队友免眩晕且不死，每次脉冲回 45% 韧性并 +15 最大韧性", src: "游戏内描述" },
      { tag: "天赋", k: "教宗召唤", v: "每次脉冲为连携内你与队友 +6% 伤害，可叠 5 层，持续 10 秒", src: "游戏内描述" },
      { tag: "天赋", k: "殉道", v: "每缺失 1 个伤口近战伤害 +10%，最多按 5 个缺失伤口计", src: "游戏内描述" },
      { tag: "天赋", k: "狂徒", v: "殉道每层额外 +6% 攻击速度", src: "游戏内描述" },
      { tag: "天赋", k: "我不倒下", v: "殉道每层额外 +7.5% 韧性减伤", src: "游戏内描述" },
      { tag: "天赋", k: "死亡祈召", v: "近战暴击后 3.25 秒内技能冷却回复 +100%", src: "游戏内描述" },
      { tag: "天赋", k: "灾祸", v: "近战暴击使目标流血；近战命中流血敌人 +10% 暴击率 3 秒，可叠 3 层", src: "游戏内描述" },
      { tag: "天赋", k: "坚忍信仰", v: "暴击后 4 秒内韧性减伤 +40%", src: "游戏内描述" },
      { tag: "天赋", k: "轻蔑之盾", v: "你或连携队友受伤时 +60% 减伤 4 秒，每 8 秒触发一次", src: "游戏内描述" },
      { tag: "天赋", k: "狂热", v: "你与连携队友耐力消耗 -15%，耐力回复延迟 -0.15 秒", src: "游戏内描述" },
      { tag: "天赋", k: "信仰之刃", v: "高单体伤害飞刀；近战击杀精英与专家回收 1 把，弹药箱补充", src: "游戏内描述" }
    ],
    why: [
      { k: "灵性坚韧咏唱 + 教宗召唤", v: "开祷是 H40 最强团队保命：脉冲踉跄、队友不死；叠满 5 层教宗召唤再给全队 +30% 伤害，全队站着打。神圣事业与它同属祈祷互斥组（二选一），开祷回韧已够保命，选增伤。" },
      { k: "死亡祈召 + 灾祸", v: "近战暴击后 3.25 秒技能冷却回复 +100%，是开祷高覆盖的核心；灾祸让暴击挂流血并反哺 3 层暴击率，让冷却一直转。" },
      { k: "殉道 + 狂徒 / 我不倒下 / 恢复诗篇", v: "每缺 1 个伤口换 +10% 近战伤害、+6% 攻速、+7.5% 韧性减伤；H40 很难保持满血，把空伤口转成面板和减伤最划算。" },
      { k: "战斗匕首 + 破片自动手枪", v: "匕首高暴击、高闪避，配殉道攻速和灾祸流血滚雪球；自动手枪清远程和贴脸杂兵，补近战手短。" },
      { k: "不选炽热虔诚 / 遮蔽之域", v: "咏唱流要的是开祷覆盖率与团队增益；炽热虔诚要持续击杀维持，遮蔽之域偏个人，H40 野队容错都不如开祷。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a23c8d9e-489f-406c-a187-79972a2dcf4b/actual-chorus-meta-havoc-40",
        author: "Actual Chorus Meta (Havoc 40)",
        updated: "2026-12-22"
      },
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a28c455d-b04b-43e7-b4cb-1b1615ecb9c4/perma-chorus-h40-tacaxe-support-zealot-full-guide",
        author: "PERMA CHORUS H40 Support Zealot",
        updated: "2026-12-22"
      },
      { site: "B站", url: "https://www.bilibili.com/opus/772998344329920521", author: "B站专栏《狂信徒全武器天赋配装推荐 26/12 版》", updated: "2026-12-22" }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（H40 专项；1.14 完整树节点 + 社区 H40 构筑归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；武器联动祝福 / 专长名对齐武器库池" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "游戏内机制（社区 H40 讨论，仅作线索）"],
    note: "1.14 完整树推荐（H40 专项）：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；H40 实战表现与数值仍属理论（basis=theory），待实测。",
    updated: "2026-12-22"
  },

  /* ============ hive-scum · 巢都渣滓 · 破片自动手枪 · Havoc 40 兴奋剂支援 ============ */
  {
    id: "hive-scum-shredder-stimm-havoc40",
    type: "build",
    class: "hive-scum",
    name: "巢都渣滓 · 破片自动手枪 · Havoc 40 兴奋剂支援",
    en: "Hive Scum · Shredder Autopistol · Havoc 40 Stimm Support",
    badge: "渣",
    role: "支援",
    env: ["havoc"],
    rank: "H40",
    cond: [],
    mode: "meta",
    patch: "1.14.0",
    checked: "2026-12-22",
    basis: "theory",
    weapons: { melee: "combat-blade", ranged: "shredder-autopistol" },
    kit: { melee: { mark: 'catachan-mk-vi-combat-blade', bless: ['还击', '击倒'], perk: ['对硬壳甲敌人伤害', '对不屈敌人伤害'] }, ranged: { mark: 'ius-mk-iv-shredder-autopistol', bless: ['扫射', '火药灼伤'], perk: ['对狂人伤害', '对防弹甲敌人伤害'] } },
    setup: { keystone: "broker_keystone_chemical_dependency", ability: "broker_ability_stimm_field", blitz: "broker_blitz_tox_grenade", aura: "broker_coherency_anarchist" },
    picked: ["broker_blitz_tox_grenade", "broker_passive_ninja_grants_crit_chance", "broker_passive_first_target_damage", "broker_passive_stimm_cd_on_kill", "broker_passive_replenish_toughness_on_ranged_toughness_damage", "broker_coherency_anarchist", "broker_passive_stimm_increased_duration", "broker_passive_stimm_cleanse_on_kill", "broker_ability_stimm_field", "broker_ability_stimm_field_sub_2", "broker_ability_stimm_field_sub_3", "broker_passive_melee_attacks_apply_toxin", "base_toxin_power_boost_1", "broker_passive_low_ammo_regen", "broker_passive_extended_mag", "base_crit_chance_node_buff_low_1", "base_melee_damage_node_buff_medium_1", "broker_passive_increased_blitz_ammo", "broker_passive_blitz_inflicts_toxin", "broker_passive_replenish_toughness_while_toxined_enemies_in_proximity", "broker_passive_toxin_infected_enemies_take_increased_damage", "broker_keystone_chemical_dependency", "broker_passive_reduced_damage_by_toxined", "broker_keystone_chemical_dependency_sub_1", "broker_keystone_chemical_dependency_sub_3", "broker_keystone_chemical_dependency_sub_2", "broker_passive_close_range_damage_on_dodge", "broker_passive_restore_toughness_on_close_ranged_kill", "broker_passive_restore_toughness_on_weakspot_kill", "broker_passive_close_ranged_damage"],
    points: {
      total: 30,
      spent: [
        { k: "左线", n: 4 },
        { k: "中线", n: 9 },
        { k: "右线", n: 17 }
      ]
    },
    brief: "H40 团队辅助向：兴奋剂补给管腐化与回复，化学手雷封路叠毒，化学依赖提供冷却、暴击与减伤，把团队容错拉满。",
    sections: [
      { h: "核心思路", p: "当团队辅助打：兴奋剂补给管腐化与回复，化学手雷封路叠毒，化学依赖提供冷却、暴击与减伤；不追单体爆发，把团队容错与持续毒伤拉满。", s: 0 },
      { h: "天赋路径", p: "基石走化学依赖并点满强化、加固、药物拉满；能力线拿兴奋剂补给、熟练部署、诡雷；闪击线拿化学手雷、口袋毒素、额外口袋；涂层武器、剧毒菌株、定向毒素、毒素新生补毒伤与减伤。", s: 0 },
      { h: "武器联动", p: "破片自动手枪负责清远程和爆桶、补压制，祝福用扫射 / 火药灼伤，专长带对狂人伤害 / 对防弹甲敌人伤害；战斗匕首暴击挂毒、闪避保命，祝福用还击 / 击倒，专长带对硬壳甲敌人伤害 / 对不屈敌人伤害。", s: 0 },
      { h: "可换与不点", p: "缺 Boss 输出可把化学手雷换成轰击者（口袋毒素变 6 层）或黑屏控场；队伍已有稳定补弹药时可把顺手牵羊换成额外口袋或强效毒素。不推荐暴怒！：那是近战自循环，和兴奋剂支援轴冲突。", s: 0 },
      { h: "输出循环", p: "开怪前在阵地放兴奋剂补给并喝兴奋剂叠依赖，往波次必经口丢化学手雷；近战暴击挂毒，后撤用自动手枪点远程；依赖快断时用下一瓶兴奋剂续层并触发诡雷。", s: 0 },
      { h: "版本备注", p: "按 1.14.0 树整理；社区 H40 经验里渣滓有兴奋剂支援、强化亡命徒、暴怒三轴，本卡走团队向的兴奋剂轴；数值与中文名为站点暂译，待实测校核。", s: 0 }
    ],
    mechanics: [
      { tag: "技能", k: "兴奋剂补给", v: "部署 20 秒医疗云：范围内队友治疗至多 40 腐化并免疫腐化；携兴奋剂时复制成分并散布给附近队友；冷却 60 秒", src: "游戏内描述" },
      { tag: "天赋", k: "化学依赖", v: "使用兴奋剂得 1 层依赖（90 秒）：每层 +10% 技能冷却缩减，最多 3 层，逐层衰减", src: "游戏内描述" },
      { tag: "天赋", k: "化学强化", v: "每层依赖额外 +5% 暴击率", src: "游戏内描述" },
      { tag: "天赋", k: "化学加固", v: "使用兴奋剂回复 50% 韧性；每层依赖额外 +5% 韧性减伤", src: "游戏内描述" },
      { tag: "天赋", k: "药物拉满", v: "每层依赖持续时间改为 60 秒，层数上限提高到 4 层", src: "游戏内描述" },
      { tag: "天赋", k: "熟练部署", v: "一旦有兴奋剂可用（拾取或其它方式），兴奋剂补给立即就绪", src: "游戏内描述" },
      { tag: "天赋", k: "诡雷", v: "兴奋剂补给结束时爆炸，使附近敌人感染 7 层化学毒素", src: "游戏内描述" },
      { tag: "天赋", k: "化学手雷", v: "毒液扩散 15 秒；范围内敌人至多叠 6 层化学毒素，死亡时爆炸；最多携带 2 枚", src: "游戏内描述" },
      { tag: "天赋", k: "口袋毒素", v: "闪击附加化学毒素：黑屏 3 层、轰击者 6 层、化学手雷 10 层", src: "游戏内描述" },
      { tag: "天赋", k: "涂层武器", v: "近战暴击使敌人感染 1 层化学毒素", src: "游戏内描述" },
      { tag: "天赋", k: "剧毒菌株", v: "敌人感染化学毒素时，5 秒内承受的所有来源伤害 +10%", src: "游戏内描述" },
      { tag: "天赋", k: "定向毒素", v: "被你感染化学毒素的敌人伤害 -15%；巨兽为 -30%", src: "游戏内描述" },
      { tag: "天赋", k: "毒素新生", v: "15 米内每个感染化学毒素的敌人每秒 +1% 韧性，最多 10 个", src: "游戏内描述" },
      { tag: "天赋", k: "无政府主义者", v: "你与连携队友暴击率 +5%", src: "游戏内描述" }
    ],
    why: [
      { k: "兴奋剂补给 + 熟练部署 / 诡雷", v: "H40 的腐化与持续掉血很要命：医疗云治疗至多 40 腐化并免腐化；熟练部署让有兴奋剂就刷新，诡雷结束时炸 7 层毒接控场。" },
      { k: "化学依赖 + 强化 / 加固 / 药物拉满", v: "每层依赖 +10% 冷却、+5% 暴击、+5% 韧性减伤，化学加固再用兴奋剂回 50% 韧性；药物拉满把上限提到 4 层、持续 60 秒。" },
      { k: "涂层武器 + 剧毒菌株 / 定向毒素 / 毒素新生", v: "近战暴击挂毒，感染敌人 5 秒内多承受 10% 全伤害、伤害输出 -15%（巨兽 -30%），每个毒敌再给你回 1% 韧性。" },
      { k: "化学手雷 + 口袋毒素 + 额外口袋", v: "毒云 15 秒持续叠毒、封路；口袋毒素让化学手雷单次挂 10 层；被封路的波次和精英群正是 H40 的主要减员点。" },
      { k: "破片自动手枪 + 战斗匕首 + 顺手牵羊", v: "渣滓缺弹药：低备弹时近战击杀精英直接补到 20%；自动手枪清远程和爆桶，匕首暴击触发涂层毒与暴击循环。" }
    ],
    refs: [
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a0bb2162-f043-4266-a50c-d586906d674e/havoc-40-scum-2m-stimm-boss",
        author: "Havoc 40 Scum 2M Stimm Boss",
        updated: "2026-12-22"
      },
      {
        site: "GamesLantern",
        url: "https://darktide.gameslantern.com/builds/a11385fc-5d9b-4893-9ff2-4034f5cfa623/local-stimm-dealer-breaking-tide-havoc-40",
        author: "Local Stimm Dealer (Breaking Tide) Havoc 40",
        updated: "2026-12-22"
      },
      {
        site: "Steam社区",
        url: "https://steamcommunity.com/app/1361210/discussions/0/806848045381669952/",
        author: "Steam 讨论《What role for hive scum in team for havok now?》",
        updated: "2026-12-22"
      }
    ],
    revs: [
      { patch: "1.14.0", date: "2026-12-22", note: "初版整理（H40 专项；1.14 完整树节点 + 社区 H40 构筑归纳；picked 按树规则生成）" },
      { patch: "1.14.0", date: "2026-12-22", note: "v1.24 补结构化配装 kit；武器联动祝福 / 专长名对齐武器库池" }
    ],
    sources: ["游戏内描述（社区 1.14 树数据，待实测抄录）", "官方补丁 1.14.0 说明", "游戏内机制（社区 H40 讨论，仅作线索）"],
    note: "1.14 完整树推荐（H40 专项）：picked 按树规则（相邻 / 前置 / 互斥组 / 30 点）生成并逐项校验，setup 为推荐核心节点；机制数值取社区 1.14 树数据，中文名暂译，待对照游戏内校核；H40 实战表现与数值仍属理论（basis=theory），待实测。",
    updated: "2026-12-22"
  }
);
