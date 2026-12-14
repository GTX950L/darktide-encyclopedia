/* ============================================================
 * 暗潮档案 · 数据规范与启动校验
 * 条目分五类：character / faction / update / mission / concept（预留）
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
      role: '身份标签，直接显示在卡片上：审判官 / 拷问官 / 阐释官 / 舰长 / 军士长 / 技术考古学家 / 军需官 / 军械商 / 灵能者 / 驾驶员 / 叛军指挥官 / Boss',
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
      keyFigures: '关键人物 id 数组',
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
      keyFigures: '出场人物 id 数组'
    }
  },
  faction: {
    必填: ['id', 'name', 'en', 'camp', 'brief'],
    说明: { parent: '上级势力 id（可选）', badge: '汉字徽标' }
  }
};

window.validateDB = function (db) {
  const errors = [], warns = [];
  const ids = { faction: new Set(), character: new Set(), update: new Set(), mission: new Set() };
  const dup = (kind, id) => { if (ids[kind].has(id)) errors.push(`[${kind}] id 重复: ${id}`); ids[kind].add(id); };

  db.factions.forEach(f => { if (!f.id || !f.name) errors.push('[faction] 缺少 id/name'); dup('faction', f.id); });
  db.updates.forEach(u => {
    if (!u.id || !u.name) errors.push('[update] 缺少 id/name');
    dup('update', u.id);
    if (typeof u.sort !== 'number') errors.push(`[update] ${u.id} 缺少数字 sort`);
  });
  db.missions.forEach(m => {
    if (!m.id || !m.name) errors.push('[mission] 缺少 id/name');
    dup('mission', m.id);
    if (!ids.update.has(m.update)) errors.push(`[mission] ${m.id} 引用了不存在的版本: ${m.update}`);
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

  console.log(`%c${errors.length ? '❌ 数据校验未通过' : '✅ 数据校验通过'}  人物 ${db.characters.length} / 版本 ${db.updates.length} / 任务 ${db.missions.length} / 势力 ${db.factions.length}`, 'font-weight:600');
  errors.forEach(m => console.error(m));
  warns.forEach(m => console.warn(m));
  return { errors, warns };
};
