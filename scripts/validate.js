#!/usr/bin/env node
/* 一键校验：node scripts/validate.js
 * 依次加载 data/*.js 与 data/corpus/*.js，调用 schema.js 的 validateDB() 与 validateCorpus()；有 errors 退出码 1，可接 CI。
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const files = [
  'schema.js', 'pinyin.js', 'factions.js', 'zones.js', 'codex.js', 'classes.js',
  'origins.js', 'dialogue.js', 'lines.js', 'quotes.js', 'en/codex.js', 'missions.js', 'updates.js', 'characters.js',
  'weapons.js', 'weapon-library.js', 'weapon-details.js', 'trees.js', 'tree-reviews.js', 'builds.js',
  'corpus/missions.js', 'corpus/hub.js', 'corpus/events.js'
];

const sandbox = { window: {}, console: { log() {}, error() {}, warn() {} } };
vm.createContext(sandbox);
for (const f of files) {
  const p = path.join(root, 'data', f);
  try {
    vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
  } catch (e) {
    console.error(`✗ 语法错误 ${f}: ${e.message}`);
    process.exit(1);
  }
}

const DB = sandbox.window.DB || {};
const res = sandbox.window.validateDB(DB);
const wres = typeof sandbox.window.validateWeaponLibrary === 'function'
  ? sandbox.window.validateWeaponLibrary(sandbox.window.WEAPON_LIBRARY, sandbox.window.WEAPON_DETAILS)
  : { errors: ['validateWeaponLibrary 缺失'], warns: [], stats: null };
const kres = typeof sandbox.window.validateBuildKits === 'function'
  ? sandbox.window.validateBuildKits(DB, sandbox.window.WEAPON_LIBRARY, sandbox.window.WEAPON_DETAILS)
  : { errors: ['validateBuildKits 缺失'], warns: [], stats: null };
const cres = typeof sandbox.window.validateCorpus === 'function' ? sandbox.window.validateCorpus(DB) : { errors: ['validateCorpus 缺失'], warns: [], stats: null };
const tres = typeof sandbox.window.validateTreeReviews === 'function'
  ? sandbox.window.validateTreeReviews(sandbox.window.TREES, sandbox.window.TREE_REVIEWS, sandbox.window.TREE_GRADES)
  : { errors: ['validateTreeReviews 缺失'], warns: [], stats: null };
const sum = {
  '人物': DB.characters ? DB.characters.length : 0,
  '版本': DB.updates ? DB.updates.length : 0,
  '任务': DB.missions ? DB.missions.length : 0,
  '区域': DB.zones ? DB.zones.length : 0,
  '势力': DB.factions ? DB.factions.length : 0,
  '词条': DB.codex ? DB.codex.length : 0,
  '职业': DB.classes ? DB.classes.length : 0,
  '出身': DB.origins ? DB.origins.length : 0,
  '场景': DB.scenes ? DB.scenes.length : 0,
  '台词': sandbox.window.LINES ? sandbox.window.LINES.length : 0,
  '武器': DB.weapons ? DB.weapons.length : 0,
  '构筑': DB.builds ? DB.builds.length : 0,
  '树': sandbox.window.TREES ? Object.keys(sandbox.window.TREES).length : 0
};
console.log((res.errors.length ? '❌' : '✅') + ' 校验结果：' + Object.entries(sum).map(([k, v]) => `${k} ${v}`).join(' · '));
console.log(`errors ${res.errors.length} / warns ${res.warns.length}`);
res.errors.forEach(e => console.log('  E ' + e));
res.warns.forEach(w => console.log('  W ' + w));
if (wres && wres.stats) {
  console.log(`武器库：${wres.stats.weapons} 把 / 家族 ${wres.stats.families} / 伤害表 ${wres.stats.damage} / 祝福 ${wres.stats.traits} / 专长 ${wres.stats.perks}；errors ${wres.errors.length} / warns ${wres.warns.length}`);
  wres.errors.forEach(e => console.log('  E ' + e));
  wres.warns.slice(0, 10).forEach(w => console.log('  W ' + w));
  if (wres.warns.length > 10) console.log(`  W … 其余 ${wres.warns.length - 10} 条告警省略`);
} else if (wres && wres.errors.length) console.log('武器库校验：' + wres.errors.join('; '));
if (kres && kres.stats) {
  console.log(`配装 kit：${kres.stats.builds} 张卡 / ${kres.stats.slots} 槽 / 祝福 ${kres.stats.bless} 条 / 专长 ${kres.stats.perk} 条；errors ${kres.errors.length} / warns ${kres.warns.length}`);
  kres.errors.forEach(e => console.log('  E ' + e));
  kres.warns.slice(0, 10).forEach(w => console.log('  W ' + w));
} else if (kres && kres.errors.length) console.log('配装 kit 校验：' + kres.errors.join('; '));
const st = cres.stats;
if (st) console.log(`语料：任务 ${st.missions}（${st.missionPages} 页）+ 舰上 ${st.hub} + 活动 ${st.events} = ${st.missions + st.hub + st.events} 条；已有中译 ${st.zh} 条；errors ${cres.errors.length} / warns ${cres.warns.length}`);
cres.errors.forEach(e => console.log('  E ' + e));
cres.warns.slice(0, 10).forEach(w => console.log('  W ' + w));
if (cres.warns.length > 10) console.log(`  W … 其余 ${cres.warns.length - 10} 条告警省略`);
if (tres && tres.stats) {
  const bg = Object.entries(tres.stats.byGrade).map(([k, v]) => `${k} ${v}`).join(' / ');
  console.log(`天赋点评：${tres.stats.classes} 职业 / 已点评 ${tres.stats.reviewed} / 节点 ${tres.stats.nodes}（${bg}）；errors ${tres.errors.length} / warns ${tres.warns.length}`);
  tres.errors.slice(0, 10).forEach(e => console.log('  E ' + e));
  if (tres.errors.length > 10) console.log(`  E … 其余 ${tres.errors.length - 10} 条省略`);
  tres.warns.slice(0, 10).forEach(w => console.log('  W ' + w));
} else if (tres && tres.errors.length) console.log('天赋点评校验：' + tres.errors.join('; '));
process.exit((res.errors.length + wres.errors.length + kres.errors.length + cres.errors.length + tres.errors.length) ? 1 : 0);
