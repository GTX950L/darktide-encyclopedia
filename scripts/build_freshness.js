#!/usr/bin/env node
/* 过期待复核清单（构筑栏目）：node scripts/build_freshness.js
 * 只作提醒（warn），不挂 validate.js、不让 CI 红——大补丁提交不该把 CI 打断。
 * 逻辑：
 *  - 当前补丁 = updates.js 里 sort 最大且 patch ≠「—」的版本号（只做相等比对，不做版本排序：补丁集合里有 1.2.x 这类写法）
 *  - 列出 build.patch ≠ 当前补丁 的构筑卡，以及 tree.patch ≠ 当前补丁 的树
 *  - 顺带列出 refs 里 updated 早于当前补丁上线日期的社区参考
 *  - 按「复核工作量」（该职业卡数 × mechanics 条数）降序
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const files = [
  'schema.js', 'pinyin.js', 'factions.js', 'zones.js', 'codex.js', 'classes.js',
  'origins.js', 'dialogue.js', 'lines.js', 'quotes.js', 'missions.js', 'updates.js', 'characters.js',
  'weapons.js', 'trees.js', 'builds.js'
];
const sandbox = { window: {}, console: { log() {}, error() {}, warn() {} } };
vm.createContext(sandbox);
for (const f of files) {
  const p = path.join(root, 'data', f);
  if (!fs.existsSync(p)) { console.error(`✗ 缺少数据文件 data/${f}`); process.exit(1); }
  vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
}
const DB = sandbox.window.DB || {};
const TREES = sandbox.window.TREES || {};
const updates = (DB.updates || []).slice().sort((a, b) => b.sort - a.sort);
const latest = updates.find(u => u.patch && u.patch !== '—');
const cur = latest ? latest.patch : '—';
const curDate = latest ? latest.date : '';
const pad = (s, n) => String(s == null ? '' : s).padEnd(n, ' ');
const w = s => [...String(s)].length + [...String(s)].reduce((n, ch) => n + (/[\u4e00-\u9fff]/.test(ch) ? 1 : 0), 0); // 中文按 2 列估
const padw = (s, n) => { s = String(s == null ? '' : s); const gap = n - w(s); return s + ' '.repeat(Math.max(0, gap)); };

console.log(`当前补丁：${cur}（${curDate}）`);
const builds = DB.builds || [];
const staleBuilds = builds.filter(b => b.patch !== cur);
const staleTrees = Object.keys(TREES).filter(k => TREES[k].patch !== cur);
const mechCount = b => (b.mechanics || []).length;
const workload = b => mechCount(b) * (1 + ((DB.builds || []).filter(x => x.class === b.class).length - 1) * 0.5);

console.log(`\n一、待复核构筑卡（${staleBuilds.length} / 共 ${builds.length}）`);
if (!staleBuilds.length) console.log('  （无）');
else {
  console.log('  ' + padw('构筑 id', 34) + padw('职业', 14) + padw('卡内补丁', 10) + padw('核对日期', 12) + padw('mechan 数', 9) + '复核量');
  staleBuilds.slice().sort((a, b) => workload(b) - workload(a)).forEach(b => {
    console.log('  ' + padw(b.id, 34) + padw(b.class, 14) + padw(b.patch, 10) + padw(b.checked, 12) + padw(mechCount(b), 9) + workload(b).toFixed(1));
  });
  console.log('  → 复核流程：读 revs 最后一项 → 回游戏内描述 / 官方补丁逐条核 mechanics 与树节点 → 升 patch、checked、追加 revs 后再跑本脚本确认离队。');
}

console.log(`\n二、待复核天赋树（${staleTrees.length} / 共 ${Object.keys(TREES).length}）`);
if (!staleTrees.length) console.log('  （无）');
else staleTrees.forEach(k => {
  const t = TREES[k];
  const n = (t.nodes || []).length;
  console.log(`  ${padw(k, 18)} 树补丁 ${padw(t.patch, 10)} 核对 ${padw(t.checked, 12)} 节点 ${n}`);
});
const missingTrees = (DB.classes || []).filter(k => !TREES[k.id]).map(k => k.id);
if (missingTrees.length) console.log(`  （尚未绘制的树：${missingTrees.join('、')} —— 当前 8 职业应已全覆盖，出现即为数据缺口）`);

console.log('\n三、可能过旧的社区参考（refs.updated 早于当前补丁上线日）');
if (!curDate) console.log('  （当前补丁无上线日期，跳过）');
else {
  let n = 0;
  builds.forEach(b => (b.refs || []).forEach(r => {
    if (r.updated && r.updated < curDate) { n++; console.log(`  ${padw(b.id, 34)} ${padw(r.site, 14)} updated ${r.updated} · ${r.url}`); }
  }));
  if (!n) console.log('  （无）');
}

const staleTotal = staleBuilds.length + staleTrees.length;
if (staleTotal) console.log(`\n⚠ 待复核：${staleBuilds.length} 张构筑卡 + ${staleTrees.length} 棵树（warn，不影响退出码）。`);
else console.log('\n✅ 构筑卡与树全部在期。');
process.exit(0);
