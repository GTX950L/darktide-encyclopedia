/* ============================================================
 * 暗潮档案 · 数据规范与启动校验
 * 条目分九类：character / faction / zone / codex / class / origin / scene / update / mission
 * ============================================================ */

window.FIELD_DOCS = {
  character: {
    必填: ['id', 'type', 'name', 'en', 'camp', 'faction', 'role', 'brief', 'sections', 'sources'],
    说明: {
      id: '全局唯一 slug，URL：index.html#/c/zola',
      type: 'npc | boss | enemy-leader | class-lore（职业背景人物，预留）',
      name: '中文名，官方中文优先；无官方译名用通行译名并在 note 标注',
      en: '英文名',
      aliases: '别名 / 头衔 / 缩写，参与搜索',
      camp: 'ordo 审判庭与帝国机构 | chaos 混沌与叛军 | civil 中立与平民',
      faction: '势力 id，必须在 factions.js 中存在',
      role: '身份标签，直接显示在卡片上：审判官 / 拷问官 / 刑讯者 / 舰长 / 军士长 / 技术考古学家 / 军需官 / 军械商 / 灵能者 / 驾驶员 / 叛军指挥官 / Boss',
      badge: '无图徽标，1-3 字：审 / 舰 / 机 / 邪 / 六 / 贵',
      status: 'active | dead | escaped | missing | unknown',
      firstSeen: '首次登场：{ update: 版本 id, date: YYYY-MM-DD }',
      tags: '标签数组，参与搜索',
      brief: '一句话定位，卡片直接显示',
      sections: '正文分段 [{ h, p, s }]，s 为该段剧透等级',
      relations: '关联人物 [{ id, label }]',
      missions: '关联任务 id 数组（任务页反向列出）',
      updates: '关联版本 id 数组（剧情线反向列出）',
      sources: '信源：官方公告 / 游戏内台词 / 补丁说明 / Wiki（Wiki 只作线索，不作唯一依据）',
      note: '口径备注：译名分歧、资料冲突、版本差异',
      updated: 'YYYY-MM-DD'
    }
  },
  update: {
    必填: ['id', 'type', 'name', 'en', 'date', 'sort', 'mode', 'patch', 'brief', 'sections', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/u/grim-protocols',
      type: '固定为 update',
      date: '现实发售/更新日期 YYYY-MM-DD，暗潮是 live-service，时间轴按现实时间排',
      sort: 'YYYYMMDD 数字，排序键',
      mode: 'launch 本体 | major 大版本 | event 限时活动 | class 新增职业',
      patch: '版本号，如 1.6.0；未知写 "—"',
      keyFigures: '关键人物 id 数组（仅剧情 / 人物相关的版本填，纯活动可留空）',
      missions: '新增任务 id 数组',
      related: '前后版本 id 数组'
    }
  },
  mission: {
    必填: ['id', 'type', 'name', 'en', 'update', 'zone', 'enemies', 'brief', 'sections', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/m/dark-communion',
      update: '所属版本 id',
      zone: '发生区域：Chasm Terminus / Hourglass / Metalfab 36 / Throneside / The Torrent / The Carnival / Inter-Zone Void Sector Ω-12 等',
      obj: '目标类型：strike 打击 | raid 突袭 | assassination 刺杀 | disruption 破坏 | investigation 调查 | repair 修复 | espionage 谍报 | boss | prologue | — 待核',
      enemies: '敌方势力 id 数组',
      mode: 'standard 常规 | event 事件 | endgame 终局 | boss Boss 战',
      keyFigures: '出场人物 id 数组（仅剧情相关任务填，通用任务可留空）'
    }
  },
  faction: {
    必填: ['id', 'name', 'en', 'camp', 'brief'],
    说明: { parent: '上级势力 id（可选）', badge: '汉字徽标' }
  },
  zone: {
    必填: ['id', 'key', 'name', 'en', 'brief', 'sections'],
    说明: {
      id: 'slug，URL：index.html#/z/the-torrent',
      key: '与 missions.js 里 zone 字段逐字一致，校验器会逐条比对，防止区域名漂移',
      code: '官方区号，如 Transit Hub HL-16-11 / Habzone HL-18-66',
      badge: '汉字徽标：隘 / 沙 / 金 / 座 / 激 / 欢 / 虚 / 铸 / 泄 / 序'
    }
  },
  codex: {
    必填: ['id', 'category', 'name', 'en', 'badge', 'brief', 'sections', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/x/dreg',
      category: 'enemy 敌人图鉴 | term 术语表 | mech 机制术语',
      说明: '敌人写识别特征与定位 + 硬直与压制 / 护甲与弱点 / 应对三段机制（不写血量与武器伤害数值）；术语写清「在这款游戏里指什么」；机制术语写清怎么算、哪些词条吃它，数值为社区口径并标在 note（随补丁变动）',
      faction: '所属势力 id（仅敌人，可选）',
      rel: '相关词条 id 数组（可选）：抽屉底部渲染为「相关词条」互链，目标必须是已收录词条',
      updates: '相关版本 id 数组'
    }
  },
  class: {
    必填: ['id', 'type', 'name', 'en', 'badge', 'role', 'added', 'brief', 'sections', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/j/veteran',
      added: '加入版本 id（必须是 updates.js 中存在的 id）',
      role: '定位标签：远程 / 近战 / 灵能 / 坦克 / 执法 / 敏捷 / 机械教 / 信仰',
      badge: '汉字徽标：老 / 狂 / 灵 / 欧 / 仲 / 滓 / 机 / 修',
      说明: '只写背景与定位，不写天赋节点与数值（随补丁变动）'
    }
  },
  origin: {
    必填: ['id', 'stage', 'name', 'en', 'brief', 'sections', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/o/crucis',
      stage: 'homeworld | childhood | growing-up | defining-moment | sentence（选项顺序与中文名见 origins.js 的 ORIGIN_STAGES）',
      applies: '可用星球（仅童年等与家园世界联动的阶段填写）',
      personalities: '（class 专用）[{ en, zh, brief? }]，可选性格/语音档案；无官方描述时只写 en 与 zh',
      verified: '未核实项不要入库；未核实的候选写进 ORIGIN_STAGE_NOTES，并标注待核'
    }
  },
  scene: {
    必填: ['id', 'name', 'en', 'badge', 'brief', 'sections', 'sources'],
    说明: {
      id: 'hub | briefing | in-mission | trust | event | vox，URL：index.html#/s/<id>',
      who: '在这个场景里说过话的人物 id 数组（人物条目本身不重复维护场景归属，dialogue 字段由 dialogue.js 的 CHAR_DIALOGUE 启动时并入）',
      dialogue: '（character 专用）[{ scene, note }]，场景化对话要点，来自 data/dialogue.js；不收逐字长台词',
      口径: '没有已核实台词的人物不要编对话，写进 CHAR_DIALOGUE_NOTES 说明原因'
    }
  },
  build: {
    必填: ['id', 'type', 'class', 'name', 'en', 'badge', 'role', 'env', 'mode', 'patch', 'checked', 'basis', 'weapons', 'setup', 'points', 'brief', 'sections', 'mechanics', 'why', 'refs', 'revs', 'sources'],
    说明: {
      id: 'slug，URL：index.html#/b/<id>',
      class: '职业 id，必须在 classes.js 中存在',
      role: '队伍定位，∈ BUILD_ROLES（清潮 / 单体 / 控场 / 坦克 / 支援 / 灵能 / 全能）',
      env: '环境标签数组，⊆ BUILD_ENVS（base 常规·金级 / auric 金级·漩涡 / havoc / mortis / expedition / leveling）',
      rank: '可选：仅 havoc 目标等级，如 "H40"（须 env 含 havoc）',
      cond: '可选：修正标签数组，引用「任务修正」词条名，不自造词',
      mode: 'meta 通用 | niche 特化 | fun 整活',
      patch: '补丁快照：必须出现在 updates.js 的非「—」patch 集合里（建议层数值随补丁冻结）',
      checked: '最后核对日期 YYYY-MM-DD',
      basis: 'tested 实测 | theory 理论',
      weapons: '{ melee, ranged } 引用 weapons.js 的 id，槽位与可用职业要对',
      kit: '结构化配装（推荐）{ melee, ranged }：每槽 { mark, bless[2], perk[2] }；mark 为 weapon-library.js 型号 id（槽位 / 职业 / 词表 marks 须对得上），bless 两条取自该型号祝福池（traits[traitsKey||root] 的 k），perk 两条取自 perks[slot] 的 k',
      setup: '配置单四格 { keystone, ability, blitz, aura }：树内节点 id，须在 picked 内或为 root；类型 keystone→keystone、ability→ability|act、blitz→blitz|act、aura→aura|act|root',
      picked: '选中的节点 id 数组（有树职业必填）：⊆ 树节点且必须 verified；picked.length 必须等于 points.spent 合计（每节点 1 点）',
      points: '{ total, spent:[{k,n}] }：sum(n) ≤ total；有树时 = picked.length',
      mechanics: '机制数值表 [{ tag, k, v, src }]：≥3 条、含阿拉伯数字 ≥2 条、每条带来源；一条一值，正文不复述数字',
      refs: '社区参考 [{ site, url, author, updated }]：≥1 条，域名白名单；只作线索与出处，不计入 sources 权威性，不摘抄正文',
      revs: '修订记录 [{ patch, date, note }]：追加不改写历史',
      sections: '正文 5–6 段 [{ h, p, s }]，总字数 ≤ 700；不写数值（只引 mechanics 条目名）',
      why: '加点理由 [{ k, v }]：≥3 条，逐条说明为什么点这组节点 / 为什么不选替代；v ≤ 110 字，合计 ≤ 520 字（「为什么这么点」区块直接渲染）',
      sources: '≥1 条且至少一条含「游戏内」或「补丁」；社区链接只进 refs',
      说明: '构筑 = 补丁快照 + 建议层；数值必须绑定补丁与来源，补丁前进即整卡「待复核」'
    }
  },
  weapon: {
    必填: ['id', 'name', 'en', 'slot', 'family', 'classes', 'brief'],
    说明: {
      id: 'kebab-case，构筑卡 weapons.* 引用',
      slot: 'melee | ranged',
      family: '武器库家族 id（data/weapon-library.js 的 families[].id）',
      marks: '该家族在武器库中的型号 id 数组（必填，至少 1 个；每个型号须存在、槽位与 family 相符）',
      classes: '可用职业 id 数组（必须等于 marks 里各型号 classes 的并集，schema 校验）'
    }
  },
  tree: {
    必填: ['class', 'patch', 'checked', 'maxPoints', 'descSrc', 'groups', 'nodes', 'edges'],
    说明: {
      位置: 'window.TREES[class]；每职业一棵树（全 8 职业 1.14 版），本站自绘内联 SVG + 加点模拟器的数据源',
      patch: '树也随补丁冻结；必须出现在 updates.js 的补丁集合里',
      maxPoints: '点数上限（30）；与卡片 points.total 一致',
      nodes: '[{ id, name, en, type, x, y, eg?, req?, verified, desc }]；type ∈ root | minor | notable | ability | blitz | aura | keystone | act；x/y 为社区 1.14 树源坐标（连续值，不得重叠）；root 节点 id 固定为 root，有且仅有一个',
      eg: '互斥组 id（可选）：须在树级 groups 内；每组上限见 groups[eg]；每个声明的组须关联 ≥2 个节点，上限 ≤ 组内节点数',
      req: '全部前置节点 id（可选，数组）：加点时必须已全部选中',
      desc: '节点机制摘要（悬停详解与模拟器面板用）：verified 节点必填、≤180 字；中文编译自社区 1.14 树数据，来源记在树级 descSrc，待对照游戏内中文与界面校核',
      name: '节点中文名：同一棵树内不得重名（避免 picked / 搜索指认不清）；en 为节点英文名，verified 节点必填（英文界面标签用）',
      descSrc: '树级字段：节点名 / 机制摘要 / 坐标 / 连线的来源与核对状态',
      groups: '{ 互斥组id: 上限 }，如 { combat: 1, keystone: 1, acts_of_faith: 2 }',
      verified: '节点名与类型已核；verified:false 只画「待核」占位、不显示名称，且不得被 picked 引用',
      edges: '[[from, to]]：无向连线，两端 id 必须存在、无自环；所有节点必须与 root 连通',
      说明: '坐标与连线取自社区 1.14 树数据（源坐标，非本站示意排版；仍待对照游戏界面逐条校核）；加点规则 = 上限 30 点 + 与已选相邻 + req 前置 + 互斥组上限；移除不得使其它已选节点失连或缺前置'
    }
  }
};

window.validateDB = function (db) {
  const errors = [], warns = [];
  const ids = { faction: new Set(), character: new Set(), update: new Set(), mission: new Set(), zone: new Set(), codex: new Set(), class: new Set(), origin: new Set() };
  const zoneKeys = new Set();
  const dup = (kind, id) => { if (ids[kind].has(id)) errors.push(`[${kind}] id 重复: ${id}`); ids[kind].add(id); };

  db.factions.forEach(f => { if (!f.id || !f.name) errors.push('[faction] 缺少 id/name'); dup('faction', f.id); });
  db.zones.forEach(z => {
    if (!z.id || !z.name || !z.key) errors.push('[zone] 缺少 id/name/key');
    dup('zone', z.id);
    if (zoneKeys.has(z.key)) errors.push(`[zone] key 重复: ${z.key}`);
    zoneKeys.add(z.key);
  });
  db.updates.forEach(u => {
    if (!u.id || !u.name) errors.push('[update] 缺少 id/name');
    dup('update', u.id);
    if (typeof u.sort !== 'number') errors.push(`[update] ${u.id} 缺少数字 sort`);
  });
  db.missions.forEach(m => {
    if (!m.id || !m.name) errors.push('[mission] 缺少 id/name');
    dup('mission', m.id);
    if (!ids.update.has(m.update)) errors.push(`[mission] ${m.id} 引用了不存在的版本: ${m.update}`);
    if (!zoneKeys.has(m.zone)) errors.push(`[mission] ${m.id} 的 zone 不在 zones.js 中: ${m.zone}`);
    (m.enemies || []).forEach(id => { if (!ids.faction.has(id)) errors.push(`[mission] ${m.id} 的敌人势力不存在: ${id}`); });
  });
  db.characters.forEach(c => {
    if (!c.id || !c.name) errors.push('[character] 缺少 id/name');
    dup('character', c.id);
    if (!ids.faction.has(c.faction)) errors.push(`[character] ${c.id} 的势力不存在: ${c.faction}`);
    if (!['ordo', 'chaos', 'civil'].includes(c.camp)) errors.push(`[character] ${c.id} 的 camp 非法: ${c.camp}`);
    if (c.firstSeen && !ids.update.has(c.firstSeen.update)) errors.push(`[character] ${c.id} 的 firstSeen.update 不存在: ${c.firstSeen.update}`);
  });
  // 引用检查放在第二遍：先收齐所有 id，避免「关联对象排在后面」被误判为未收录
  db.characters.forEach(c => {
    (c.missions || []).forEach(id => { if (!ids.mission.has(id)) errors.push(`[character] ${c.id} 引用了不存在的任务: ${id}`); });
    (c.updates || []).forEach(id => { if (!ids.update.has(id)) errors.push(`[character] ${c.id} 引用了不存在的版本: ${id}`); });
    (c.relations || []).forEach(r => { if (!ids.character.has(r.id)) warns.push(`[character] ${c.id} 的关联 ${r.id} 尚未收录`); });
  });
  db.updates.forEach(u => {
    (u.keyFigures || []).forEach(id => { if (!ids.character.has(id)) errors.push(`[update] ${u.id} 的 keyFigures 未收录: ${id}`); });
    (u.missions || []).forEach(id => { if (!ids.mission.has(id)) errors.push(`[update] ${u.id} 的任务未收录: ${id}`); });
    (u.related || []).forEach(id => { if (!ids.update.has(id)) errors.push(`[update] ${u.id} 的 related 未收录: ${id}`); });
  });
  db.codex.forEach(x => {
    if (!x.id || !x.name) errors.push('[codex] 缺少 id/name');
    dup('codex', x.id);
    if (!['enemy', 'term', 'mech'].includes(x.category)) errors.push(`[codex] ${x.id} 的 category 非法: ${x.category}`);
    if (x.faction && !ids.faction.has(x.faction)) errors.push(`[codex] ${x.id} 的势力不存在: ${x.faction}`);
    (x.updates || []).forEach(id => { if (!ids.update.has(id)) errors.push(`[codex] ${x.id} 引用了不存在的版本: ${id}`); });
    if (x.rel !== undefined && !Array.isArray(x.rel)) errors.push(`[codex] ${x.id} 的 rel 不是数组`);
  });
  const codexIdSet = new Set(db.codex.map(x => x.id));
  db.codex.forEach(x => {
    (x.rel || []).forEach(id => {
      if (id === x.id) errors.push(`[codex] ${x.id} 的 rel 指向自己`);
      else if (!codexIdSet.has(id)) errors.push(`[codex] ${x.id} 的 rel 引用了不存在的词条: ${id}`);
    });
    if (Array.isArray(x.rel) && new Set(x.rel).size !== x.rel.length) errors.push(`[codex] ${x.id} 的 rel 有重复项`);
  });
  (db.classes || []).forEach(k => {
    if (!k.id || !k.name) errors.push('[class] 缺少 id/name');
    dup('class', k.id);
    if (!ids.update.has(k.added)) errors.push(`[class] ${k.id} 的加入版本不存在: ${k.added}`);
    (k.personalities || []).forEach(p => { if (!p.en) errors.push(`[class] ${k.id} 的性格缺少英文名`); });
  });
  const stages = new Set((window.ORIGIN_STAGES || []).map(s => s.id));
  (db.origins || []).forEach(o => {
    if (!o.id || !o.name) errors.push('[origin] 缺少 id/name');
    dup('origin', o.id);
    if (!stages.has(o.stage)) errors.push(`[origin] ${o.id} 的 stage 非法: ${o.stage}`);
  });
  const sceneIds = new Set();
  const CD = window.CHAR_DIALOGUE || {};
  (db.scenes || []).forEach(s => {
    if (!s.id || !s.name) errors.push('[scene] 缺少 id/name');
    if (sceneIds.has(s.id)) errors.push(`[scene] id 重复: ${s.id}`);
    sceneIds.add(s.id);
    (s.who || []).forEach(id => { if (!ids.character.has(id)) errors.push(`[scene] ${s.id} 的 who 引用了不存在的人物: ${id}`); });
    // who 与 CHAR_DIALOGUE 必须互相对得上，防止「谁在说」两处漂移
    const derived = new Set(Object.keys(CD).filter(cid => (CD[cid] || []).some(d => d.scene === s.id)));
    const who = new Set(s.who || []);
    derived.forEach(id => { if (!who.has(id)) warns.push(`[scene] ${s.id} 的 who 漏了 ${id}（人物对话里有、who 没列）`); });
    who.forEach(id => { if (!derived.has(id)) warns.push(`[scene] ${s.id} 的 who 多了 ${id}（who 列了、人物对话里没有该场景）`); });
  });
  Object.keys(CD).forEach(cid => {
    if (!ids.character.has(cid)) errors.push(`[dialogue] CHAR_DIALOGUE 引用了不存在的人物: ${cid}`);
    CD[cid].forEach(d => { if (!sceneIds.has(d.scene)) errors.push(`[dialogue] ${cid} 的 scene 不存在: ${d.scene}`); });
  });
  (window.LINES || []).forEach((ln, i) => {
    if (!ln.text) errors.push(`[lines] 第 ${i + 1} 条缺少 text`);
    if (!ln.zh) errors.push(`[lines] 第 ${i + 1} 条缺少 zh 翻译`);
    if (!sceneIds.has(ln.scene)) errors.push(`[lines] 第 ${i + 1} 条 scene 不存在: ${ln.scene}`);
    if (ln.who && !ids.character.has(ln.who)) errors.push(`[lines] 第 ${i + 1} 条 who 不存在: ${ln.who}`);
    if (!ln.who && ln.scene !== 'vox') errors.push(`[lines] 第 ${i + 1} 条缺少 who（只有 vox 外部广播可以没有具体人物）`);
    if (ln.who && ln.scene) {
      if (!(CD[ln.who] || []).some(d => d.scene === ln.scene)) errors.push(`[lines] 第 ${i + 1} 条 ${ln.who}@${ln.scene} 未登记进 CHAR_DIALOGUE`);
      const sc = (db.scenes || []).find(s => s.id === ln.scene);
      if (sc && !(sc.who || []).includes(ln.who)) errors.push(`[lines] 第 ${i + 1} 条 ${ln.who}@${ln.scene} 不在场景 who 列表`);
    }
  });

  // 箴言：编号三位且唯一、中英齐全、legacy 布尔
  const Q = window.QUOTES || [];
  const qn = new Set();
  if (!Array.isArray(Q) || !Q.length) errors.push('[quotes] QUOTES 未加载或为空');
  Q.forEach((q, i) => {
    const okN = typeof q.legacy === 'boolean' ? (q.legacy ? /^L\d{2}$/ : /^\d{3}$/) : /^(\d{3}|L\d{2})$/;
    if (!okN.test(q.n || '')) errors.push(`[quotes] 第 ${i + 1} 条编号非法: ${q.n}（现行 3 位数字 / 旧版 L+2 位）`);
    if (qn.has(q.n)) errors.push(`[quotes] 编号重复: ${q.n}`);
    qn.add(q.n);
    if (!q.en || !String(q.en).trim()) errors.push(`[quotes] ${q.n} 缺少英文原句`);
    if (!q.zh || !String(q.zh).trim()) errors.push(`[quotes] ${q.n} 缺少中译`);
    if (typeof q.legacy !== 'boolean') errors.push(`[quotes] ${q.n} 的 legacy 不是布尔`);
  });

  // 英文覆盖层：id 必须存在；sections 条数与中文逐条一致，每段为 [h, p] 非空
  const EN = window.EN || {};
  const EM = {codex: db.codex, characters: db.characters, missions: db.missions, zones: db.zones, factions: db.factions, updates: db.updates, classes: db.classes, origins: db.origins, scenes: db.scenes};
  Object.keys(EN).forEach(k => {
    if (!EM[k]) { errors.push(`[en] 未知类型: ${k}`); return; }
    const zhmap = new Map((EM[k] || []).map(x => [x.id, x]));
    Object.keys(EN[k] || {}).forEach(id => {
      const z = zhmap.get(id);
      if (!z) { errors.push(`[en] ${k}.${id} 不存在于中文数据`); return; }
      const e = EN[k][id];
      if (!e || !e.name || !e.brief) errors.push(`[en] ${k}.${id} 缺少 name/brief`);
      if (e.sections) {
        if (!Array.isArray(e.sections) || e.sections.length !== (z.sections || []).length) errors.push(`[en] ${k}.${id} sections 条数不一致`);
        else e.sections.forEach((sec, i) => { if (!Array.isArray(sec) || sec.length !== 2 || !sec[0] || !sec[1]) errors.push(`[en] ${k}.${id}#${i} sections 格式错误`); });
      }
    });
  });

  /* ===== 武器 / 天赋树 / 构筑卡（构筑栏目：建议层，补丁快照） ===== */
  const wmap = new Map(), bmap = new Map();
  const ENVS = new Set((window.BUILD_ENVS || []).map(e => e.id));
  const ROLES = new Set(window.BUILD_ROLES || []);
  const MTAGS = new Set(window.MECH_TAGS || []);
  const TREES = window.TREES || {};
  const patchSet = new Set(db.updates.map(u => u.patch).filter(p => p && p !== '—'));
  const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
  const REF_HOST = /(^|\.)(gameslantern\.com|wiki\.fextralife\.com|reddit\.com|forums\.fatsharkgames\.com|bilibili\.com|steamcommunity\.com|playdarktide\.com|ali213\.net|dontlag\.com)$/i;
  const TYPES = ['root', 'minor', 'notable', 'ability', 'blitz', 'aura', 'keystone', 'act'];

  const WLIB = window.WEAPON_LIBRARY;
  const WLW = new Map(((WLIB && WLIB.weapons) || []).map(x => [x.id, x]));
  (db.weapons || []).forEach(w => {
    if (!w.id || !w.name) errors.push('[weapon] 缺少 id/name');
    if (wmap.has(w.id)) errors.push(`[weapon] id 重复: ${w.id}`);
    wmap.set(w.id, w);
    if (!['melee', 'ranged'].includes(w.slot)) errors.push(`[weapon] ${w.id} 的 slot 非法: ${w.slot}`);
    (w.classes || []).forEach(cid => { if (!ids.class.has(cid)) errors.push(`[weapon] ${w.id} 的可用职业不存在: ${cid}`); });
    if (WLIB && Array.isArray(WLIB.weapons)) {
      if (!Array.isArray(w.marks) || !w.marks.length) errors.push(`[weapon] ${w.id} 缺少 marks（须列武器库型号 id）`);
      const union = new Set();
      (w.marks || []).forEach(mid => {
        const x = WLW.get(mid);
        if (!x) { errors.push(`[weapon] ${w.id} 的型号不存在于武器库: ${mid}`); return; }
        if (x.slot !== w.slot) errors.push(`[weapon] ${w.id} 的型号 ${mid} 槽位不符: ${x.slot} ≠ ${w.slot}`);
        if (x.family !== w.family) errors.push(`[weapon] ${w.id} 的型号 ${mid} 家族不符: ${x.family} ≠ ${w.family}`);
        (x.classes || []).forEach(c => union.add(c));
      });
      const ua = [...union].sort().join(','), ca = (w.classes || []).slice().sort().join(',');
      if (ua !== ca) errors.push(`[weapon] ${w.id} 的 classes 与型号可用职业并集不一致: ${ca || '空'} ≠ ${ua || '空'}`);
    }
  });

  Object.keys(TREES).forEach(cls => {
    const t = TREES[cls];
    if (!ids.class.has(cls)) errors.push(`[tree] 未知职业: ${cls}`);
    if (!patchSet.has(t.patch)) errors.push(`[tree] ${cls} 的 patch 不在版本集合: ${t.patch}`);
    if (!isDate(t.checked)) errors.push(`[tree] ${cls} 的 checked 非 YYYY-MM-DD`);
    if (!(Number.isInteger(t.maxPoints) && t.maxPoints > 0)) errors.push(`[tree] ${cls} 的 maxPoints 非正整数`);
    if (!t.descSrc) errors.push(`[tree] ${cls} 缺少 descSrc（节点名 / 摘要来源说明）`);
    if (!t.groups || typeof t.groups !== 'object') errors.push(`[tree] ${cls} 缺少 groups（互斥组上限表）`);
    Object.entries(t.groups || {}).forEach(([g, m]) => { if (!(Number.isInteger(m) && m > 0)) errors.push(`[tree] ${cls} 的 groups.${g} 上限非正整数: ${m}`); });
    const nset = new Map(), rc = new Set(), nameOwner = new Map(), egCount = {};
    let roots = 0;
    (t.nodes || []).forEach(n => {
      if (!n.id || !n.type) errors.push(`[tree] ${cls} 节点缺少 id/type: ${n && n.id ? n.id : '?'}`);
      if (nset.has(n.id)) errors.push(`[tree] ${cls} 节点 id 重复: ${n.id}`);
      nset.set(n.id, n);
      if (!TYPES.includes(n.type)) errors.push(`[tree] ${cls}.${n.id} 的 type 非法: ${n.type}`);
      if (n.type === 'root') roots++;
      if (!(typeof n.x === 'number' && isFinite(n.x) && n.x >= 0 && n.x <= 40)) errors.push(`[tree] ${cls}.${n.id} 的 x 越界: ${n.x}`);
      if (!(typeof n.y === 'number' && isFinite(n.y) && n.y >= 0 && n.y <= 50)) errors.push(`[tree] ${cls}.${n.id} 的 y 越界: ${n.y}`);
      const key = Math.round(n.x * 1000) + ',' + Math.round(n.y * 1000);
      if (rc.has(key)) errors.push(`[tree] ${cls} 坐标重叠 (x${n.x},y${n.y}): ${n.id}`);
      rc.add(key);
      if (n.eg) {
        egCount[n.eg] = (egCount[n.eg] || 0) + 1;
        if (!(n.eg in (t.groups || {}))) errors.push(`[tree] ${cls}.${n.id} 的 eg 不在 groups: ${n.eg}`);
      }
      if (n.verified !== false) {
        if (!n.name) errors.push(`[tree] ${cls}.${n.id} 缺少 name（verified 节点必须有名称）`);
        else if (nameOwner.has(n.name)) errors.push(`[tree] ${cls} 节点名重复: ${n.name}（${nameOwner.get(n.name)} / ${n.id}）`);
        else nameOwner.set(n.name, n.id);
        if (!n.en) errors.push(`[tree] ${cls}.${n.id} 缺少 en（节点英文名，英文界面标签用）`);
        if (!n.desc) errors.push(`[tree] ${cls}.${n.id} 缺少 desc（节点机制摘要，悬停详解用）`);
        else if (String(n.desc).length > 180) errors.push(`[tree] ${cls}.${n.id} 的 desc 超过 180 字`);
      }
    });
    if (roots !== 1) errors.push(`[tree] ${cls} 必须有且仅有一个 root 节点（当前 ${roots}）`);
    Object.keys(t.groups || {}).forEach(g => {
      const c = egCount[g] || 0;
      if (c < 2) errors.push(`[tree] ${cls} 的互斥组 ${g} 只关联 ${c} 个节点（应 ≥ 2）`);
      if (c && Number.isInteger(t.groups[g]) && t.groups[g] > c) errors.push(`[tree] ${cls} 的互斥组 ${g} 上限 ${t.groups[g]} 大于组内节点数 ${c}`);
    });
    (t.nodes || []).forEach(n => {
      if (n.type === 'root' && n.eg) errors.push(`[tree] ${cls} root 节点不应带互斥组`);
      if (n.req !== undefined) {
        if (!Array.isArray(n.req)) errors.push(`[tree] ${cls}.${n.id} 的 req 须为数组`);
        else n.req.forEach(r => {
          if (!nset.has(r)) errors.push(`[tree] ${cls}.${n.id} 的 req 指向不存在节点: ${r}`);
          if (r === n.id) errors.push(`[tree] ${cls}.${n.id} 的 req 自引用`);
          if (r === 'root') errors.push(`[tree] ${cls}.${n.id} 的 req 不应写 root（起点默认激活）`);
        });
      }
    });
    const adj = new Map([...nset.keys()].map(id => [id, new Set()]));
    (t.edges || []).forEach(e => {
      if (!Array.isArray(e) || e.length !== 2) { errors.push(`[tree] ${cls} 边格式错误: ${JSON.stringify(e)}`); return; }
      if (!nset.has(e[0]) || !nset.has(e[1])) errors.push(`[tree] ${cls} 边指向不存在节点: ${e.join('→')}`);
      else if (e[0] === e[1]) errors.push(`[tree] ${cls} 自环边: ${e[0]}`);
      else { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    });
    if (nset.has('root')) {
      const vis = new Set(['root']), q = ['root'];
      while (q.length) { const x = q.shift(); adj.get(x).forEach(y => { if (!vis.has(y)) { vis.add(y); q.push(y); } }); }
      nset.forEach((n, id) => { if (!vis.has(id)) errors.push(`[tree] ${cls}.${id} 与起点不连通: ${n.name || id}`); });
    }
  });

  (db.builds || []).forEach(b => {
    if (!b.id || !b.name) errors.push('[build] 缺少 id/name');
    if (bmap.has(b.id)) errors.push(`[build] id 重复: ${b.id}`);
    bmap.set(b.id, b);
    if (!ids.class.has(b.class)) errors.push(`[build] ${b.id} 职业不存在: ${b.class}`);
    if (!ROLES.has(b.role)) errors.push(`[build] ${b.id} 的 role 不在 BUILD_ROLES: ${b.role}`);
    if (!Array.isArray(b.env) || !b.env.length) errors.push(`[build] ${b.id} 缺少 env`);
    (b.env || []).forEach(e => { if (!ENVS.has(e)) errors.push(`[build] ${b.id} 的 env 非法: ${e}`); });
    if (b.rank !== undefined && !/^H\d{1,2}$/.test(String(b.rank))) errors.push(`[build] ${b.id} 的 rank 格式非法: ${b.rank}`);
    if (b.rank !== undefined && !(b.env || []).includes('havoc')) errors.push(`[build] ${b.id} 填了 rank 但 env 不含 havoc`);
    if (b.mode !== undefined && !['meta', 'niche', 'fun'].includes(b.mode)) errors.push(`[build] ${b.id} 的 mode 非法: ${b.mode}`);
    if (!['tested', 'theory'].includes(b.basis)) errors.push(`[build] ${b.id} 的 basis 非法: ${b.basis}`);
    if (!patchSet.has(b.patch)) errors.push(`[build] ${b.id} 的 patch 不在版本集合: ${b.patch}`);
    if (!isDate(b.checked)) errors.push(`[build] ${b.id} 的 checked 非 YYYY-MM-DD`);
    const wm = b.weapons || {};
    [['melee', '近战'], ['ranged', '远程']].forEach(([slot, lab]) => {
      const w = wmap.get(wm[slot]);
      if (!w) { errors.push(`[build] ${b.id} 的${lab}武器不存在: ${wm[slot]}`); return; }
      if (w.slot !== slot) errors.push(`[build] ${b.id} 的${lab}武器槽位不符: ${wm[slot]} 是 ${w.slot}`);
      if ((w.classes || []).length && ids.class.has(b.class) && !w.classes.includes(b.class)) errors.push(`[build] ${b.id} 的职业 ${b.class} 不在武器 ${wm[slot]} 的可用列表`);
    });
    // 结构化配装 kit：型号 / 祝福×2 / 专长×2（池成员校验见 validateBuildKits，需 WEAPON_DETAILS）
    if (!b.kit || typeof b.kit !== 'object') errors.push(`[build] ${b.id} 缺少 kit（结构化配装：型号 / 祝福 / 专长）`);
    else [['melee', '近战'], ['ranged', '远程']].forEach(([slot, lab]) => {
      const k = b.kit[slot], wv = wmap.get(wm[slot]);
      if (!k || typeof k !== 'object') { errors.push(`[build] ${b.id} 的 kit.${lab} 缺失`); return; }
      if (!k.mark) errors.push(`[build] ${b.id} 的 kit.${slot} 缺少 mark`);
      else {
        const m = WLW.get(k.mark);
        if (WLIB && Array.isArray(WLIB.weapons) && !m) errors.push(`[build] ${b.id} 的 kit.${slot}.mark 不在武器库: ${k.mark}`);
        if (m) {
          if (m.slot !== slot) errors.push(`[build] ${b.id} 的 kit.${slot}.mark 槽位不符: ${k.mark} 是 ${m.slot}`);
          if (!(m.classes || []).includes(b.class)) errors.push(`[build] ${b.id} 的 kit.${slot}.mark 职业 ${b.class} 不可用: ${k.mark}`);
        }
        if (wv && !(wv.marks || []).includes(k.mark)) errors.push(`[build] ${b.id} 的 kit.${slot}.mark 不在词表 ${wm[slot]} 的 marks 内: ${k.mark}`);
      }
      [['bless', '祝福'], ['perk', '专长']].forEach(([kk, klab]) => {
        const arr = k[kk];
        if (!Array.isArray(arr) || arr.length !== 2) { errors.push(`[build] ${b.id} 的 kit.${slot}.${klab} 须为 2 条`); return; }
        if (arr.some(x => typeof x !== 'string' || !x)) errors.push(`[build] ${b.id} 的 kit.${slot}.${klab} 含空值`);
        if (new Set(arr).size !== arr.length) errors.push(`[build] ${b.id} 的 kit.${slot}.${klab} 有重复条目`);
      });
    });
    const pts = b.points || {};
    const spent = Array.isArray(pts.spent) ? pts.spent : [];
    if (!(Number.isInteger(pts.total) && pts.total > 0)) errors.push(`[build] ${b.id} 的 points.total 非正整数`);
    let sum = 0;
    spent.forEach(s => {
      if (!s || !s.k) errors.push(`[build] ${b.id} 的 points.spent 缺 k`);
      if (!(Number.isInteger(s && s.n) && s.n > 0)) errors.push(`[build] ${b.id} 的 points.spent[].n 非正整数`);
      else sum += s.n;
    });
    if (sum > (pts.total || 0)) errors.push(`[build] ${b.id} 的 spent 合计 ${sum} 超过 total ${pts.total}`);
    const mech = Array.isArray(b.mechanics) ? b.mechanics : [];
    if (mech.length < 3) errors.push(`[build] ${b.id} 的 mechanics 少于 3 条`);
    let withNum = 0;
    mech.forEach((m, i) => {
      if (!m || !MTAGS.has(m.tag)) errors.push(`[build] ${b.id} mechanics#${i + 1} tag 非法: ${m && m.tag}`);
      if (!m || !m.k || !m.v || !m.src) errors.push(`[build] ${b.id} mechanics#${i + 1} 缺 k/v/src`);
      if (m && /\d/.test(String(m.v || ''))) withNum++;
      if (m && String(m.v || '').length > 90) errors.push(`[build] ${b.id} mechanics#${i + 1} 的 v 超过 90 字`);
    });
    if (withNum < 2) errors.push(`[build] ${b.id} 含数字的 mechanics 少于 2 条`);
    const refs = Array.isArray(b.refs) ? b.refs : [];
    if (refs.length < 1) errors.push(`[build] ${b.id} 缺少 refs（至少 1 条社区参考）`);
    refs.forEach((r, i) => {
      if (!r || !r.site || !r.url || !r.author || !isDate(r.updated)) errors.push(`[build] ${b.id} refs#${i + 1} 缺 site/url/author/updated`);
      const m = String(r && r.url || '').match(/^https?:\/\/([^\/?#]+)/);
      if (!m) errors.push(`[build] ${b.id} refs#${i + 1} url 非法: ${r && r.url}`);
      else if (!REF_HOST.test(m[1])) errors.push(`[build] ${b.id} refs#${i + 1} 域名不在白名单: ${m[1]}`);
    });
    const revs = Array.isArray(b.revs) ? b.revs : [];
    if (!revs.length) errors.push(`[build] ${b.id} 缺少 revs`);
    revs.forEach((r, i) => {
      if (!r || !patchSet.has(r.patch) || !isDate(r.date) || !r.note) errors.push(`[build] ${b.id} revs#${i + 1} 缺 patch/date/note 或 patch 非法`);
    });
    const srcs = b.sources || [];
    if (!srcs.length) errors.push(`[build] ${b.id} 缺少 sources`);
    if (!srcs.some(s => /游戏内|补丁/.test(s))) errors.push(`[build] ${b.id} 的 sources 至少一条须含「游戏内」或「补丁」`);
    const secs = b.sections || [];
    if (secs.length < 5 || secs.length > 6) errors.push(`[build] ${b.id} 的 sections 须为 5–6 段（当前 ${secs.length}）`);
    secs.forEach((s, i) => { if (!s || !s.h || !s.p) errors.push(`[build] ${b.id} sections#${i + 1} 缺 h/p`); });
    if (secs.reduce((n, s) => n + String((s && s.p) || '').length, 0) > 700) errors.push(`[build] ${b.id} 正文总字数超过 700`);
    const why = Array.isArray(b.why) ? b.why : [];
    if (why.length < 3) errors.push(`[build] ${b.id} 的 why 少于 3 条（加点理由）`);
    why.forEach((w, i) => {
      if (!w || !w.k || !w.v) errors.push(`[build] ${b.id} why#${i + 1} 缺 k/v`);
      else if (String(w.v).length > 110) errors.push(`[build] ${b.id} why#${i + 1} 的 v 超过 110 字`);
    });
    if (why.reduce((n, w) => n + String((w && w.v) || '').length, 0) > 520) errors.push(`[build] ${b.id} why 合计字数超过 520`);

    const t = TREES[b.class];
    const setup = b.setup || {};
    const SETUP_OK = {
      keystone: n => n.type === 'keystone',
      ability: n => n.type === 'ability' || n.type === 'act',
      blitz: n => n.type === 'blitz' || n.type === 'act',
      aura: n => n.type === 'aura' || n.type === 'act' || n.type === 'root'
    };
    if (!t) { errors.push(`[build] ${b.id} 所属职业 ${b.class} 缺少天赋树数据`); return; }
    const nmap = new Map(t.nodes.map(n => [n.id, n]));
    const picked = Array.isArray(b.picked) ? b.picked : [];
    if (!picked.length) errors.push(`[build] ${b.id} 所属职业已有树，必须填 picked`);
    picked.forEach(id => {
      const n = nmap.get(id);
      if (!n) errors.push(`[build] ${b.id} picked 节点不在树中: ${id}`);
      else if (n.verified === false) errors.push(`[build] ${b.id} picked 节点未核实（verified:false）: ${id}`);
      else if (n.type === 'root') errors.push(`[build] ${b.id} picked 不应包含 root（起点默认激活）`);
    });
    if (new Set(picked).size !== picked.length) errors.push(`[build] ${b.id} picked 有重复节点`);
    if (picked.length !== sum) errors.push(`[build] ${b.id} 点数与已选节点不一致: picked ${picked.length} ≠ spent 合计 ${sum}`);
    // setup：必须在 picked 或为 root，且类型对应
    Object.keys(SETUP_OK).forEach(k => {
      const id = setup[k];
      const n = nmap.get(id);
      if (!n) { errors.push(`[build] ${b.id} setup.${k} 不是树内节点 id: ${id}`); return; }
      if (!SETUP_OK[k](n)) errors.push(`[build] ${b.id} setup.${k} 节点类型不符: ${id} 是 ${n.type}`);
      if (id !== 'root' && !picked.includes(id)) errors.push(`[build] ${b.id} setup.${k} 不在 picked 内: ${id}`);
    });
    // picked 合法性（与模拟器同规则）：root 连通、req 前置齐全、互斥组不超限
    if (!errors.some(e => e.startsWith(`[build] ${b.id} picked`) || e.startsWith(`[build] ${b.id} 点数与已选`))) {
      const pset = new Set(picked);
      const adj = new Map([...nmap.keys()].map(id => [id, new Set()]));
      (t.edges || []).forEach(([a, c]) => { if (adj.has(a) && adj.has(c)) { adj.get(a).add(c); adj.get(c).add(a); } });
      const vis = new Set(['root']), q = ['root'];
      while (q.length) { const x = q.shift(); adj.get(x).forEach(y => { if (pset.has(y) && !vis.has(y)) { vis.add(y); q.push(y); } }); }
      pset.forEach(id => { if (!vis.has(id)) errors.push(`[build] ${b.id} picked 与起点不连通: ${id}`); });
      const gc = {};
      pset.forEach(id => {
        const n = nmap.get(id); if (!n) return;
        (n.req || []).forEach(r => { if (!pset.has(r)) errors.push(`[build] ${b.id} picked 缺少前置 ${r}（${id} 依赖）`); });
        if (n.eg) { gc[n.eg] = (gc[n.eg] || 0) + 1; if (gc[n.eg] > (t.groups[n.eg] || 1)) errors.push(`[build] ${b.id} picked 互斥组 ${n.eg} 超限: ${gc[n.eg]} > ${t.groups[n.eg] || 1}`); }
      });
    }
  });
  (db.classes || []).forEach(k => { if (!TREES[k.id]) errors.push(`[tree] 职业 ${k.id} 缺少天赋树`); });

  const treeNodes = Object.values(TREES).reduce((n, t) => n + (t.nodes || []).length, 0);
  console.log(`%c${errors.length ? '❌ 数据校验未通过' : '✅ 数据校验通过'}  人物 ${db.characters.length} / 版本 ${db.updates.length} / 任务 ${db.missions.length} / 势力 ${db.factions.length} / 区域 ${db.zones.length} / 词条 ${db.codex.length} / 职业 ${(db.classes || []).length} / 出身 ${(db.origins || []).length} / 场景 ${(db.scenes || []).length} / 台词 ${(window.LINES || []).length} / 箴言 ${Q.length} / 武器 ${(db.weapons || []).length} / 构筑 ${(db.builds || []).length} / 树 ${Object.keys(TREES).length}（节点 ${treeNodes}）`, 'font-weight:600');
  errors.forEach(m => console.error(m));
  warns.forEach(m => console.warn(m));
  return { errors, warns };
};

/* 全量公开台词语料（data/corpus/*.js，由 scripts/collect_transcripts.js 生成）校验
 * 不要求每条都有中译：zh 缺失表示「中译待补」，英文原文必须非空。 */
window.validateCorpus = function (db) {
  const errors = [], warns = [];
  const C = window.CORPUS || null;
  if (!C) return { errors: ['[corpus] CORPUS 未加载'], warns: [], stats: null };
  const cids = new Set((db.characters || []).map(c => c.id));
  const mids = new Set((db.missions || []).map(m => m.id));
  const uids = new Set((db.updates || []).map(u => u.id));
  const site = 'https://warhammer-40k-darktide.fandom.com/wiki/';
  const checkLine = (ctx, l) => {
    if (!l || typeof l.text !== 'string' || !l.text.trim()) errors.push(`[corpus] ${ctx} 缺少英文原文`);
    if (l && l.who != null && !cids.has(l.who)) errors.push(`[corpus] ${ctx} who 不存在: ${l.who}`);
    if (l && l.zh != null && typeof l.zh !== 'string') errors.push(`[corpus] ${ctx} zh 类型错误`);
  };
  const stats = { missions: 0, hub: 0, events: 0, zh: 0, missionPages: 0 };
  const seenMid = new Set();
  (C.missions || []).forEach(m => {
    if (!m.id || !m.name || !m.url || !m.url.startsWith(site)) errors.push(`[corpus] mission 条目缺少 id/name/url 或来源不是 Fandom: ${m.id}`);
    if (seenMid.has(m.id)) errors.push(`[corpus] mission id 重复: ${m.id}`);
    seenMid.add(m.id);
    if (!mids.has(m.id)) errors.push(`[corpus] mission id 不在 missions.js 中: ${m.id}`);
    if (!Array.isArray(m.lines) || !m.lines.length) errors.push(`[corpus] mission ${m.id} 没有台词`);
    stats.missionPages++;
    (m.lines || []).forEach((l, i) => { checkLine(`mission ${m.id}#${i + 1}`, l); stats.missions++; if (l.zh) stats.zh++; });
  });
  (C.hub || []).forEach((l, i) => {
    if (!l.src || !l.url || !l.url.startsWith(site)) errors.push(`[corpus] hub#${i + 1} 缺少来源页 url`);
    if (!l.who) errors.push(`[corpus] hub#${i + 1} 缺少 who`);
    checkLine(`hub#${i + 1}`, l); stats.hub++; if (l && l.zh) stats.zh++;
  });
  const seenE = new Set();
  (C.events || []).forEach(e => {
    if (!e.id || !e.name || !e.url || !e.url.startsWith(site)) errors.push(`[corpus] event 条目缺少 id/name/url: ${e.id}`);
    if (seenE.has(e.id)) errors.push(`[corpus] event id 重复: ${e.id}`);
    seenE.add(e.id);
    if (e.eventId && !uids.has(e.eventId)) errors.push(`[corpus] event ${e.id} 的 eventId 不存在于 updates: ${e.eventId}`);
    (e.lines || []).forEach((l, i) => {
      checkLine(`event ${e.id}#${i + 1}`, l);
      if (l && l.who == null && !l.speaker) errors.push(`[corpus] event ${e.id}#${i + 1} who 为空时必须写 speaker`);
      stats.events++; if (l && l.zh) stats.zh++;
    });
  });
  const dup = new Map();
  const addDup = (k, ctx) => { if (dup.has(k)) warns.push(`[corpus] 重复台词: ${ctx} 与 ${dup.get(k)}`); else dup.set(k, ctx); };
  (C.missions || []).forEach(m => (m.lines || []).forEach((l, i) => addDup(l.text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), `mission ${m.id}#${i + 1}`)));
  (C.hub || []).forEach((l, i) => addDup(l.text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), `hub#${i + 1}`));
  return { errors, warns, stats };
};

/* 武器库（data/weapon-library.js 目录 + data/weapon-details.js 伤害/特性明细）校验。
 * 数据口径：全 140 把武器型号（1.14），伤害表为 1.13.4 快照（132 把），祝福/专长池来自 1.14.3 解包计算值。
 * 校验：id 唯一、槽位/家族闭合、职业解锁合法、特殊攻击非空、伤害数组 48 格完整、特性池非空且键存在。 */
window.validateWeaponLibrary = function (lib, details) {
  const errors = [], warns = [];
  const stats = { weapons: 0, families: 0, damage: 0, traits: 0, perks: 0 };
  if (!lib || !Array.isArray(lib.weapons) || !Array.isArray(lib.families)) return { errors: ['[wl] WEAPON_LIBRARY 未加载'], warns, stats };
  const patchSet = new Set((window.DB && window.DB.updates || []).map(u => u.patch).filter(Boolean));
  const classSet = new Set((window.DB && window.DB.classes || []).map(c => c.id));
  const meta = lib.meta || {};
  if (!patchSet.has(meta.patch)) errors.push(`[wl] meta.patch 不在版本集合: ${meta.patch}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(meta.checked || ''))) errors.push(`[wl] meta.checked 非 YYYY-MM-DD: ${meta.checked}`);
  if (!Array.isArray(meta.sources) || !meta.sources.length) errors.push('[wl] meta.sources 缺失');
  if (!meta.note) errors.push('[wl] meta.note 缺失');
  const famIds = new Map();
  (lib.families || []).forEach(f => {
    if (!f.id || famIds.has(f.id)) errors.push(`[wl] family id 缺失或重复: ${f.id}`);
    famIds.set(f.id, f);
    if (!f.en || !f.zh) errors.push(`[wl] family ${f.id} 缺少 en/zh`);
    if (!['melee', 'ranged'].includes(f.slot)) errors.push(`[wl] family ${f.id} slot 非法: ${f.slot}`);
    if (!Array.isArray(f.weapons) || !f.weapons.length) errors.push(`[wl] family ${f.id} 没有武器`);
  });
  const wIds = new Map();
  const touch = (arr, idx, key, ctx) => {
    if (!Array.isArray(arr) || !arr[idx] || typeof arr[idx][key] !== 'number') { errors.push(`[wl] ${ctx} 伤害数组缺少数值格 #${idx}`); return; }
  };
  (lib.weapons || []).forEach(w => {
    stats.weapons++;
    if (!w.id || wIds.has(w.id)) errors.push(`[wl] weapon id 缺失或重复: ${w.id}`);
    wIds.set(w.id, w);
    if (!w.name || !w.en) errors.push(`[wl] weapon ${w.id} 缺少 name/en`);
    if (!['melee', 'ranged'].includes(w.slot)) errors.push(`[wl] weapon ${w.id} slot 非法: ${w.slot}`);
    const f = famIds.get(w.family);
    if (!f) errors.push(`[wl] weapon ${w.id} 的 family 不存在: ${w.family}`);
    else {
      if (f.slot !== w.slot) errors.push(`[wl] weapon ${w.id} 槽位与 family 不符: ${w.slot} ≠ ${f.slot}`);
      if (!f.weapons.includes(w.id)) errors.push(`[wl] weapon ${w.id} 不在 family ${f.id} 的 weapons 列表`);
    }
    if (!Array.isArray(w.classes) || !w.classes.length) errors.push(`[wl] weapon ${w.id} 缺少 classes`);
    (w.classes || []).forEach(c => { if (!classSet.has(c)) errors.push(`[wl] weapon ${w.id} 职业不存在: ${c}`); });
    const ul = w.unlocks || {};
    Object.keys(ul).forEach(c => {
      if (!(w.classes || []).includes(c)) errors.push(`[wl] weapon ${w.id} unlocks 含不在 classes 的职业: ${c}`);
      if (!(Number.isInteger(ul[c]) && ul[c] >= 1 && ul[c] <= 30)) errors.push(`[wl] weapon ${w.id} unlocks.${c} 等级非法: ${ul[c]}`);
    });
    (w.classes || []).forEach(c => { if (!(c in ul)) errors.push(`[wl] weapon ${w.id} 缺少 unlocks.${c} 等级`); });
    if (!w.special) errors.push(`[wl] weapon ${w.id} 缺少特殊攻击说明`);
    if (!w.familyZh || !w.familyEn) errors.push(`[wl] weapon ${w.id} 缺少 familyZh/familyEn`);
    if (typeof w.dmg !== 'boolean') errors.push(`[wl] weapon ${w.id} dmg 须为布尔`);
    if (w.dmg) {
      const d = details && details.dmg && details.dmg[w.id];
      if (!d) errors.push(`[wl] weapon ${w.id} 标 dmg:true 但 WEAPON_DETAILS.dmg 无此条`);
      else {
        if (!Array.isArray(d) || !d.length) errors.push(`[wl] dmg ${w.id} 没有动作`);
        else d.forEach((a, ai) => {
          if (!['Primary', 'Secondary', 'Special', 'Extra'].includes(a.t)) errors.push(`[wl] dmg ${w.id}#${ai} t 非法: ${a.t}`);
          if (!a.n) errors.push(`[wl] dmg ${w.id}#${ai} 缺动作名`);
          if (!Array.isArray(a.v) || a.v.length !== 48) errors.push(`[wl] dmg ${w.id}#${ai} 数值格应为 48（当前 ${a.v && a.v.length}）`);
          else for (let k = 0; k < 48; k++) if (typeof a.v[k] !== 'number') { errors.push(`[wl] dmg ${w.id}#${ai} 数值格 #${k} 非数字`); break; }
        });
      }
    } else if (details && details.dmg && details.dmg[w.id]) errors.push(`[wl] dmg ${w.id} 标 false 但明细存在`);
    if (w.traitsKey) {
      const t = details && details.traits && details.traits[w.traitsKey];
      if (!Array.isArray(t) || !t.length) errors.push(`[wl] weapon ${w.id} traitsKey 无对应祝福池: ${w.traitsKey}`);
    } else {
      const t = details && details.traits && details.traits[w.root];
      if (!Array.isArray(t) || !t.length) errors.push(`[wl] weapon ${w.id} 无祝福池（root ${w.root}）`);
    }
  });
  // families 的 weapons 必须都存在
  (lib.families || []).forEach(f => (f.weapons || []).forEach(id => { if (!wIds.has(id)) errors.push(`[wl] family ${f.id} 引用了不存在的武器: ${id}`); }));
  // details
  const dim = details && details.dmg || {};
  Object.keys(dim).forEach(id => { if (!wIds.has(id)) errors.push(`[wl] WEAPON_DETAILS.dmg 含未知武器: ${id}`); });
  stats.damage = Object.keys(dim).length;
  const tr = details && details.traits || {};
  Object.keys(tr).forEach(root => {
    const pool = tr[root];
    if (!Array.isArray(pool) || !pool.length) { errors.push(`[wl] traits.${root} 为空`); return; }
    const seen = new Set();
    pool.forEach((x, i) => {
      stats.traits++;
      if (!x.id || seen.has(x.id)) errors.push(`[wl] traits.${root}#${i} id 缺失或重复: ${x.id}`);
      seen.add(x.id);
      if (!x.k || !x.en) errors.push(`[wl] traits.${root}#${i} 缺 k/en`);
      if (typeof x.v !== 'string') errors.push(`[wl] traits.${root}#${i} v 须为字符串`);
    });
  });
  (lib.weapons || []).forEach(w => { const k = w.traitsKey || w.root; if (!tr[k]) errors.push(`[wl] weapon ${w.id} 引用的 traits 池不存在: ${k}`); });
  const pk = details && details.perks || {};
  ['melee', 'ranged'].forEach(sl => {
    const pool = pk[sl];
    if (!Array.isArray(pool) || !pool.length) { errors.push(`[wl] perks.${sl} 为空`); return; }
    const seen = new Set();
    pool.forEach((x, i) => {
      stats.perks++;
      if (!x.id || seen.has(x.id)) errors.push(`[wl] perks.${sl}#${i} id 缺失或重复: ${x.id}`);
      seen.add(x.id);
      if (!x.k || !x.en) errors.push(`[wl] perks.${sl}#${i} 缺 k/en`);
      if (typeof x.v !== 'string') errors.push(`[wl] perks.${sl}#${i} v 须为字符串`);
    });
  });
  stats.families = (lib.families || []).length;
  stats.perksTotal = stats.perks; // alias
  return { errors, warns, stats };
};

/* 构筑卡结构化配装（kit）池成员校验：需要 weapon-details.js（WEAPON_DETAILS）。
 * 每槽 bless 两条须为 kit[slot].mark 所在祝福池（traits[traitsKey||root] 的 k）里的名字，
 * perk 两条须为 perks[slot] 的 k。型号存在性 / 槽位 / 职业 / 词表 marks 由 validateDB 校验。 */
window.validateBuildKits = function (db, lib, details) {
  const errors = [], warns = [];
  const stats = { builds: 0, slots: 0, bless: 0, perk: 0 };
  if (!db || !Array.isArray(db.builds)) return { errors: ['[kit] DB.builds 缺失'], warns, stats };
  if (!lib || !Array.isArray(lib.weapons)) return { errors: ['[kit] WEAPON_LIBRARY 未加载'], warns, stats };
  if (!details || !details.traits || !details.perks) return { errors: ['[kit] WEAPON_DETAILS 未加载'], warns, stats };
  const wlw = new Map(lib.weapons.map(w => [w.id, w]));
  (db.builds || []).forEach(b => {
    stats.builds++;
    ['melee', 'ranged'].forEach(slot => {
      const k = b.kit && b.kit[slot];
      if (!k || !k.mark) return;
      stats.slots++;
      const w = wlw.get(k.mark);
      if (!w) return;
      const key = w.traitsKey || w.root;
      const names = (details.traits[key] || []).map(t => t.k);
      (k.bless || []).forEach(n => {
        stats.bless++;
        if (!names.includes(n)) errors.push(`[kit] ${b.id}.${slot} 祝福「${n}」不在 ${k.mark} 的祝福池（${key}）`);
      });
      const perkNames = (details.perks[slot] || []).map(p => p.k);
      (k.perk || []).forEach(n => {
        stats.perk++;
        if (!perkNames.includes(n)) errors.push(`[kit] ${b.id}.${slot} 专长「${n}」不在 ${slot} 专长池`);
      });
    });
  });
  return { errors, warns, stats };
};

/* 天赋点评（data/tree-reviews.js）校验：全 8 职业每个非 root 节点须恰有一条 { g, v, d }。
 * g ∈ TREE_GRADES；v（一句结论）≤ 60 字；d（解析）≤ 260 字；类级 sections 至少 1 段且含 h/p；
 * patch 与树一致、checked 为 YYYY-MM-DD；不允许多余 id（含 root）。 */
window.validateTreeReviews = function (trees, reviews, grades) {
  const errors = [], warns = [];
  const stats = { classes: 0, nodes: 0, reviewed: 0, byGrade: {} };
  trees = trees || window.TREES || {};
  reviews = reviews || window.TREE_REVIEWS || {};
  grades = grades || window.TREE_GRADES || [];
  const gset = new Set(grades.map(g => g.id));
  if (!gset.size) errors.push('[trev] TREE_GRADES 缺失');
  Object.keys(trees).forEach(cls => {
    const t = trees[cls], r = reviews[cls];
    if (!r) { errors.push(`[trev] ${cls} 缺少点评`); return; }
    stats.classes++;
    if (r.class !== cls) errors.push(`[trev] ${cls} 的 class 字段不符: ${r.class}`);
    if (t && r.patch !== t.patch) errors.push(`[trev] ${cls} 的 patch（${r.patch}）与树（${t.patch}）不一致`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.checked || '')) errors.push(`[trev] ${cls} 的 checked 非 YYYY-MM-DD`);
    if (!Array.isArray(r.sections) || !r.sections.length) errors.push(`[trev] ${cls} 缺少 sections（总评）`);
    else r.sections.forEach((s, i) => { if (!s.h || !s.p) errors.push(`[trev] ${cls}.sections[${i}] 缺少 h/p`); });
    const rn = r.nodes || {};
    const ids = new Set((t.nodes || []).filter(n => n.type !== 'root').map(n => n.id));
    ids.forEach(id => {
      stats.nodes++;
      const x = rn[id];
      if (!x) { errors.push(`[trev] ${cls}.${id} 缺少点评`); return; }
      stats.reviewed++;
      if (!gset.has(x.g)) errors.push(`[trev] ${cls}.${id} 的 g 非法: ${x.g}`);
      stats.byGrade[x.g] = (stats.byGrade[x.g] || 0) + 1;
      if (!x.v || typeof x.v !== 'string') errors.push(`[trev] ${cls}.${id} 缺少 v（结论）`);
      else if (x.v.length > 60) errors.push(`[trev] ${cls}.${id} 的 v 超过 60 字（${x.v.length}）`);
      if (!x.d || typeof x.d !== 'string') errors.push(`[trev] ${cls}.${id} 缺少 d（解析）`);
      else if (x.d.length > 260) errors.push(`[trev] ${cls}.${id} 的 d 超过 260 字（${x.d.length}）`);
    });
    Object.keys(rn).forEach(id => { if (!ids.has(id)) errors.push(`[trev] ${cls} 存在多余点评（无此节点或 root）: ${id}`); });
  });
  return { errors, warns, stats };
};
