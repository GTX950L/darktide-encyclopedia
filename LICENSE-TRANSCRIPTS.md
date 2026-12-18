# 台词语料来源与许可（data/corpus/）

`data/corpus/missions.js`、`hub.js`、`events.js` 由 `scripts/collect_transcripts.js` 从 Fandom Darktide Wiki 抓取公开转录生成，属于 **全量公开台词语料**，不是站点精编台词库（`data/lines.js`）。

## 来源与授权

- **英文原文**：来自 [Warhammer 40K Darktide Wiki（Fandom）](https://warhammer-40k-darktide.fandom.com/) 各任务页的 Mission Transcript、人物页的 Vox Chatter、活动页的 Quotes / Mission Dialogue。Fandom 社区 Wiki 文本默认按 **CC BY-SA 3.0** 授权（以各页面页脚为准）。
  - 每一条语料在数据里带来源页 `url` / `src`，页面 UI（台词库）逐条显示来源页链接。
  - 依 CC BY-SA 的相同方式共享要求，**英文台词原文部分继续按 CC BY-SA 3.0 提供**，不并入本站的 CC BY-NC-SA 授权。
  - 这是非官方粉丝项目，与 Games Workshop / Fatshark 无关联；游戏台词版权归其所有。如权利人提出异议，将按通知移除相应内容。
- **中文翻译**（`zh` 字段）：由本站自行翻译，按 **CC BY-NC-SA 4.0** 授权。尚未翻译的条目没有 `zh` 字段，UI 标注「中译待补」。
- **不包含**：玩家角色台词（任务页 Player Dialogue 性格分列表、List of Quotes (Player Conversations) 等）、未公开的游戏音频/本地化文件（本站不解包游戏文件）；Mortis Trials 记忆回声、信任过场等暂无公开逐句转录的内容仍缺。

## 采集与校验

```bash
node scripts/collect_transcripts.js     # 重新抓取并生成 data/corpus/*.js（本机证书报错时前置 NODE_TLS_REJECT_UNAUTHORIZED=0）
node scripts/validate.js                # 含语料校验：id、who、来源 url、eventId、重复台词告警
```

- 语料字段：任务 `{ id, name, page, url, lines:[{who, area?, text, zh?}] }`；舰上 `{ who, text, zh?, src, url }`；活动 `{ id, name, eventId?, page, url, lines:[{who|null, speaker?, area?, text, zh?}] }`。
- 说话人为空的条目（如 Herald of Admonition 的无名教徒）记 `who: null` 并写 `speaker`。
- 解析器会展开表格 `rowspan/colspan`、拆分 ` / ` 变体、清理 wiki 标记、剔除 `# Player` 玩家行；英文保留转录中的拼写与标点。
