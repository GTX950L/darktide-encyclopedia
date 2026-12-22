# 暗潮百科 · 战锤 40K：暗潮中文资料站

**在线地址（直接打开就能用）：<https://gtx950l.github.io/darktide-encyclopedia/>**

《战锤 40K：暗潮》（Warhammer 40,000: Darktide）的非官方中文资料站。剧情范围限**亚托玛主星的莫比亚域**：哀星号上的审判庭战帮、叛变的莫比亚第六团、告诫会教派，以及 2022 年发售至今的版本剧情线；另收录词条与机制数值（含 17 条机制术语）、全量武器库（140 把型号）、构筑推荐与天赋树加点模拟器（8 职业 1.14 完整树）、台词库与箴言。

纯静态、**无位图**（不嵌游戏截图 / 图片；构筑栏的天赋树为本站自绘内联 SVG 示意图）、无构建、无依赖，GitHub Pages 直接从 `main` 根目录部署。本地直接双击 `index.html` 即可（数据是普通 `<script src>`，`file://` 下不会被 CORS 拦）。

## 为什么无位图

识别不靠插图，靠三样东西：

- **汉字徽标**：审判官/拷问官「审」、舰上人员「舰」、机械教「机」、告诫会「邪」、莫比亚六团「六」、贵族「贵」
- **立场色条**：国教血红（审判庭 / 帝国）/ 橄榄绿（告诫会 / 纳垢系）/ 青铜青（舰上 / 贵族）；全站走「帝国档案纸」配色：羊皮纸底 + 墨色字 + 血红主色 + 黄铜点缀，深色为烟黑 + 暗金
- **信息层级**：身份 → 一句话定位 → 首见版本 → 标签

构筑栏的**天赋树是唯一图形**，但也不是位图：`data/trees.js` 存**全 8 职业 1.14 完整树**（696 节点、1223 条连线，含坐标 / 机制摘要 / 互斥组 / 前置），由 `treeSvg` 现场拼内联 SVG（**加点模拟器**：点节点加点或取消、实时点数与剩余、悬停 / 键盘聚焦弹出节点详解、本次新增标绿色 +、还原推荐 / 清空），不截游戏界面、不用社区图片、无 base64 / 外链图，仍保持加载快、可打印贴墙、离线可开、搜索引擎可索引，也不涉及美术版权。

## 目录结构

```
darktide-encyclopedia/
├─ index.html            渲染层：样式 + 十五视图 + hash 路由 + 详情抽屉（含构筑栏与自绘 SVG 天赋树、武器库）
├─ data/
│  ├─ schema.js          字段说明 + validateDB() 启动校验（含 weapon / tree / build）
│  ├─ pinyin.js          汉字→拼音字典（生成物，scripts/gen_pinyin.py 产出，勿手改）
│  ├─ factions.js        势力（13 个，按 3 类立场分组）
│  ├─ zones.js           区域（11 个；key 与任务 zone 字段逐字一致）
│  ├─ codex.js           词条（敌人图鉴 24 + 术语 41 + 机制术语 17）
│  ├─ classes.js         职业（8 个可玩职业 + 各自的可选性格）
│  ├─ origins.js         玩家创建：四段背景 + 罪名（25 项，含 4 类判决），阶段定义与备注也在此
│  ├─ weapons.js         武器词表（22 把，只收被构筑卡引用的武器；family / marks / classes 取自武器库，构筑栏命名单一来源）
│  ├─ weapon-library.js  武器库（140 把全量型号 / 75 武器族，含 1.14 见习修女 8 把新武器；职业解锁等级、闪避上限、特殊攻击、数据模板；1.14 快照）
│  ├─ weapon-details.js  武器库明细（懒加载）：伤害速查（132 把 × 6 类甲 × 4 命中类型）、祝福池 724 条（T4）、通用专长池 36 条（远程 17 / 近战 19）
│  ├─ trees.js           天赋树（全 8 职业 1.14 完整树，696 节点 / 1223 条连线；连续坐标 x,y + 机制摘要 desc + 互斥组 eg + 前置 req；本站自绘 SVG 与加点模拟器数据源）
│  ├─ builds.js          构筑卡（27 张 = 每职业 3–4 套：金级通用 / 特化 / H40 专项；Havoc 40 全 8 职业各 1 套、带 rank；补丁快照 + 点数分配 + picked + 结构化配装 kit + 机制数值表 mechanics + 加点理由 why + 社区参考 refs + revs）
│  ├─ dialogue.js        NPC 场景对话：8 类场景（含死灵试炼、灵能室低语）+ CHAR_DIALOGUE（18 人有要点、14 人写明无台词原因）
│  ├─ lines.js           精编台词（307 条，按 scene × who 标注，ref 标来源；中译齐全，进场景与人物抽屉）
│  ├─ corpus/            全量公开台词语料（3666 条：任务 3151 / 舰上 438 / 活动 77；逐条带 Fandom 来源页 url；中译 330 条，其中标 `zhRef: 'bili'` 的 133 条取自 B 站 Raidenxe《人物志：军士长莫罗》专栏，缺省标「中译待补」；由 scripts/collect_transcripts.js 生成，见 LICENSE-TRANSCRIPTS.md）
│  ├─ quotes.js          加载界面箴言全量（325 条：现行 308 + 旧版 Gist 独有 17；英文原句 + 本站中译，逐条比对 Gist）
│  ├─ en/*.js 英文覆盖层（8 个文件：codex / characters / updates / missions / zones / factions / classes（含 origins）/ scenes；9 类 249/249 条、549 段 sections 全译；结构与 sections 条数镜像中文，缺失自动回退中文；scripts/en_coverage.js 统计覆盖率）
│  ├─ updates.js         版本 / 剧情线 / 限时活动（按现实上线日期排序）
│  ├─ missions.js        任务（区域 + 目标类型 + 敌方势力）
│  └─ characters.js      人物（32 条）
├─ scripts/
│  ├─ collect_transcripts.js  抓取 Fandom 公开转录并生成 data/corpus/*.js（全量 NPC 台词）
│  ├─ gen_pinyin.py      重生成 pinyin.js（pip install pypinyin 后运行）
│  └─ validate.js        一键校验（node scripts/validate.js，有错退出码 1）
│  └─ build_freshness.js 过期待复核清单（node scripts/build_freshness.js，只作 warn，不挂 CI 与 validate）
├─ .github/workflows/validate.yml   推送时自动跑校验
├─ favicon.svg / robots.txt / sitemap.xml
├─ README.md
└─ .nojekyll
```

新增内容只加数据，不动渲染层。

## 十五个视图

| 视图 | 作用 | 路由 |
|---|---|---|
| 人物 | 卡片网格，按立场筛选（审判庭 / 混沌 / 中立） | `#/chars` |
| 剧情 | 纵向时间轴，按上线年份分组，按 `sort` 排序 | `#/story` |
| 任务 | 任务卡，带区域、敌方势力、所属版本 | `#/missions` |
| 区域 | 11 个区域，卡上显示任务数，点进去看本区任务与涉及版本 | `#/zones` |
| 势力 | 按立场分组，点进去看该势力人物与相关任务 | `#/factions` |
| 词条 | 敌人图鉴 + 术语表 + 机制术语，可按「敌人 / 术语 / 机制」筛选；敌人含硬直与压制 / 护甲与弱点 / 应对三段，机制术语写清怎么算、哪些词条吃它（数值为社区口径、待校核）；抽屉底部带「相关词条」互链 | `#/codex` |
| 职业 | 8 个可玩职业，含各自的可选性格档案 | `#/classes` |
| 构筑 | 27 张构筑卡（每职业 3–4 套：金级通用 + 金级漩涡 / Havoc / 试炼 / 远征特化；含 **Havoc 40 专项 8 张、8 职业各 1 套**），含点数分配、**加点理由 why（为什么这么点）**、机制数值表、**全 8 职业 1.14 完整树加点模拟器**（连续 / 前置 / 互斥组 / 30 点校验、取消防断链、悬停看节点详解、还原 / 清空）、社区参考、结构化配装 `kit`（型号 / 祝福 / 专长，型号可点进武器抽屉） | `#/builds` |
| 武器 | 武器库：全 140 把型号（含 1.14 见习修女 8 把新武器），按职业 / 近战远程 / 武器族筛选；卡片与抽屉显示可用职业与解锁等级、特殊攻击、闪避上限、伤害速查（6 类甲 × 4 命中类型）与祝福 / 专长池，「用于构筑」回链列出装备该型号的构筑卡 | `#/weapons` |
| 玩家 | 角色创建五段（家园世界 / 童年 / 成长 / 决定性时刻 / 罪名）+ 八职业性格总表 + 对话变量表 | `#/player` |
| 对话 | NPC 场景对话 8 类：舰上待机 / 任务简报 / 任务中插话 / 信任里程碑 / 限时活动与特殊模式 / 外部广播 / 死灵试炼 / 灵能室低语 | `#/dialogue` |
| 关系 | 以某个人物为中心的一度关系 SVG 图，点节点换中心（中心写入地址，可分享） | `#/relations`、`#/r/<id>` |
| 台词库 | 全量公开台词语料（任务转录 / 舰上闲聊 / 活动），按任务、说话人、关键词筛选与分页；逐条附来源页，缺中译标「中译待补」 | `#/corpus` |
| 箴言 | 加载界面箴言全量，可中英 / 编号检索 | `#/quotes` |
| 关于 | 收录口径、剧透分级、数据规范、路线 | `#/about` |
| 条目详情 | 右侧抽屉，可直接分享 | `#/c/<id>`、`#/u/<id>`、`#/m/<id>`、`#/z/<id>`、`#/x/<id>`、`#/j/<id>`、`#/b/<id>`、`#/w/<id>`、`#/o/<id>`、`#/s/<id>` |

`/` 或 `Ctrl+K` 聚焦搜索，`Esc` 关抽屉。搜索覆盖中文名、英文名、别名、标签、正文，以及**拼音**：全拼（`zuola` → 奥古斯汀·佐拉）和首字母（`agstzl`）都能命中。字典来自 `data/pinyin.js`，数据里出现新汉字后要重跑 `python scripts/gen_pinyin.py`（依赖 `pypinyin`）；多音字按常用读音处理，如「长」按 chang。

## 数据规范

完整字段在 `data/schema.js`，启动时 `validateDB()` 校验并在控制台打结果；命令行跑 `node scripts/validate.js`（有错退出码 1），英文覆盖再跑 `node scripts/en_coverage.js`（CI 两步都跑）。九类档案条目：`character` / `faction` / `zone` / `codex` / `class` / `origin` / `scene` / `update` / `mission`；构筑与武器另有两类：`weapon` / `tree` / `build`，以及武器库 `weaponLibrary` / `weaponDetails`。

校验器除了字段与 id 引用，还会比对：区域 `key` 与任务 `zone` 逐字一致、场景 `who` 与人物 `CHAR_DIALOGUE` 双向一致、每条台词必须有 `zh` 且 `scene` / `who` 存在、每条 `(who, scene)` 必须在 `CHAR_DIALOGUE` 有同场景条目且人物在场景 `who` 列表；并校验 325 条箴言的编号（现行 3 位数字 / 旧版 `L` + 2 位）、中英文齐全与 `legacy` 布尔，以及英文覆盖层的 id、`name/brief`、`sections` 条数与段落格式。构筑栏目另校验：weapon 槽位与可用职业、tree 节点 id/type/r,c 不重叠/edges 闭合、build 的 env/role 白名单、patch 真实、mechanics 条数与数字条数、points 合计、picked ⊆ 树节点且 `picked.length === Σspent.n`、setup 四格为 picked 内对应类型节点、refs 域名白名单、sources 含游戏内/补丁来源。

**人物**

```js
{
  id: 'zola',
  type: 'npc',                        // npc | boss | enemy-leader
  name: '奥古斯汀·佐拉',
  en: 'Explicator Orgustine Zola',
  camp: 'ordo',                       // ordo 审判庭 | chaos 混沌叛军 | civil 中立平民
  faction: 'inquisition',             // 必须是 factions.js 中的 id
  role: '刑讯者',
  badge: '审',
  status: 'active',                   // active | dead | escaped | missing | unknown
  firstSeen: { update: 'launch', date: '2022-11-30' },
  brief: '一句话定位',
  sections: [{ h: '登场', p: '……', s: 0 }],
  relations: [{ id: 'grendyl', label: '上级' }],
  missions: [], updates: ['launch'],
  sources: ['游戏内台词'], note: '口径备注（可选）', updated: '2026-12-14'
}
```

**版本（update）** — `date` 现实上线日期、`sort` 用 `YYYYMMDD` 数字、`patch` 版本号、`mode`（launch / major / event / class）。时间轴完全依赖 `sort`。

**任务（mission）** — 必须挂到存在的 `update`；`zone` 写区域（Chasm Terminus / Hourglass / Metalfab 36 / Throneside / The Torrent / The Carnival / Inter-Zone Void Sector Ω-12）；`obj` 写目标类型（strike / raid / assassination / disruption / investigation / repair / espionage / boss / prologue，未知写 `—`）；`enemies` 指向势力 id。

**势力（faction）** — `id / name / en / camp / badge / brief`，`parent` 指上级势力。

**区域（zone）** — `id / key / name / en / code / badge / brief / sections`。`key` 必须与 `missions.js` 里对应任务的 `zone` 字段**逐字一致**（含 `·` 与空格），校验器会逐条比对，防止改名时两处漂移。`code` 是官方区号，如 `Habzone HL-18-66`。

**词条（codex）** — `id / category / name / en / badge / brief / sections / sources / rel?`：

- `category: 'enemy'` 敌人图鉴，可带 `faction`。写识别特征与定位 + **三段机制**：`硬直与压制`（能否被打断、出招时的踉跄削减、是否免疫压制）、`护甲与弱点`（分部位护甲 / 弱点）、`应对`，v1.28 起再加第 4 段 `数值速查`（SR 踉跄抗性 / 基础削减 / 质量 Hit Mass / 轻中重爆四档阈值 / 出招覆盖 / 压制表 / 盾牌与虚空盾，口径为 kuli 社区拆包 1.14.x，随手写进该条 `note`）。**不写血量和武器伤害数值**——数值随补丁变动，写进来必然过期。
- `category: 'term'` 术语，写清「在这款游戏里指什么」，不是 40K 通用设定摘抄。
- `category: 'mech'` 机制术语（v1.27，17 条）：踉跄、冲击、踉跄池、眩晕、灵巧、劈裂、撕裂、脆弱、压制、弱点、韧性、护甲类型、推击、流血、处决、闪避、蓄力与重击。每条 4 段：是什么 / 怎么算 / 哪些词条吃它 / 易混与用法；机制数值为社区拆包与实测口径（随补丁变动），写进正文并在 `note` 标「待游戏内校核」。v1.28 起 16 条「怎么算」补入公式与典型数值（踉跄除数 / 减数口径、冲击公式、踉跄池入池比例、电击 DoT、弱点与暴击倍率分布、劈裂质量表、脆弱 16 层、压制通用表、韧性倍率、推击角度、流血曲线、闪避恢复、蓄力口径）。
- `rel` 相关词条 id 数组（可选）：抽屉底部渲染为「相关词条」互链，校验器检查目标存在、不自指、不重复。
- 三者都可挂 `updates` 指回版本。

**职业（class）** — `id / name / en / badge / role / added / brief / sections / sources`，以及 `personalities: [{ en, zh, brief? }]`。`added` 必须是 `updates.js` 里的版本 id；**职业条目只写背景与定位，不写天赋节点与数值**——天赋节点、机制、数值与树图全部放构筑栏，经 `builds.class` 反向互链。性格是可选语音档案，无官方描述的性格只写 `en` 与 `zh`。

**构筑（build）** — 建议层，补丁快照。`id / type:'build' / class / name / en / badge / role / env / cond? / rank? / mode / patch / checked / basis / weapons{melee,ranged} / kit{melee,ranged} / setup{keystone,ability,blitz,aura} / picked / points{total,spent[]} / brief / sections(5–6 段) / mechanics[] / why[] / refs[] / revs[] / sources / note / updated`（完整字段见 `data/schema.js`）。**共 27 张 = 每职业 3–4 套**（1 套金级通用 + 2 套特化 + 其中 H40 专项共 8 张、8 职业各 1 套；H40 卡带 `rank: "H40"`；老兵 / 狂信徒 / 巢都渣滓 H40 为新增，其余 5 职业由已有 Havoc 卡补标；27 张卡均为 30 / 30 点）。`kit` 为结构化配装（见下文「结构化配装」一节）。

- **新硬规则（2026-12 修订）**：原「数值不写（写进来必然过期）」改为「**数值可以写，但必须绑定补丁 + 逐条来源 + 过期降级**」。没有补丁号的数值不许进站；每个数值必须能找到来源。
- `patch` 与 `checked` 构成卡级补丁快照；取 `updates.js` 里 sort 最大且 patch ≠「—」的版本号为当前补丁，`patch !== 当前` 即整卡标「待复核」（琥珀提示条，数值表与树图仍可读，旧值不自动删）。`node scripts/build_freshness.js` 打出待复核清单（只作 warn）。
- `mechanics`：`[{ tag, k, v, src }]`，≥3 条、含阿拉伯数字 ≥2 条、每条带来源（游戏内描述 / 官方补丁说明优先；社区整理只作线索）；一条一值，正文不复述数字（只引条目名）。推算值标「理论推算」并给公式。
- `points`：`{ total, spent:[{k,n}] }`，`sum(n) ≤ total`；有树职业 `picked.length` 必须等于 `sum(n)`（每节点 1 点）。
- `why`：`[{ k, v }]`，≥3 条、每条的 `v` ≤ 110 字、合计 ≤ 520 字；逐条回答「为什么点这组节点 / 为什么不选替代」，在抽屉「加点理由（为什么这么点）」区块渲染（27 张卡都有，原有 8 张于扩卡时补齐）。
- `rank`：可选，仅 havoc 目标等级（格式 `H\d{1,2}`，须 `env` 含 `havoc`）；已给 8 张 H40 卡标 `rank: "H40"`——卡片与抽屉显示 H40 标签、搜索可命中 H40 / 浩劫，环境筛选「Havoc 终局」即这 8 张。
- `setup` 四格：填树内节点 id（须在 `picked` 内或为 `root`，类型对应：keystone→keystone、ability→ability|act、blitz→blitz|act、aura→aura|act|root）；27 张卡均已填真实节点 id。
- `refs`：社区参考 `[{ site, url, author, updated }]`，≥1 条、域名白名单；**只作学习与线索，不计入 `sources` 权威性，不摘抄正文**。`sources` 至少一条含「游戏内」或「补丁」。
- `revs`：`[{ patch, date, note }]` 追加不改写历史；改数值 = 升 patch + 追加 revs。
- 书写流程（第 0 步）：每职业读 ≥3 条社区构筑（跨 ≥2 站、≥1 中文，GamesLantern / Fextralife / r/DarkTide / Fatshark 论坛 / B站 / 补丁追踪），归纳流派原型 → 回游戏内描述与官方补丁复核数值 → 成文。社区 tier 榜不收录。

**武器（weapon）** — `id / name / en / slot: melee|ranged / family / marks[] / classes[] / badge / brief`。构筑栏命名的单一来源，**只收被构筑卡引用的武器**（当前 22 把）：`family` 为武器库家族 id、`marks[]` 为该武器在武器库里的型号 id、`classes[]` 为各型号可用职业并集，三者与武器库一一校验。构筑卡的 `weapons` 写武器词表 id；`kit.*.mark` 写 `marks[]` 里的具体型号 id。

**武器库（weapon-library / weapon-details）** — 全量型号的补丁快照，单独成视图；**构筑卡不复制武器库数值**，只通过 `kit.mark` 引用型号 id 作为配装指针（伤害表 / 祝福池数值仍只在武器库）。`window.WEAPON_LIBRARY = { meta, families[], weapons[] }`、`window.WEAPON_DETAILS = { meta, dmg{}, traits{}, perks{melee,ranged} }`（完整结构见 `data/schema.js` 的 `validateWeaponLibrary`）。

- **结构化配装 `kit`**（v1.24）：`kit: { melee, ranged }`，每槽 `{ mark, bless[2], perk[2] }`——`mark` ∈ 武器库 `weapons[].id` 且 ∈ 对应武器词条的 `marks[]`、槽位与职业相符；`bless` 取该型号所在祝福池 `WEAPON_DETAILS.traits[traitsKey||root]` 的 `k`，`perk` 取 `WEAPON_DETAILS.perks[slot]` 的 `k`，各 2 条不重复。`validateBuildKits`（`schema.js`，由 `scripts/validate.js` 在加载 `weapon-details.js` 后调用）逐条校验并输出「27 张卡 / 54 槽 / 祝福 108 条 / 专长 108 条；errors 0 / warns 0」。抽屉「配装推荐」区块渲染型号（链到 `#/w/<mark>`）与祝福 / 专长；武器抽屉「用于构筑」按 `kit.*.mark` 反查并回链 `#/b/<id>`（标槽位）。

- `weapons`：140 把全量型号（含 1.14 见习修女 8 把新武器）→ `{ id, name, en, slot: melee|ranged, family, familyZh, familyEn, tpl, root, classes[], unlocks{class: level}, dodge, special, brief, dmg, traitsKey }`；`families` 75 个武器族（`{ id, en, zh, slot, weapons[] }`）。`id` 为 kebab-case 型号 slug（如 `m35-magnacore-mk-ii-plasma-gun`）。
- `dmg`：伤害速查，132 把 × 6 类甲（无甲 / 感染 / 防弹甲 / 狂人 / 硬壳甲 / 不屈）× 4 命中类型（躯干 / 弱点 / 暴击 / 暴击弱点），每个数值区间 `v` 48 个数（`(命中*6+护甲)*2` 为低值、`+1` 为高值）；见习修女 8 把新武器暂无伤害表，界面显示占位说明，不编造。
- `traits`：祝福池（724 条，按 `traitsKey` 取），`[{ k, en, v }]`，`v` 为 T4 计算值；`perks`：通用专长池 36 条（远程 17 / 近战 19）。
- `meta`：`patch: '1.14.0'`、`checked`、`basis: 'theory'`（建议/参考层，**全部待实测校核**）、`sources`、`note`（口径与已知缺口）。数据来自社区公开整理（游戏 1.14.2/1.14.3 解包归档的解锁表与特性计算值、Darktide_Weapons_Database 1.13.4 伤害表、bloxodes 武器页、Enhanced Descriptions 模组中文名参考），不截游戏界面；`weapon-library.js` 随页面加载，`weapon-details.js` 首次打开武器抽屉时懒加载。
- 两个文件是**生成物**（整理管线的产出，脚本一次性使用、未入库），不要手改；源与口径以 `meta` 为准。

**天赋树（tree）** — `window.TREES[class] = { class, patch, checked, maxPoints, descSrc, groups, nodes[], edges[], note }`；节点 `{ id, name, en, type: root|minor|notable|ability|blitz|aura|keystone|act, x, y, eg?, req?, verified, desc }`。**全 8 职业 1.14 完整树**（696 节点：老兵 77 / 狂信徒 83 / 灵能者 82 / 欧格林 87 / 仲裁官 87 / 巢都渣滓 80 / 护教军 98 / 见习修女 102）。

- 每职业一棵树，本站自绘内联 SVG（`treeSvg`）+ **加点模拟器**（`simToggle`）：点节点加点 / 再点取消，实时显示已选 / 总点数 / 剩余与「较推荐 +a −r」，本次新增节点描绿边加绿色 + 角标；按真实树规则校验——**新加点必须与已点亮节点相邻（连线相接）、满足 `req` 全部前置、互斥组 `eg` 不超上限（能力 / 闪击 / 光环 / 基石各 1，修女信仰之举 2）、不超过 30 点**；取消节点时若下游仍依赖（断开连通或缺少前置）则拦截并列出依赖节点；「还原推荐」回到卡片的 `picked`，「清空」归零（起点 root 始终激活、不占点）。改动只存在内存试算态，不写回 `picked`、不改数据。悬停节点（触屏走点击）或键盘聚焦弹出浮层详解：类型、中英文名、层数、选中状态、`desc` 机制摘要、互斥组 / 前置规则与匹配到的 `mechanics` 条目；下方固定面板 `nodeinfo` 同步显示最近点击节点。
- `x / y` 直接使用社区 1.14 树数据的源坐标（连续值，不是本站示意排版）；`edges` 为无向连线；所有节点校验与 `root` 连通。`desc` 机制摘要（≤180 字）、`eg`、`req`、`groups`、`descSrc` 来源见字段注释；中文名与摘要为本站暂译 / 编译，待对照游戏内中文与界面逐条校核。
- 无位图、无 base64、无外链图片；`<details>` 提供文字版已选清单。
- 树也随补丁冻结（`patch` + `checked`）；节点名或结构变更时改树、升 patch、追加构筑卡 `revs`。
- `verified:false` 只画「待核」占位、不显示名称，且不得被 `picked` 引用；补丁删改节点时校验器用 `picked ⊆ 树节点` 即刻报错，不会静默画错。
- 构筑卡 `picked` 必须满足与模拟器相同的合法性（与 root 连通、`req` 齐全、互斥组不超限、数量等于 `points.spent` 合计），校验器逐张复核；27 张卡现均按 1.14 真实树 30 / 30 点（老兵 / 狂信徒两张种子卡于 v1.24 补满，`picked` 与 `points.spent` 同步）。
- 已知待核（写在树 `note`）：狂信徒源数据中环绕「至死不渝」的三个同名 keystone_mod（本站标「至死不渝·改甲 / 改乙」）；护教军 `Auto-Repair Doctrines` 与狂信徒「近战伤害强化」在源数据里各有重复条目，均保留；欧格林卡面旧称「Big Box of Hurt」对应树内闪击 `Bombs Away!`。

**玩家背景（origin）** — `id / stage / name / en / brief / sections / sources`，可选 `applies`（与家园世界联动的阶段才填）。`stage` 取 `homeworld / childhood / growing-up / defining-moment / sentence`，阶段中文名、顺序与**待核备注**放在 `origins.js` 的 `ORIGIN_STAGES` 与 `ORIGIN_STAGE_NOTES`。

- 官方从未公布完整背景选项池：**只收能核到的项**；只有社区线索的候选项写进 `ORIGIN_STAGE_NOTES`，不入库。
- 四段背景不改变数值——这是口径底线。真正决定语音与互动的是「职业 + 性格」；「出身决定台词」属二手说法，只能进 `note`。
- 中文性格名是通行译法，官方中文未统一；护教军四性格英文名来自社区维基，已在 `note` 标注。

**NPC 场景对话（scene）** — `id / name / en / badge / brief / sections / who / sources`，八类场景：`hub` 舰上待机、`briefing` 任务简报、`in-mission` 任务中插话、`trust` 信任里程碑、`event` 限时活动与特殊模式、`vox` 外部广播（Wyrmwood 传输 / Tertium Vox，不算舰上 NPC 台词）、`mortis` 死灵试炼、`psykhanium` 灵能室低语。

- 人物侧的对话要点不写在 `characters.js`，而是集中在 `dialogue.js` 的 `CHAR_DIALOGUE`（`{ 人物id: [{ scene, note }] }`），启动时并入 `characters[].dialogue`；没有已核实台词的人物写进 `CHAR_DIALOGUE_NOTES` 说明原因（沃尔弗、双胞胎、卡里布、博罗维奇、伊尼戈）。
- **台词库口径（两种形态）**：`data/lines.js`（307 条）是精编台词，只写「场景 → 要点」+ 短引，进场景与人物抽屉；`data/corpus/`（3666 条）是公开转录全量语料，逐条附 Fandom 来源页链接，进「台词库」视图。只收公开转录的 NPC 台词，**不含玩家角色台词，不解包游戏文件**；任务页的玩家性格台词表不收取。
- **台词原文（lines.js）**：`window.LINES = [{ scene, who, zh, text, ref? }]`，英文原句只从公开转录（Fandom/BreezeWiki 的 Vox Chatter 段、任务台词页、Fatshark 论坛转录帖）摘取，保留转录中的拼写与标点（含 `[Sotto]`、`...`），不改写；`zh` 为中文译文——标 `ref: 'bili'` 的取自 B 站 UP 主 Raidenxe（Raidenxex1）《人物志：军士长莫罗》专栏（视作游戏内中文字幕的公开整理，个别术语按全站统一名归一，如 Krall→克拉尔、流放者→废弃者），其余为本站译；`ref` 缺省即本站译。全量语料里对应字段叫 `zhRef`（同为 `'bili'`）。不补残句、不改原意。界面以中译为主、英文原句作小字对照。
- **专名口径**：全站专名以官方中译为准——哀星号（Mourningstar）、特提恩（Tertium）、亚托玛（Atoma）、哈米吉多顿（Armageddon）、废弃者（Rejects）、海德昂（Hadron）、哈洛薇特（Hallowette）、马佐齐（Masozi）、莫比亚（Moebian）、沙漏区（Hourglass）、苦艾（Wyrmwood，成员称苦艾特工）；Explicator 作「刑讯者」（Interrogator 仍作「拷问官」）；旧称（悲悼星号、特提乌姆、阿托玛、阿玛吉顿、弃儿、哈德隆、马索齐、莫比安、沙漏港、怀姆伍德、阐释官）保留在相关条目的 `aliases` 里供搜索命中。

**关系视图**不单独存数据，直接从 `characters.js` 的 `relations` 双向推导：中心人物指向别人用他的 `relations`，指向中心的人由全库反查得到。所以补一条 `relations` 两端的关系图同时生效，不用双写。

### 硬规则

1. `id` 全局唯一、kebab-case；中文名与英文名并列。
2. 引用必须闭合：`faction`、`update`、`missions`、`keyFigures`、`relations` 指向的 id 必须真实存在，校验红字不修完不算收录完成。
3. 条目剧透等级由各段 `s` 推导，不手填。
4. 每个条目最多 3 条 `sources`，按权威度降序。

## 两条时间线，不要混用

| 时间线 | 用法 |
|---|---|
| 现实时间线 | 版本按上线日期排（2022-11-30 本体 → 2026-12-07 见习修女职业），剧情页与时间轴用这条 |
| 游戏内时间 | 官方未给出可用精确年份，**本站不填写、不推断**；涉及年份写「版本」而非「某年」 |

## 收录口径

| 优先级 | 信源 | 用法 |
|---|---|---|
| 1 | Fatshark 官方公告、补丁说明、游戏内台词与简报 | 基准事实 |
| 2 | 官方美术/关卡设计日志、开发者直播 | 补充细节 |
| 3 | Wiki（Lexicanum / Fandom） | 只作线索，须回落到 1 才能定稿 |
| 社区 | 玩家社区（GamesLantern / Fextralife / r/DarkTide / 官方论坛 / B站专栏 / 补丁追踪站 / GitHub 公开整理） | **构筑栏与武器库专用**：学习机制、归纳流派、术语对照与检索线索；构筑卡数值必须回落到游戏内描述或官方补丁，链接进 `refs`（只作线索，不计入 `sources` 权威性），不摘抄正文；武器库为社区公开数据汇总的快照（`basis: theory`、全部待实测校核，来源列在 `meta.sources`） |
| — | 视频解说、论坛转述 | 不作数值与事实信源 |

- 译名优先官方中文，缺失时用通行译名并在 `note` 标注。
- 未确认的传闻写进 `note`，不进正文。例：沃尔弗记为 `escaped`（官方未确认死亡），不写「已击杀」。
- 游戏机制不冒充剧情：卡纳克双胞胎的 Boss 可重复挑战，剧情状态仍为已死亡。
- 敌人词条不写数值：血量、伤害、射程随补丁变动，写进来必然过期，只保留识别特征与定位。
- **构筑栏数值例外（2026-12 修订）**：构筑 = 建议层 + 补丁快照，机制与数值全写，但必须绑定补丁（`patch`）与逐条来源（`src`），补丁前进即整卡标「待复核」；既有 9 类档案条目仍按原规则不补数值。武器库同属补丁快照（`meta.patch` + `checked` + `basis: theory`），数值标明来源层级与缺口（修女新武器暂无伤害表）。
- **图形口径（2026-12 修订）**：站点「无图片」改为「**无位图，允许自绘 SVG**」——不嵌游戏截图 / 社区图片 / 位图 / base64；天赋树由本站数据现场生成内联 SVG（v1.22 起为全 8 职业 1.14 完整树，坐标与连线取自社区 1.14 树数据，仍待对照游戏界面逐条校核，口径以 `trees.js` 的 `note` 为准）。
- 玩家背景不改变数值：真正影响语音与互动的是「职业 + 性格」；「出身决定台词」属二手口径，只进 `note`。
- 台词原文只收公开转录的英文原句，不改写拼写、不补全残缺行（转录里 `line 3` 这类占位不收）；中译忠实原句，不添油加醋。
- 口径有分歧时并列说明，不擅自选边。例：部分 Wiki 同时把兰尼克与佐拉写作「second-in-command」，本站表述为「核心副手」。

## 剧透分级

| 等级 | 内容 | 默认 |
|---|---|---|
| 0 | 身份、所属、登场版本、系统设定 | 始终显示 |
| 1 | 主线转折（沃尔弗的去向、双胞胎的下场、舰上内鬼） | 标准模式显示 |
| 2 | 更新剧情细节、Boss 战与结局描写 | 遮挡，点击展开 |

顶栏可切「全遮挡 / 标准 / 全开」，选择记在 `localStorage`。

## 版本路线

- **v0.1（已完成）** 框架 + 启动校验 + 五视图
- **v0.3（已完成）** 舰上配角 5 人（卡里布、克拉尔、普莱恩、博罗维奇、伊尼戈）+ 2026 职业缺口（Skitarii、见习修女）
- **v0.5（已完成）** 任务库全量 24 条 + 区域视图 10 个区域，区域与任务双向互链
- **v0.8（已完成）** 敌人图鉴 13 条（Dreg / Scab 派系差异、精英与 Boss）+ 术语表 9 条
- **v1.0（已完成）** 八职业背景线 + 以人为中心的关系图（SVG，无图片）+ 拼音搜索（全拼 / 首字母）
- **v1.1（已完成）** 玩家角色线：四段背景与罪名 21 项（家园世界 8 / 童年 4 / 成长 4 / 决定性时刻 4 / 罪名 1）+ 八职业 27 个性格档案 + 性格 / 队内对话 / 任务修正 3 条词条
- **v1.2（已完成）** NPC 场景对话：6 类触发场景（含外部广播）+ 12 位人物的场景 → 要点、5 位写明无台词原因
- **v1.3（已完成）** 台词原文：从公开转录摘录 81 条英文原句（舰上待机 64 / 任务简报 4 / 任务中插话 6 / 信任里程碑 6 / 限时活动 1），按人物 × 场景挂进抽屉
- **v1.4（已完成）** 台词中译：81 条逐条译为中文，统一 40K 用语，界面中译为主、英文为辅
- **v1.5（已完成）** 官方中译对齐：全站专名切换为官方中译（旧称进 aliases），32 条台词中译改用 B 站《人物志：军士长莫罗》整理并标 `ref`
- **v1.6（已完成）** 补齐：5 位 NPC（哈洛薇特 / 杜坎 / 凯克斯 / 佐林 / 德拉戈）+ 3 个势力（第 53 团 / 法务部仲裁官 / 卡特尔）+ 任务「无人之境行动」与区域「康索拉之愚」+ 5 条机制词条（信任等级 / 难度等级 / 祝福与专长 / 死灵试炼 / 远征）+ 待核收口 + `scripts/validate.js` + 深色主题 + 移动端 + favicon / robots / meta
- **v1.7（已完成）** 剧情补完：褴褛王 / 沃滕 / 玛拉·文奇 / 罗丁与琳达分列 + 腐朽先知身份（= 罗丁·卡纳克，官方开发者日志）+ 剧情弧 6 条 + 世界观词条 10 条 + 废弃者流言 + 混沌孽生 + 早期版本 6 条 + 双胞胎台词 6 条
- **v1.8（已完成）** 活动与补漏：限时活动 10 条进时间轴 + 外部广播台词 5 条 + 词条 6 条（帝皇 / 泰伦虫族与基因窃取者 / 欧格林与亚人 / 莫比亚第 21 团 / 莫比亚钢 / 掠天者）+ 任务「钢铁疾驰」（Rolling Steel，并入无人之境战役第一章）+ 远征词条补 Deadside 与 Tech-Remnants
- **v1.9（已完成）** 补完：2025 年 10 条限时活动 + Cry Havoc! + 敌人图鉴 10 条 + 圣梅塞利纳 / 水帮 / 战役与特别行动 3 条 + 9 个性格简述 + 台词搜索 + 中 / EN 界面外壳切换 + GitHub Actions 校验
- **v1.10（已完成）** 清尾：活动/版本待核清零 + 上级修女 / 势力 3 / 死境荒野区域 / 4 条出身 / 15 条台词 + sitemap 与 canonical + 推送上线
- **v1.11（已完成）** 操作界面优化：吸顶导航、跨栏目搜索命中、搜索清空（Esc）、抽屉复制链接、回到顶部、焦点环与焦点归还、减弱动效适配
- **v1.12（已完成）** 去现实年份口径：摘要与正文改为宇宙内口径 / 事件名叙述，现实日期只留版本时间轴与首见版本
- **v1.13（已完成）** 死灵试炼与灵能室：场景「死灵试炼」「灵能室低语」+ 词条「记忆回声」+ 37 条台词（塞弗妮传言 29、布拉姆斯×塞弗妮 8）
- **v1.14（已完成）** 社群采集：Fandom 任务转录 54 条入台词库（熔炉复合体 15 / 德雷科 24 / 档案馆 7 / 排空库 4 / 隘口站 4）+ 词条「亚空间回响」「加载界面箴言」「加长版对话」；台词 165→219
- **v1.15（已完成）** 社群采集第二批：Fandom 任务转录 35 条（钢铁疾驰 19 / 货运场 16）→ 台词 254；亚空间回响语录扩为 6 组；加载箴言精选 31 条
- **v1.16（已完成）** 采集收尾：黑暗圣餐 18 条 + 隘口站 24 条（去重后 294 条）→ 4 位回响人物入档（赫尔玛格 / 戈顿 / 马格森 / 吉伦）+ 势力「第六团忠诚派」；加载箴言 62 条
- **v1.17（已完成）** 加载界面箴言全量：新增「箴言」栏目，325 条（现行 308 + 旧版独有 17）英文 + 中译，中英 / 编号检索
- **v1.18（已完成）** 英文覆盖层 Phase 1：`data/en/codex.js` 词条 65/65 全译；`applyLang()` 覆盖 + 回退；词条页 / 抽屉标签英化；`?lang=en` 直达；`scripts/en_coverage.js` 覆盖率 65/229 = 28.4%
- **v1.19（已完成）** 英文覆盖层 Phase 2：其余 8 类数据全译（229/229、370 段 sections）+ 11 个视图与卡片 / 抽屉 UI 模板英化 + 关于页英文版；词条 20 条 note 英译；校验器纳入 quotes 与 EN 层、CI 加跑 `en_coverage.js`；口径对齐（正文去现实日期移入 note、台词挂接、注释与 README）；补 LICENSE、关系中心路由、sitemap、noscript 与 pinyin 重跑；活动场景补录 13 条真实台词（剧场一日 6 / 不退的尸潮 7，Fandom 活动页）
- **v1.20（已完成）** 台词库 Phase 1：新增 `scripts/collect_transcripts.js` 从 Fandom 公开转录采集全量 NPC 台词进 `data/corpus/`（3666 条：23 个任务页 3151 / 人物页 Vox Chatter 438 / 活动页 77，含 Herald of Admonition 64 条）；新增「台词库」视图（`#/corpus`，懒加载、任务/说话人/关键词筛选、50 条分页、逐条来源页链接）；语料校验接入 `validate.js`；新增 `LICENSE-TRANSCRIPTS.md`（英文原文 CC BY-SA 3.0、中译 CC BY-NC-SA 4.0）；已有中译 258 条，其余标注「中译待补」
- **v1.20 补录（已完成）** 台词库中译对齐 B 站现成译文：抓取 B 站 UP 主 Raidenxe（Raidenxex1，mid 7993761）《人物志：军士长莫罗》专栏（cv41581266），与 Fandom "Sergeant Major Morrow" 页 Vox Chatter 分节逐条对齐（杜坎 14 / 海德昂 10 / 哈洛薇特 35 / 马佐齐 10 / 梅尔克 12 / 凯克斯 8 / 兰尼克 32 / 塞福尼 2，共 123 条）；新增中译 72 条（另 51 条原有），hub 中译 111→183，全量 258→330；语料新增 `zhRef` 字段，台词库逐条标「中译：B站整理」；`collect_transcripts.js` 重跑保留语料既有中译与 `zhRef`；Zola 小节 13 条专栏未译、杜坎余 17 条与兰尼克余 3 条专栏略过，仍待译
- **v1.20 勘误（已完成）** 赫斯提亚·普莱恩（Prine）条目职能补正：她是哀星号赎罪圣所（Shrine Penitentax）的圣梅塞利纳修女，负责记录废弃者的苦修（Penance）与成就、发放苦修奖励与「赫斯提亚的祝福」；改为「身份 / 赎罪圣所 / 在任务中」3 段并同步英文覆盖（sections 370→372），删除旧注「职能细节待核」
- **v1.20 人物补录（已完成）** 普莱恩（Prine）事迹补全：`data/characters.js` 由 3 段扩为 6 段（身份补官方短篇《Into the Shadows》来途；在任务中补 Hab Dreyko、Enclavum Baross 表现；新增「斩首远征与赎罪日」「受诅咒的深处」「身份与动机」），关系 1→9 条（兰尼克 / 梅尔克 / 佐拉 / 布拉姆斯 / 哈洛薇特 / 布鲁特 / 褴褛王 / 上级修女，关联人物同步反向关系），相关任务 0→4、相关版本 1→6；布拉姆斯、哈洛薇特、布鲁特各补「受诅咒的深处」段；新增三关战役任务条目 Noble Prerogative（贵族特权）/ Lords and Lies（领主与谎言）/ Honour among Thieves（盗亦有道），`depths-of-the-damned` 补战役段与关联任务、补丁号勘误 1.12.x→1.13.0、关键人物补普莱恩 / 梅尔克 / 褴褛王；英文层同步（232/232、385 段 sections）；战役细节按社区整理标注待核，毒茶口径为「布拉姆斯下毒、哈洛薇特掩盖、普莱恩受益」
- **v1.22 H40 专项（已完成，同日）** Havoc 40 全职业推荐：新增 3 张 H40 卡——老兵（动力剑 & 等离子枪 · 战吼标记：战吼 + 职责与荣耀 + 焦点目标三件套 + 克拉克回雷 / 手雷改装 / 战地改装 + 灵活交战）、狂信徒（战斗匕首 · 咏唱殉道：开祷 + 教宗召唤 + 死亡祈召 / 灾祸 + 殉道三强化）、巢都渣滓（破片自动手枪 · 兴奋剂支援：兴奋剂补给 + 熟练部署 / 诡雷 + 化学依赖四件套 + 涂层武器 / 剧毒菌株 / 定向毒素 / 毒素新生 + 化学手雷）；均 30 点、picked 按树规则生成并校验，含武器搭配、数值速查（每条带来源）与 why 加点理由；原有 5 张 Havoc 卡（灵能者 / 欧格林 / 仲裁官 / 护教军 / 见习修女）补 `rank: "H40"`（灵能者卡名统一为 Havoc 40 控场）→ 构筑卡 24 → 27、8 职业各 1 套 H40；index.html 卡片 / 抽屉加 H40 标签，搜索纳入 `rank` 与 `why`，别名加 浩劫 / 浩劫40；README / 关于页同步
- **v1.22 扩卡（已完成，同日）** 每职业 3 套天赋推荐（构筑卡 8 → 24）：每职业保留 1 套金级通用，新增 2 套特化（老兵：等离子渗透狙杀 / 电击锤处刑者清潮；狂信徒：动力剑炽热暴击 / 战斗匕首遮蔽之域；灵能者：念力护盾 Havoc 控场 / 战斗匕首凝视近战；欧格林：不知疼痛嘲讽守护 / 轰鸣者抵近弹幕；仲裁官：处决令标记 / 伏特地雷孤狼突进；巢都渣滓：肾上腺素暴怒狂战 / 化学手雷毒伤游击；护教军：能量过载 Havoc / 红线电容弦爪近战；见习修女：圣髑盾祷守护 / 神皇信标鞭笞）；新增 `why[]`「加点理由」（≥3 条，逐条讲为什么点 / 为什么不选替代，抽屉渲染）；`picked` 按树规则（相邻 / 前置 / 互斥组 / 30 点）逐卡重生成并用校验器复核；原有 8 张卡的 `picked` 一并按文案重排（修正此前随机填充导致「文案提到但未点选」的偏差），旧卡补 `why`、灵能者 / 狂信徒等速查与正文同步；补 `孤狼` 归入 dog_1（与释放凶性 / 上啊！互斥，待游戏内核），`至死不渝` 确认为树中层独立节点（不加互斥组）；schema 校验 `why`（≥3 条、每条 ≤110 字、合计 ≤520 字）
- **v1.30（当前）** 站名与定位更新：站点由「暗潮档案 · 特提恩人物与剧情」更名为「**暗潮百科 · 战锤 40K：暗潮中文资料站**」（英文 Darktide Encyclopedia）；页首 h1、副标题、`<title>`、OG 标签（`og:site_name` / `og:title` / `og:description`）、description、动态标题（`updateMeta` 兜底前缀「档案 / Archive」→「百科 / Encyclopedia」）、关于页「这是什么」中英文段与 README 标题 / 简介同步；只改文案与元数据，不动数据与交互
- **v1.29（已完成）** 移动端窄屏修复（只改 `index.html` 样式，不动数据与交互）：关于页「口径」等表格被长串 `code`（如 `node scripts/build_freshness.js`）撑宽到约 384 px，320–390 px 视口下整页横向溢出约 10 px；`</style>` 前新增 v1.29 样式块——`.about td` 允许 `overflow-wrap:break-word`、`.about code` 允许任意断行，≤720 px 时表头取消 `nowrap`、单元格允许任意断行并收紧内边距与字号。回归：320 / 360 / 390 / 768 / 1440 px × 中英文 × 全部视图无横向溢出，控制台 0 错
- **v1.28（已完成）** 词条与敌人数值补全（只采公开社区数据与官方补丁，不解包游戏文件）：`data/codex.js` 与 `data/en/codex.js` 同步——16 条机制术语「怎么算」重写（踉跄 SR 作除数 / BSR 作减数 / 逆转计数 / 积累系数 / 已踉跄质量 ×90·75·50%；冲击公式；踉跄池约 50% 入池、Boss 无池；电击 DoT 8 秒 / 3 秒 · 8 点基础伤害 · 7 类甲修正；手雷 1.5 秒引信 · 8 m 半径 · 15 m 压制；灵巧 / 弱点按武器库 132 把统计 1.00–2.90、中位 1.49；劈裂有效公式 + 质量表；撕裂与脆弱统一为 16 层 × 2.5% ≈ +40%；压制通用表 + 9 类可压制名单 + 收割者免疫 2.75–3.25 秒；对韧倍率；虚空盾；推击 Push Cost 与 198°/162° 角度体系；流血 0.5 秒一跳 / 16 层 / 16 层 175 的非线性曲线 / 甲修正 / 穿透盾；闪避约 1 秒回满 / 滑铲；蓄力 +30% 伤害与冲击 / 不被打断 +15% 减伤 / 移速惩罚 −100%）；24 条敌人各补第 5 段「数值速查」并追加 `note` 口径（不写血量与武器伤害）；修正 4 处口径冲突（踉跄乘除、狂怒者 51/71→20/50、撕裂 8 层→脆弱 16 层、变异体 SR 2000）与盾卫 / 腐朽先知 / 纳垢之兽 / 连长 / 压制名单等错误陈述；各条 `sources` 追加 kuli 指南与官方阴森协议补丁；英文覆盖 249/249、549 段 sections（新增 24 段 Numbers at a glance）；关于页中英口径 / 路线 / 变更记录 / `.updated`、副标题 v1.28 与 README 同步
- **v1.27（已完成）** 机制术语与敌人机制资料：`data/codex.js` 词条 65→82——新增第 4 类机制术语（`category: 'mech'`，17 条：踉跄 / 冲击 / 踉跄池 / 眩晕 / 灵巧 / 劈裂 / 撕裂 / 脆弱 / 压制 / 弱点 / 韧性 / 护甲类型 / 推击 / 流血 / 处决 / 闪避 / 蓄力与重击），每条 4 段（是什么 / 怎么算 / 哪些词条吃它 / 易混与用法），机制数值为社区拆包与实测口径（kuli《Enemy Stats & Mechanics》Steam 指南、Clem 社区测试整理、GamesLantern），随补丁变动并在 `note` 标待游戏内校核；24 条敌人词条各补 3 段（硬直与压制 / 护甲与弱点 / 应对），写明能否被踉跄打断、出招时的踉跄削减、是否免疫压制、分部位护甲与弱点、应对手段（Crusher 头部护甲两处口径冲突标待核）；新增可选 `rel` 字段与抽屉「相关词条」互链（`data/schema.js` 扩 category 白名单并校验 `rel` 存在 / 不自指 / 不重复）；`index.html` 词条页增第 4 个筛选 chip「机制」与计数、卡片 / 抽屉类别徽标（金色标）、关于页中英口径与 v1.27 版本路线 / 变更记录 / `.updated`、副标题升 v1.27；`data/en/codex.js` 同步（249/249、549 段 sections、结构错误 0）；重跑 `scripts/gen_pinyin.py`；README 同步
- **v1.26（已完成）** 战锤 40K 风格重塑（不改数据口径、不改交互逻辑，只改 `index.html` 样式 / 内联 SVG 配色、`favicon.svg` 与 README）：`<style>` 内旧蓝系色值整体替换为「帝国档案纸」——浅色 `:root` 改羊皮纸 `--bg:#e8e1cd` / `--card:#f8f3e5`、墨色 `--ink:#1c1812`、血红 `--brand:#8c1c13` / `--brand2:#b3261a`、黄铜 `--gold:#7a5a17`，深色改烟黑 `--bg:#0f0d0a` / `--card:#191611` / 暗金 `--brand:#d9b45a` 并同步各深色覆盖；末尾追加 v1.26 样式块：`::selection`、纸面细纤维底、顶部黑金警戒带（`.rule` 斜纹 + 血红底线）、标题 / 小节衬线字（离线字体栈，不引外链）、血红火漆站徽 + 黄铜细边、导航黄铜下划、chip 盖印态、卡片受光 + 右上黄铜角饰、时间轴黄铜轨道、关于页血红表头、提示条血红双线、抽屉标题黄铜细线、目录黄铜左边条；JS / 内联 SVG 硬编码色改主题变量或新色（`CAMP_COLOR` → 血红 / 橄榄 / 青，`relSvg()` 节点 / 连线 / 文字用 `var(--card)` / `var(--line)` / `var(--ink)` / `var(--brand)`，`treeSvg()` 说明文字 `var(--sub)`、新增角标改墨绿）；`favicon.svg` 改血红底 + 黄铜框 `DT`，`theme-color` 改 `#8c1c13`；关于页版本路线 / 变更记录 / `.updated` 与中英副标题同步到 v1.26
- **v1.25（已完成）** 交互与视觉打磨（不改数据口径，只改 `index.html` 样式 / 交互与 `README.md`）：新增 v1.25 样式块（浅色为主、深色同步覆盖）——顶部浅蓝渐变、导航 hover / 选中底、卡片悬停上浮与按压回落、`.bsec h4` / `.sec h4` 左侧品牌竖标、机制表与关于页表格斑马纹、抽屉顶部 3px 品牌条与细滚动条、`.empty` 空状态卡片、回到顶部悬停、移动端 chip / 导航 / 目录按钮可点区域加大；构筑卡卡片在摘要与标签之间新增近战 / 远程型号行（`.wline`，型号取 `kit.mark`，回退构筑词表）；构筑三轴筛选 chip 加计数角标（`.cn`，按当前关键词过滤后的池计数）并在任一筛选非「全部」时出现「重置筛选」（`.chip.reset` + `data-bfreset`，不动模拟器的 `data-breset` / `data-bclear`）；武器视图职业 / 槽位 chip 加计数与「重置筛选」（`data-wfreset`，同时清空武器族下拉）；人物立场 / 词条分类 chip 带计数；关于页中文 9 节 / 英文 7 节加 `id` 与顶部 `.toc` 页内目录（`data-toc` 平滑滚动，尊重「减弱动效」，`scroll-margin-top` 避开吸顶导航）；全站搜索无命中时顶部显示 `.nohit` 提示（试试拼音 / 英文 / Esc 清空，台词库视图除外）；抽屉加 `role="dialog" aria-modal="true" tabindex="-1"` 并在打开后 `focus({preventScroll:true})`、关闭仍归还焦点；搜索框 `role="search"` 与 `aria-label`；中英副标题、关于页版本路线 / 变更记录 / `.updated` 同步 v1.25
- **v1.24（已完成）** 构筑 × 武器库打通（按全项目审计报告 P0 / P1 / P2 全部修复）：27 张构筑卡补结构化配装 `kit`（每卡 `melee` / `ranged` 各 `{ mark, bless[2], perk[2] }`，`mark` 为武器库型号 id，祝福 / 专长名取该型号祝福池与槽位专长池的 `k`）；`data/weapons.js` 词表 16 → 22 条（只留被构筑引用的武器，`family` / `marks` / `classes` 与武器库对齐，无死条目）；`schema.js` 加词表校验与 `validateBuildKits`（`scripts/validate.js` 输出「27 张卡 / 54 槽 / 祝福 108 条 / 专长 108 条；errors 0 / warns 0」）；构筑抽屉新增「配装推荐（型号 / 祝福 / 专长）」区块（型号链到 `#/w/<mark>`），武器抽屉底部新增「用于构筑」回链（`#/b/<id>`，标槽位），`wname` 兼容武器库型号名，搜索纳入 `kit` 型号 / 祝福 / 专长；审计修复：两张低点卡补满 30 点（老兵动力剑卡：职责与荣耀 / 神射手 / 近距击杀区 / 掷弹兵；狂信徒开膛剑卡：灾祸 / 坚忍信仰 / 恢复信仰 / 狂徒 / 我不倒下）、狂信徒「动力剑 · 炽热暴击」更名「圣物剑 · 金级漩涡 炽热暴击」并重写与殉道矛盾的文案与 why、护教军红线电容卡改电流步枪并修错述、欧格林弹幕卡改动力锤、仲裁官孤狼卡改处决者霰弹枪并澄清机械獒系 3 点、巢都渣滓秃鹫卡改毒针手枪、见习修女信标卡改手持喷火器、3 处陈旧祝福 / 专长名改池内规范、渣滓肾上腺素卡分线名去空格；每卡 `revs` 追加 v1.24 条目；`scripts/build_freshness.js` 陈旧文案清理；README / 关于页（中英）/ 副标题同步
- **v1.23（已完成）** 全量武器库：新增「武器」视图（`#/weapons`、`#/w/<id>`，视图 14→15）；`data/weapon-library.js`（140 把全量型号 / 75 家族 / 职业解锁等级 / 闪避上限 / 特殊攻击）与 `data/weapon-details.js`（懒加载：132 把伤害表 × 6 类甲 × 4 命中类型、祝福池 724 条 T4、通用专长池 36 条）；筛选（职业 / 近战远程 / 武器族）、抽屉 6 个版块（基础信息 / 特殊攻击 / 伤害速查 / 祝福池 / 通用专长池 / 来源与口径）、全站搜索纳入武器、拼音字典重跑；`schema.js` + `validate.js` 增加武器库校验（`[wl]`）；README / 关于页同步。原计划「节点中文名与机制对照游戏内逐条校核」顺延为 v1.24
- **v1.22（已完成）** 全 8 职业 1.14 完整天赋树 + 规则模拟器：`data/trees.js` 由示意栅格改为**全 8 职业 1.14 完整树**（696 节点 / 1223 条连线；老兵 77 / 狂信徒 83 / 灵能者 82 / 欧格林 87 / 仲裁官 87 / 巢都渣滓 80 / 护教军 98 / 见习修女 102），节点使用源坐标 `x,y`、新增 `eg`（互斥组）/`req`（全部前置）/`groups`/`maxPoints`，每节点中文名（暂译）与机制摘要 `desc`（编译自社区 1.14 树数据，树级 `descSrc` 记来源；待游戏内校核）；`treeSvg` 改为连续坐标排版（宽约 1000–1600px、1:1 文本、容器横向滚动）；模拟器升级为真实规则：**加点须与已点亮节点相邻、`req` 前置齐全、互斥组不超限（能力/闪击/光环/基石各 1，修女信仰之举 2）、≤30 点；取消时若下游仍依赖（断链或缺前置）拦截并列出节点；root 起点默认激活不占点**；悬停 / 聚焦浮层新增互斥组与前置说明；`schema.js` 校验新树结构（root 唯一、坐标重叠、连通性、desc、eg/groups、req）与 8 张卡 picked 合法性（连通 / 前置 / 互斥 / 点数）；8 张卡 `setup` 与 `picked` 按 1.14 真实树重排（老兵 26 / 狂信徒 25 / 其余 30 点；欧格林「Big Box of Hurt」对应 `Bombs Away!`、仲裁官 / 渣滓 / 修女补齐真实节点 id）；README / 关于页同步
- **v1.22 校对（已完成，同日）** 逐条对照源 1.14 描述校对 696 节点摘要：补全/修正 22 条机制数值（审视凝视、亚空间虹吸、扰乱天命、强化灵能、传令天鹰、终点执行令、化学手雷、强化亡命徒、暴怒、兴奋剂补给、秃鹫印记、肾上腺素狂热、伏特发射器、能量过载、动力驱动、医疗 / 净化伺服颅骨、高级战斗教义、剥离协议、自动广播器 / 圣化手雷、神皇信标等）；术语统一（Stagger→踉跄、Stun→眩晕、Peril 过载→危力过载、Backstab→背击、Unkillable→不死）；消除跨职业同名冲突（完美主义→至臻完美、Strike True→出手精准、Bloodlust→渴血、Ammunition Deposit→弹药补给、修女荡涤不洁去后缀）；8 张卡数值速查修正 20 处（生存主义者 1%→0.5%、Until Death 5 秒→8 秒、战吼 / 开祷 / 慰藉尖啸的击退 / 眩晕改踉跄、Heavy Hitter / No Hurting Friends / Bombs Away! / Castigator's Stance / Rampage! / Voltaic Emitter / Sainted Reliquae / Shield of Aversion 等）并同步正文「无敌」→「不死」；复核脚本结果：中英数值词差异 46 项均为口语「1 层」/小数写法 / 源描述省略等非实质差异，标点括号无异常，跨职业同名冲突 0
- **v1.21 增量（已完成）** 构筑加点模拟器：仓库升级为可交互加点——点节点加点 / 取消，实时已选 / 30 点 / 剩余与「较推荐 +a −r」，本次新增描绿边加绿色 +，能力 / 闪击 / 光环 / 基石各限 1（自动替换并提示），点数用满拦截提示，新增「还原推荐」「清空」；悬停（触屏走点击）/ 键盘聚焦弹出浮层详解（类型、中英文名、层数、状态、`desc` 机制摘要 + 匹配 `mechanics`），触屏与点击走下方固定面板；`data/trees.js` 给 73 个节点补 `desc`（编译自社区 1.14 树数据，树级 `descSrc` 记来源，旧版节点名 3 个只标待核），`validateDB` 校验 `desc` 必填与 ≤180 字
- **v1.21（已完成）** 构筑栏目 M1：新增「构筑」视图（`#/builds`、`#/b/<id>`，视图 13→14）；**硬规则修订**——原「数值不写」改为「数值绑定补丁 + 逐条来源 + 过期降级」，原「无图片」改为「无位图，允许自绘 SVG 示意图」；新增 `data/weapons.js`（16 把武器词表）、`data/trees.js`（M1 精校老兵 / 狂信徒 2 棵树，共 73 节点）、`data/builds.js`（8 张种子构筑卡：点数分配 + picked + 机制数值表 mechanics + 社区参考 refs + revs；数值依据官方补丁 / 游戏内描述 / 社区资料，`basis=theory` 待实测）；新增 `scripts/build_freshness.js` 过期待复核清单（只作 warn）；`index.html` 加自绘天赋树内联 SVG（已选高亮、只看已选、点节点看数值、文字版路径清单、深浅色适配、横向滚动）、三轴筛选（职业 / 环境 / 定位）、全站搜索纳入构筑与机制数值与社区别名、职业抽屉「该职业构筑」互链；站点口径与「为什么无位图」、关于页、schema 注释同步；`validateDB` 纳入 weapon / tree / build 校验

当前数据：人物 32 · 版本 42（含 21 条限时活动）· 任务 28 · 区域 11 · 势力 13 · 词条 82（敌人 24 / 术语 41 / 机制 17）· 职业 8（含 27 个性格）· 出身 25 · 场景 8 · 精编台词 307 · 全量语料 3666（任务 3151 / 舰上 438 / 活动 77；中译 330，其中 B 站整理 133）· 箴言 325 · 关系 84 条 · 武器 16 · 构筑 27（每职业 3–4 套：老兵 / 狂信徒 / 巢都渣滓各 4 张，其余各 3 张；含 Havoc 40 专项 8 张 = 8 职业各 1 套、均带 rank "H40" 与武器搭配；picked 按 1.14 树规则与文案重排，含 why 加点理由）· 武器库 140 把（75 家族；含 1.14 见习修女 8 把新武器；1.14 快照待实测校核）· 伤害表 132 把（6 类甲 × 4 命中类型；修女新 8 把暂无）· 祝福 724 条（T4）· 专长 36 条（远程 17 / 近战 19）· 天赋树 8（1.14 完整树 696 节点 / 1223 条连线，全部带 desc 机制摘要；各职业 77–102 节点）· 英文覆盖 249/249（9 类 100%，549 段 sections；UI 模板与关于页英文版；构筑栏中文优先、不进英文覆盖层）。任务中仅「无人之境行动」「钢铁疾驰」（Operations，不归常规七类）的 obj 为 `—`，非待核。

## 部署

仓库 Settings → Pages → `Deploy from a branch` → `main` / `/ (root)`，无需 Actions。

## 授权与致谢

- **授权**：本站原创文字与代码采用 CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享）授权，详见 [LICENSE](LICENSE)。`data/corpus/` 里的英文台词原文来自 Fandom Darktide Wiki（CC BY-SA 3.0），逐条附来源链接，按相同方式共享继续以 CC BY-SA 提供，详见 [LICENSE-TRANSCRIPTS.md](LICENSE-TRANSCRIPTS.md)；其中中文翻译按 CC BY-NC-SA 4.0。《战锤 40K：暗潮》及相关名称、角色、台词归 Games Workshop 与 Fatshark 所有；本站为非官方粉丝资料站，与二者无关联。
- **致谢**：Fatshark 官方公告 / 补丁说明 / 开发者日志；Fandom / BreezeWiki 社区台词整理；GitHub Gist（pmarreck）的加载界面箴言提取；Miyuutsu/darktide-talent-simulator 的暗潮 1.14 天赋树数据（节点机制摘要编译的参考来源，未使用其图片与代码）；B 站 UP 主 Raidenxe（Raidenxex1）的 Fandom 专栏翻译（《人物志：军士长莫罗》等；全量语料中标 `zhRef: 'bili'` 的 133 条译文取自该专栏并逐条对齐英文原文）；武器库数据：Darktide_Weapons_Database（1.13.4 伤害表）、hadrons-blessing（1.14.3 特性计算值）、bloxodes 暗潮武器页（特殊攻击 / 闪避上限 / 可用职业）、Nicheuji/Darktide-Lua-Archive 与 Aussiemon/Darktide-Source-Code（1.14.2 武器解锁表）、Enhanced Descriptions 模组（祝福 / 专长中文名参考）；机制术语与敌人硬直 / 压制数据参考 kuli《Enemy Stats & Mechanics》《Melee Weapon Blessings & Mechanics》《Curios, DoTs, Stimms…》等社区指南（Steam）、Clem 社区机制测试整理、GamesLantern 与 Fextralife 敌人页，以及官方阴森协议（Grim Protocols）补丁说明（均为社区口径，随补丁变动、待游戏内校核）；v1.28 数值补全只采这些公开资料与本站自有数据（武器库伤害表、天赋树 desc），未解包任何游戏文件。
- **反馈**：发现错漏或口径分歧，欢迎在 GitHub 仓库提交 Issue。

## 待定

- 是否把 `characters.js` 按立场拆文件（人物过 60 条再拆）
- 生成物约定：`pinyin.js` 由脚本生成、不要手改；以后再加生成物也照此办理
