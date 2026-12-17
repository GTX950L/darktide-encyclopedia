/* 统计英文覆盖层覆盖率并做结构校验：node scripts/en_coverage.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console: { log(){}, error(){}, warn(){} } };
vm.createContext(ctx);
['schema.js','pinyin.js','factions.js','zones.js','codex.js','classes.js','origins.js','dialogue.js','lines.js','quotes.js','missions.js','updates.js','characters.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, 'data', f), 'utf8'), ctx));
const enDir = path.join(root, 'data', 'en');
fs.readdirSync(enDir).filter(f => f.endsWith('.js')).sort()
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(enDir, f), 'utf8'), ctx));
const DB = ctx.window.DB, EN = ctx.window.EN || {};
const map = { codex:'codex', characters:'characters', missions:'missions', zones:'zones', factions:'factions', updates:'updates', classes:'classes', origins:'origins', scenes:'scenes' };
let total = 0, done = 0, secAll = 0, errs = [];
for (const k of Object.keys(map)) {
  const arr = DB[k] || [], e = EN[k] || {};
  let d = 0;
  for (const x of arr) {
    const t = e[x.id];
    if (t) {
      d++;
      if (!t.name || !t.brief) errs.push(k + ':' + x.id + ' missing name/brief');
      if (t.sections && t.sections.length !== (x.sections || []).length) errs.push(k + ':' + x.id + ' sections mismatch');
      (t.sections || []).forEach((s, i) => { if (!Array.isArray(s) || s.length !== 2 || !s[0] || !s[1]) errs.push(k + ':' + x.id + '#' + i + ' bad section'); });
      secAll += (t.sections || []).length;
    }
  }
  Object.keys(e).forEach(id => { if (!arr.some(x => x.id === id)) errs.push(k + ':' + id + ' unknown id'); });
  total += arr.length; done += d;
  console.log((k + '                ').slice(0, 12), d + '/' + arr.length);
}
console.log('TOTAL', done + '/' + total, ((done / total) * 100).toFixed(1) + '%', '| translated sections:', secAll, '| structure errors:', errs.length);
if (errs.length) { errs.forEach(e => console.log('  E', e)); process.exit(1); }
