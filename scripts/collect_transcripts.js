#!/usr/bin/env node
/* 全量台词语料采集：从 Fandom Darktide Wiki 抓取公开转录，生成 data/corpus/{missions,hub,events}.js
 * 用法：node scripts/collect_transcripts.js
 * 本机如报证书错误：NODE_TLS_REJECT_UNAUTHORIZED=0 node scripts/collect_transcripts.js
 * 只抓「公开转录」的 NPC 台词，不解包游戏文件；英文原文按 CC BY-SA 3.0 归属 Fandom 各页面，逐条带来源。
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const API = 'https://warhammer-40k-darktide.fandom.com/api.php';
const WIKI = 'https://warhammer-40k-darktide.fandom.com/wiki/';

/* ---------- 页面清单 ---------- */
const MISSION_PAGES = [
  ['Chasm Logistratum', 'chasm-logistratum', 'Chasm Logistratum'],
  ['Chasm Station HL-16-11', 'chasm-station', 'Chasm Station HL-16-11'],
  ['Consignment Yard', 'consignment-yard-hl17-36', 'Consignment Yard HL-17-36'],
  ['Excise Vault Spireside-13', 'excise-vault-spireside-13', 'Excise Vault Spireside-13'],
  ['Hab Dreyko', 'hab-dreyko', 'Hab Dreyko'],
  ['Smelter Complex', 'smelter-complex', 'Smelter Complex HL-17-36'],
  ['Archivum Sycorax', 'archivum-sycorax', 'Archivum Sycorax'],
  ['Refinery Delta-17', 'refinery-delta-17', 'Refinery Delta-17'],
  ['Relay Station TRS-150', 'relay-station-trs-150', 'Relay Station TRS-150'],
  ['Power Matrix HL-17-36', 'power-matrix-hl17-36', 'Power Matrix HL-17-36'],
  ['Comms-Plex 154/2f', 'comms-plex-154-2f', 'Comms-Plex 154/2f'],
  ['Enclavum Baross', 'enclavum-baross', 'Enclavum Baross'],
  ['Magistrati Oubliette TM8-707', 'magistrati-oubliette', 'Magistrati Oubliette TM8-707'],
  ['Silo Cluster 18-66/a', 'silo-cluster-18-66-a', 'Silo Cluster 18-66/a'],
  ['Vigil Station Oblivium', 'vigil-station-oblivium', 'Vigil Station Oblivium'],
  ['Mercantile HL-70-04', 'mercantile', 'Mercantile HL-70-04'],
  ['Warren 6-19', 'warren-6-19', 'Warren 6-19'],
  ['Ascension Riser 31', 'ascension-riser-31', 'Ascension Riser 31'],
  ['Orthus Offensive', 'orthus-offensive', 'The Orthus Offensive'],
  ['Clandestium Gloriana', 'clandestium-gloriana', 'Clandestium Gloriana'],
  ['Dark Communion', 'dark-communion', 'Dark Communion'],
  ['Rolling Steel', 'rolling-steel', 'Rolling Steel'],
  ['Tancred Bastion', 'tancred-bastion', 'The Tancred Bastion']
];
const HUB_PAGES = ['Alice Hallowette', 'Commissar Dukane', 'Enginseer Kayex-8', 'Explicator Zola', 'Interrogator Rannick', 'Masozi', 'Quartermaster Brunt', 'Sergeant Major Morrow', 'Sire Melk', 'Hadron Omega-7-7', 'Shipmistress Brahms', 'Hestia Prine', 'Inquisitor Grendyl', 'Captain Wolfer'];
const EVENT_PAGES = [
  ['A Day At The Theatre', 'a-day-at-the-theatre', 'theatre-day'],
  ['Unrelenting Hordes', 'unrelenting-hordes', 'unrelenting-hordes'],
  ['Herald of Admonition', 'herald-of-admonition', null],
  ['Test Your Metal', 'test-your-metal', null]
];
const ALL_PAGES = [...new Set([...MISSION_PAGES.map(x => x[0]), ...HUB_PAGES, ...EVENT_PAGES.map(x => x[0])])];

/* ---------- 说话人映射 ---------- */
const SPK = {
  'Morrow': 'morrow', 'Sergeant Major Morrow': 'morrow', 'Sgt. Major Morrow': 'morrow',
  'Zola': 'zola', 'Explicator Zola': 'zola',
  'Hadron': 'hadron', 'Hadron Omega-7-7': 'hadron',
  'Rannick': 'rannick', 'Interrogator Rannick': 'rannick',
  'Masozi': 'masozi', 'Gillia Masozi': 'masozi', 'Flight Lieutenant Masozi': 'masozi',
  'Kayex': 'kayex', 'Kayex-8': 'kayex', 'Enginseer Kayex-8': 'kayex', 'Enginseer Kayex': 'kayex',
  'Dukane': 'dukane', 'Commissar Dukane': 'dukane',
  'Prine': 'prine', 'Sister Prine': 'prine', 'Hestia Prine': 'prine',
  'Sefoni': 'sefoni', 'Brunt': 'brunt', 'Quartermaster Brunt': 'brunt',
  'Melk': 'melk', 'Sire Melk': 'melk', 'Darius Melk': 'melk',
  'Hallowette': 'hallowette', 'Hallowete': 'hallowette', 'Alice Hallowette': 'hallowette', 'Commodore Hallowette': 'hallowette',
  'Brahms': 'brahms', 'Shipmistress Brahms': 'brahms',
  'Wolfer': 'wolfer', 'Captain Wolfer': 'wolfer', 'Biron Wolfer': 'wolfer',
  'Grendyl': 'grendyl', 'Inquisitor Grendyl': 'grendyl',
  'Rinda Karnak': 'rinda-karnak', 'Rinda': 'rinda-karnak',
  'Rodin Karnak': 'rodin-karnak', 'Rodin': 'rodin-karnak',
  'Vortern': 'vortern', 'Marshal Vortern': 'vortern', 'Zorin': 'zorin'
};
const SPK_KEYS = Object.keys(SPK).sort((a, b) => b.length - a.length);
const SPK_ALT = SPK_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');

/* ---------- 文本清洗 ---------- */
function clean(s) {
  return String(s || '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '').replace(/<ref[^>]*\/>/g, '')
    .replace(/\[\[(?:File|Image|Video|Category):[^\]]*\]\]/gi, '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\[https?:\/\/\S+\s+([^\]]+)\]/g, '$1').replace(/\[https?:\/\/\S+\]/g, '')
    .replace(/\{\{[^{}]*\}\}/g, '').replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
    .replace(/'''?/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slugUrl = title => WIKI + encodeURIComponent(title.replace(/ /g, '_'));
const wikiUrl = title => WIKI + title.replace(/ /g, '_');

/* ---------- 现有中译对齐 ---------- */
function loadExistingZh() {
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  vm.createContext(ctx);
  for (const f of ['factions.js', 'zones.js', 'codex.js', 'classes.js', 'origins.js', 'dialogue.js', 'lines.js', 'missions.js', 'updates.js', 'characters.js']) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'), ctx); } catch (e) {}
  }
  const map = new Map();
  // 1) 精编库 lines.js：zh + ref（'bili'）
  (ctx.window.LINES || []).forEach(l => { if (l.zh) map.set(norm(l.text), { zh: l.zh, ref: l.ref || '' }); });
  // 2) 既有语料（含 B 站对齐译文与 zhRef）；重跑时保留，不被覆盖
  for (const f of ['missions.js', 'hub.js', 'events.js']) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', 'corpus', f), 'utf8'), ctx); } catch (e) {}
  }
  const C = ctx.window.CORPUS || {};
  const addLine = l => {
    const k = norm(l.text); if (!k || !l.zh) return;
    const prev = map.get(k);
    map.set(k, { zh: l.zh, ref: l.zhRef || (prev && prev.ref) || '' });
  };
  (C.hub || []).forEach(addLine);
  (C.missions || []).forEach(m => (m.lines || []).forEach(addLine));
  (C.events || []).forEach(e => (e.lines || []).forEach(addLine));
  return map;
}

/* ---------- 抓取 ---------- */
async function fetchPages(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 20) {
    const batch = titles.slice(i, i + 20);
    const url = API + '?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&redirects=1&titles=' + encodeURIComponent(batch.join('|'));
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    (j.query.pages || []).forEach(p => {
      if (p.missing) { console.warn('WARN missing page:', p.title); return; }
      out[p.title] = p.revisions?.[0]?.slots?.main?.content || '';
    });
  }
  return out;
}

/* ---------- 任务页转录表解析 ---------- */
function extractTables(w) {
  const lines = w.split(/\r?\n/);
  const tables = []; let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (/^\{\|/.test(ln)) { cur = { caption: '', lines: [] }; continue; }
    if (/^\|\}/.test(ln)) { if (cur) { tables.push(cur); cur = null; } continue; }
    if (!cur) continue;
    if (/^\|\+/.test(ln)) {
      let cap = clean(ln.replace(/^\|\+/, ''));
      if (!cap && lines[i + 1] && !/^[|!{]/.test(lines[i + 1])) { cap = clean(lines[i + 1]); cur.skipNext = true; }
      cur.caption = cap;
      continue;
    }
    if (cur.skipNext && !cur.caption) continue;
    if (cur.skipNext) { cur.skipNext = false; continue; }
    cur.lines.push(ln);
  }
  return tables;
}
function parseTable(t) {
  const rows = []; let row = null; let cell = null;
  const flushCell = () => { if (row && cell) { row.cells.push(cell); cell = null; } };
  const flushRow = () => { flushCell(); if (row && row.cells.length) rows.push(row); row = null; };
  for (const raw of t.lines) {
    if (/^\|-/.test(raw)) { flushRow(); row = { cells: [] }; continue; }
    if (/^!/.test(raw)) {
      if (!row) row = { header: true, cells: [] };
      flushCell();
      raw.replace(/^!/, '').split('!!').forEach(p => row.cells.push({ raw: p }));
      continue;
    }
    if (/^\|/.test(raw)) {
      flushCell();
      if (!row) row = { cells: [] };
      row.cells.push({ raw: raw.replace(/^\|/, '') });
      continue;
    }
    if (row && row.cells.length) row.cells[row.cells.length - 1].raw += '\n' + raw;
  }
  flushRow();
  return rows;
}
function cellInfo(raw) {
  let attrs = '', content = raw;
  const m = raw.match(/^\s*((?:rowspan|colspan|style|class|bgcolor|align|width)\s*=\s*"[^"]*"\s*)+(\|)/i);
  if (m) { attrs = m[1]; content = raw.slice(m[0].length); }
  return { rowspan: Number((attrs.match(/rowspan\s*=\s*"?(\d+)/i) || [])[1] || 1), colspan: Number((attrs.match(/colspan\s*=\s*"?(\d+)/i) || [])[1] || 1), text: content };
}
function speakerOfHeader(h) {
  const t = clean(h);
  if (SPK[t]) return SPK[t];
  const key = SPK_KEYS.find(k => t === k || t.startsWith(k + '(') || t.startsWith(k + ' /'));
  return key ? SPK[key] : null;
}
function parseMissionPage(page, w) {
  const out = [];
  const tables = extractTables(w);
  const hdrRe = new RegExp('^\\s*!\\s*(' + SPK_KEYS.join('|') + ')', 'm');
  const dlgTables = tables.filter(t => !/Player|Old/i.test(t.caption) && (/Transcript|Dialogue/i.test(t.caption) || hdrRe.test(t.lines.join('\n'))));
  for (const t of dlgTables) {
    const rows = parseTable(t);
    let headers = [], startIdx = 0;
    if (rows.length && (rows[0].header || /area|objective|dialogue/i.test(clean(rows[0].cells[0]?.raw || '')))) { headers = rows[0].cells.map(c => clean(c.raw)); startIdx = 1; }
    const speakerCols = headers.map(speakerOfHeader);
    let area = '';
    // 逐行展开 rowspan / colspan（表格首列的 rowspan 会让后续行少一个单元格，必须补齐列位）
    let pending = {};
    for (let ri = startIdx; ri < rows.length; ri++) {
      const inCells = rows[ri].cells.map(c => cellInfo(c.raw));
      const grid = []; let ci = 0, col = 0;
      while (ci < inCells.length || Object.keys(pending).length) {
        if (pending[col]) {
          grid[col] = pending[col].cell; pending[col].left--;
          if (pending[col].left <= 0) delete pending[col];
          col++; continue;
        }
        if (ci >= inCells.length) {
          const next = Object.keys(pending).map(Number).filter(k => k >= col).sort((a, b) => a - b)[0];
          if (next === undefined) break;
          col = next; continue;
        }
        const c = inCells[ci++]; grid[col] = c;
        if (c.rowspan > 1) pending[col] = { left: c.rowspan - 1, cell: c };
        if (c.colspan > 1) { for (let k = 1; k < c.colspan; k++) grid[col + k] = { skip: true }; col += c.colspan; } else col++;
      }
      grid.forEach((c, ci) => {
        if (!c || c.skip) return;
        const rawTxt = c.text.replace(/\r/g, '');
        let txt = clean(rawTxt).replace(/\s+#\s+[\s\S]*$/, '').replace(/^\s*[#*]?\s*Player\s*:[\s\S]*$/i, '');
        if (!txt) return;
        const looksArea = ci === 0 && !new RegExp('^(' + SPK_ALT + ')\\s*:').test(txt);
        if (looksArea && (headers.length > 2 || /^[(\[]|Intro|Objective|Extract|Escape|Survive|Reach|Find|Kill|Defend|Head|Proceed|Wait|Enter|Exit|Destroy|Secure|Restore|Activate|Start|Return|Eliminate|Interrogate|Hack|Plant|Open|Unlock|Search|Collect|Gather|Investigate|Deliver|Repair|Power|Lower|Raise|Access|Board|Cross|Begin|Finish|End/i.test(txt))) { area = txt.slice(0, 90); return; }
        // 单元格里可能有多条「说话人: 文本」或纯文本（列头即说话人）
        const segs = [];
        const multi = rawTxt.split(/\n(?=\s*(?:'''?)?(?:\[\[)?)/).map(x => clean(x)).filter(Boolean);
        const wholeHasPrefix = new RegExp('(?:^|\\s)(' + SPK_ALT + ')\\s*:').test(txt);
        if (wholeHasPrefix) {
          const re = new RegExp('(?:^|\\s)(' + SPK_ALT + ')\\s*:\\s*', 'g');
          const ms = [...txt.matchAll(re)];
          ms.forEach((m, k) => {
            const st = m.index + m[0].length;
            const en = k + 1 < ms.length ? ms[k + 1].index : txt.length;
            segs.push({ who: SPK[m[1]], body: txt.slice(st, en).trim() });
          });
        } else {
          // 列头是联合列（如 Hadron(+Kayex & Wolfer)）时不猜；纯文本按列头归属
          if (!speakerCols[ci]) return;
          if (/^[A-Z][A-Za-z]+(\s+[A-Z][A-Za-z]+)?\s*:/.test(txt) && !SPK[txt.split(':')[0].trim()]) return; // 未知说话人
          segs.push({ who: speakerCols[ci], body: txt });
        }
        for (const seg of segs) {
          for (let v of seg.body.split(/\s+\/\s+/)) {
            v = v.trim().replace(/^\*+\s*/, '');
            if (v.length < 3) continue;
            if (/^(Player|Players|All|Everyone)\b/i.test(v)) continue;
            if (/^[A-Z][A-Za-z]+(\s+[A-Za-z]+)?\s*:/.test(v) && !SPK[v.split(':')[0].trim()]) { v = v.replace(/^[^:]+:\s*/, ''); }
            if (v.length < 3) continue;
            out.push({ area: area || '', who: seg.who, text: v });
          }
        }
      });
    }
  }
  // Orthus 这类自由格式：*Speaker: text 或 Speaker: text
  if (!out.length) {
    for (const raw of w.split(/\r?\n/)) {
      const m = raw.match(/^\*?\s*(Rannick|Zola|Rodin Karnak|Rinda Karnak|Wolfer|Morrow|Hadron|Masozi|Kayex|Dukane)\s*:\s*(.+)$/);
      if (!m) continue;
      const txt = clean(m[2]);
      if (txt.length < 3) continue;
      out.push({ area: '', who: SPK[m[1]], text: txt.replace(/^\*+\s*/, '') });
    }
  }
  return out;
}

/* ---------- Vox Chatter 与活动页解析 ---------- */
function parseVoxChatter(w) {
  const out = [];
  for (const raw of w.split(/\r?\n/)) {
    const m = raw.match(/^\*\s*'''(.+?)'''\s*[:：]\s*(.+)$/);
    if (!m) continue;
    const sp = clean(m[1]);
    let txt = clean(m[2]);
    if (!txt) continue;
    // 有些页面把下一条 *Speaker: 粘在同一行，拆开
    const glued = txt.match(/^(.+?)\*([A-Z][A-Za-z]+(?:\s+[A-Z][A-Za-z]+)?)\s*:\s*(.+)$/);
    if (glued) {
      out.push({ who: SPK[sp] || null, speaker: SPK[sp] ? null : sp, text: glued[1].trim() });
      out.push({ who: SPK[glued[2]] || null, speaker: SPK[glued[2]] ? null : glued[2], text: glued[3].trim() });
    } else {
      out.push({ who: SPK[sp] || null, speaker: SPK[sp] ? null : sp, text: txt });
    }
  }
  return out.filter(x => x.text && x.text.length >= 3 && (x.who || x.speaker));
}
function parseEventPage(pageId, w, zhMap) {
  const raw = [];
  for (const l of parseVoxChatter(w)) raw.push({ ...l, area: '' });
  if (pageId === 'herald-of-admonition') {
    // Mission Transcript 表：!Area/Objective | !Dialogue；单元格里每行 "Speaker: text" 或 "Speaker: a / b"
    const tables = extractTables(w).filter(t => /Transcript|Dialogue/i.test(t.caption));
    for (const t of tables) {
      for (const row of parseTable(t)) {
        for (const cell of row.cells) {
          for (const line of cell.raw.split(/\r?\n/)) {
            const txt = clean(line);
            const m = txt.match(/^(Rinda Karnak|Zola|Mysterious Cultist|Rodin Karnak|Wolfer|Rannick)\s*:\s*(.+)$/);
            if (!m) continue;
            let body = m[2].split('|}')[0].split('|-')[0].trim();
            for (let part of body.split(/\s+\/\s+/)) {
              part = part.trim().replace(/^["“]+|["”]+$/g, '');
              if (part.length < 3) continue;
              const who = SPK[m[1]] || null;
              raw.push({ area: 'Mission Dialogue', who, speaker: who ? null : m[1], text: part });
            }
          }
        }
      }
    }
  }
  const out = []; const seen = new Set();
  for (const x of raw) {
    const k = norm(x.text); if (!k || seen.has(k)) continue; seen.add(k);
    const ex = zhMap.get(k);
    const o = { who: x.who, speaker: x.speaker || undefined, area: x.area || undefined, text: x.text, zh: (ex && ex.zh) || '' };
    if (ex && ex.zh && ex.ref) o.zhRef = ex.ref;
    out.push(o);
  }
  return out;
}

/* ---------- 主流程 ---------- */
(async () => {
  const zhMap = loadExistingZh();
  console.log('fetching', ALL_PAGES.length, 'pages ...');
  const pages = await fetchPages(ALL_PAGES);
  console.log('fetched', Object.keys(pages).length);

  /* missions */
  const missions = [];
  for (const [page, id, name] of MISSION_PAGES) {
    const w = pages[page] || pages[name] || '';
    if (!w) { console.warn('WARN no page for mission', page); continue; }
    const raw = parseMissionPage(page, w);
    const seen = new Set(); const lines = [];
    for (const x of raw) {
      const k = norm(x.text); if (!k || seen.has(k)) continue; seen.add(k);
      const item = { who: x.who, text: x.text };
      if (x.area) item.area = x.area;
      const ex = zhMap.get(k); if (ex && ex.zh) { item.zh = ex.zh; if (ex.ref) item.zhRef = ex.ref; }
      lines.push(item);
    }
    missions.push({ id, name, page, url: wikiUrl(page), lines });
    console.log('mission', id, lines.length);
  }

  /* hub vox chatter */
  const hub = []; const hubSeen = new Set();
  for (const page of HUB_PAGES) {
    const w = pages[page] || ''; if (!w) continue;
    for (const x of parseVoxChatter(w)) {
      if (!x.who) continue;
      const k = norm(x.text); if (!k || hubSeen.has(k)) continue; hubSeen.add(k);
      const item = { who: x.who, text: x.text };
      const ex = zhMap.get(k); if (ex && ex.zh) { item.zh = ex.zh; if (ex.ref) item.zhRef = ex.ref; }
      item.src = page;
      item.url = wikiUrl(page);
      hub.push(item);
    }
  }
  console.log('hub', hub.length);

  /* events */
  const events = [];
  for (const [page, id, eventId] of EVENT_PAGES) {
    const w = pages[page] || ''; if (!w) continue;
    const lines = parseEventPage(id, w, zhMap).filter(x => x.who || x.speaker);
    // Test Your Metal 只有玩家性格角色 Swagger 的台词，非 NPC → 保留但 who 为空且标注
    events.push({ id, name: page, eventId: eventId || undefined, page, url: wikiUrl(page), lines });
    console.log('event', id, lines.length);
  }

  const HEAD = '/* 自动生成：scripts/collect_transcripts.js。英文台词原文来自 Fandom Darktide Wiki（CC BY-SA 3.0），逐条附来源页 url；中译按站点 CC BY-NC-SA 4.0，未译者缺省。 */\nwindow.CORPUS = window.CORPUS || {};\n';
  const dir = path.join(ROOT, 'data', 'corpus');
  fs.mkdirSync(dir, { recursive: true });
  const write = (name, key, arr) => {
    const file = path.join(dir, name);
    const json = arr.map(o => JSON.stringify(o)).join(',\n');
    fs.writeFileSync(file, HEAD + 'window.CORPUS.' + key + ' = [\n' + json + '\n];\n');
    console.log('wrote', name, (fs.statSync(file).size / 1024).toFixed(0) + 'KB');
  };
  write('missions.js', 'missions', missions);
  write('hub.js', 'hub', hub);
  write('events.js', 'events', events);
  const totalM = missions.reduce((s, m) => s + m.lines.length, 0);
  const totalE = events.reduce((s, e) => s + e.lines.length, 0);
  const withZh = missions.reduce((s, m) => s + m.lines.filter(l => l.zh).length, 0) + hub.filter(l => l.zh).length + events.reduce((s, e) => s + e.lines.filter(l => l.zh).length, 0);
  console.log('TOTAL', totalM + hub.length + totalE, '(missions', totalM, 'hub', hub.length, 'events', totalE + ')', 'with zh', withZh);
})().catch(e => { console.error(e); process.exit(1); });
