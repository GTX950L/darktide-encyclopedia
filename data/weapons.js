/* 武器词表（构筑栏目用）：单一命名来源，防止同一把武器出现多种译名。
 * 只收构筑卡引用到的武器（M1），不建全武器库；classes 仅列本站已核的可用职业，留空表示待核。
 * 词表为数据，不含数值——数值随补丁变动，统一进 data/builds.js 的 mechanics 并按补丁冻结。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [], classes: [], weapons: [], builds: [] };
window.DB.weapons = window.DB.weapons || [];

window.DB.weapons.push(
  { id: 'power-sword', name: '动力剑', en: 'Power Sword', slot: 'melee', family: '剑', marks: ['Munitorum Mk III', 'Munitorum Mk VI'], classes: ['veteran', 'zealot'], badge: '剑', brief: '充能近战剑：消耗充能强化斩击与劈砍，老兵与狂信徒的通用近战位。', updated: '2026-12-22' },
  { id: 'plasma-gun', name: '等离子枪', en: 'Plasma Gun', slot: 'ranged', family: '等离子', marks: ['M35 Magnacore'], classes: ['veteran'], badge: '枪', brief: '高伤害远程武器，充能射击会积累热量；老兵处理重甲与远程专家的主力选择。', updated: '2026-12-22' },
  { id: 'heavy-eviscerator', name: '重型开膛剑', en: 'Heavy Eviscerator', slot: 'melee', family: '链锯', marks: ['Tigrus Mk XV'], classes: ['zealot'], badge: '锯', brief: '双手链锯大剑：重击横扫三目标、特殊攻击可穿透盾牌，狂信徒近战爆发位。', updated: '2026-12-22' },
  { id: 'quickdraw-stub-revolver', name: '速拔左轮手枪', en: 'Quickdraw Stub Revolver', slot: 'ranged', family: '左轮', marks: ['Zarona Mk IIa'], classes: ['zealot', 'veteran', 'psyker'], badge: '轮', brief: '高机动左轮：瞄准叠暴击、开火清空层数，处理远程专家与狙击手的副手。', updated: '2026-12-22' },
  { id: 'blaze-force-sword', name: '烈焰力场剑', en: 'Blaze Force Sword', slot: 'melee', family: '力场剑', marks: [], classes: ['psyker'], badge: '力', brief: '灵能者力场近战武器：可格挡并反弹远程攻击，配合灵能输出。', updated: '2026-12-22' },
  { id: 'inferno-force-staff', name: '炼狱力场杖', en: 'Inferno Force Staff', slot: 'ranged', family: '法杖', marks: [], classes: ['psyker'], badge: '杖', brief: '灵能者法杖：以灵魂火持续灼烧清潮，资源与危力管理要求高。', updated: '2026-12-22' },
  { id: 'slab-shield-maul', name: '板盾与战锤', en: 'Battle Maul & Slab Shield', slot: 'melee', family: '盾锤', marks: ['Orox Mk II & Mk III'], classes: ['ogryn'], badge: '盾', brief: '欧格林专属盾锤：正面格挡与范围击退，团队前排的控制核心。', updated: '2026-12-22' },
  { id: 'rumbler', name: '轰鸣者榴弹炮', en: 'Rumbler', slot: 'ranged', family: '榴弹', marks: ['Lorenz Mk VI'], classes: ['ogryn'], badge: '炮', brief: '欧格林榴弹发射器：抛射范围爆炸与击倒，清理密集潮与打断精英。', updated: '2026-12-22' },
  { id: 'shock-maul-shield', name: '电击锤与防暴盾', en: 'Shock Maul & Suppression Shield', slot: 'melee', family: '盾锤', marks: ['Branx Mk XI'], classes: ['arbites'], badge: '盾', brief: '仲裁官盾锤组合：盾击控场、电击眩晕，适合阵地推进与保护队友。', updated: '2026-12-22' },
  { id: 'subductor-shotpistol', name: '霰弹手枪', en: 'Subductor Shotpistol', slot: 'ranged', family: '手枪', marks: ['Judgement Mk IV'], classes: ['arbites'], badge: '铳', brief: '仲裁官副手霰弹手枪：近距离压制与破盾，常与防暴盾配合。', updated: '2026-12-22' },
  { id: 'combat-blade', name: '战斗匕首', en: 'Combat Blade', slot: 'melee', family: '匕首', marks: ['Catachan Mk III', 'Catachan Mk VI'], classes: ['hive-scum', 'zealot', 'veteran', 'psyker'], badge: '匕', brief: '高机动轻型近战武器：攻速快、闪避距离长，巢都渣滓双持位的主手。', updated: '2026-12-22' },
  { id: 'shredder-autopistol', name: '破片自动手枪', en: 'Shredder Autopistol', slot: 'ranged', family: '自动手枪', marks: ['Ius Mk III'], classes: ['hive-scum', 'zealot'], badge: '冲', brief: '高射速自动手枪：近距压制与快速触发祝福，巢都渣滓双持位的副手。', updated: '2026-12-22' },
  { id: 'shock-maul', name: '电击锤', en: 'Shock Maul', slot: 'melee', family: '锤', marks: ['Munitorum Mk III'], classes: ['skitarii', 'veteran', 'zealot'], badge: '锤', brief: '一手机械教电击锤：范围击晕与破甲，护教军近战清潮的支点。', updated: '2026-12-22' },
  { id: 'arc-rifle', name: '弧光步枪', en: 'Arc Rifle', slot: 'ranged', family: '弧光', marks: ['Branx Mk IV'], classes: ['skitarii'], badge: '弧', brief: '护教军专属弧光步枪：电弧跳跃与眩晕，用来点名远程专家与破甲。', updated: '2026-12-22' },
  { id: 'novitiate-blade-shield', name: '修女剑盾', en: 'Novitiate Blade and Shield', slot: 'melee', family: '剑盾', marks: ['Mk Ia', 'Mk IIb'], classes: ['sister-novitiate'], badge: '剑', brief: '暗潮首把剑盾：可格挡正面远程火力与部分不可格挡重击，信仰可强化盾击。', updated: '2026-12-22' },
  { id: 'condemnor-stakethrower', name: '定罪钉矛弩', en: 'Condemnor Stakethrower', slot: 'ranged', family: '十字弩', marks: [], classes: ['sister-novitiate'], badge: '弩', brief: '半自动十字弩：花费信仰祝福下一发钉矛，造成高额伤害并施加圣化。', updated: '2026-12-22' }
);
