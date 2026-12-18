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
      category: 'enemy 敌人图鉴 | term 术语表',
      说明: '敌人只写识别特征与定位，不写数值（数值随补丁变动）；术语写清「在这款游戏里指什么」',
      faction: '所属势力 id（仅敌人，可选）',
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
    if (!['enemy', 'term'].includes(x.category)) errors.push(`[codex] ${x.id} 的 category 非法: ${x.category}`);
    if (x.faction && !ids.faction.has(x.faction)) errors.push(`[codex] ${x.id} 的势力不存在: ${x.faction}`);
    (x.updates || []).forEach(id => { if (!ids.update.has(id)) errors.push(`[codex] ${x.id} 引用了不存在的版本: ${id}`); });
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

  console.log(`%c${errors.length ? '❌ 数据校验未通过' : '✅ 数据校验通过'}  人物 ${db.characters.length} / 版本 ${db.updates.length} / 任务 ${db.missions.length} / 势力 ${db.factions.length} / 区域 ${db.zones.length} / 词条 ${db.codex.length} / 职业 ${(db.classes || []).length} / 出身 ${(db.origins || []).length} / 场景 ${(db.scenes || []).length} / 台词 ${(window.LINES || []).length} / 箴言 ${Q.length}`, 'font-weight:600');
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
