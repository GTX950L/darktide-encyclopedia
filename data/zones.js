/* 区域。key 必须与 missions.js 里的 zone 字符串完全一致，校验器会逐条比对。 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [], zones: [], codex: [] };
window.DB.zones = window.DB.zones || [];

window.DB.zones.push(
  {
    id: 'prologue',
    type: 'zone',
    key: '序章 · 坦瑞德堡号',
    name: '坦瑞德堡号',
    en: 'The Tancred Bastion',
    badge: '序',
    code: 'Prologue',
    brief: '押送第六团指挥层的囚船，教学关，也是一切的开端。',
    sections: [
      { h: '位置', s: 0, p: '不在特提恩地表，而是亚托玛主星轨道上的运输船。玩家以囚犯身份在此登场，第六团突袭劫船救走沃尔弗。' }
    ],
    sources: ['游戏内序章', '官方发售公告'],
    updated: '2026-12-14'
  },
  {
    id: 'chasm-terminus',
    type: 'zone',
    key: 'Chasm Terminus · 隘口枢纽',
    name: '隘口枢纽',
    en: 'Chasm Terminus',
    badge: '隘',
    code: 'Transit Hub HL-16-11',
    brief: '巢都的交通咽喉：换乘站、居住区、后勤货场挤在同一片立体结构里。',
    sections: [
      { h: '地理', s: 0, p: '交通枢纽区（Transit Hub HL-16-11），列车、升降机与步行通道层层交叠，是特提恩人流与货流的交汇点。' },
      { h: '战况', s: 0, p: '本体阶段的主要战场：隘口站、德雷科居住区、隘口后勤处都在此。2023 年又加入升降机 31 号的晶柱拦截。' }
    ],
    sources: ['官方区域说明', '社区地图整理'],
    updated: '2026-12-14'
  },
  {
    id: 'hourglass',
    type: 'zone',
    key: 'Hourglass · 沙漏区',
    name: '沙漏区',
    en: 'The Hourglass',
    aliases: ['沙漏港'],
    badge: '沙',
    code: 'Freight Port HL-32-2',
    brief: '货运港区：运河、货栈与精炼设施，脏活都从这里进出。',
    sections: [
      { h: '地理', s: 0, p: '货运港（Freight Port HL-32-2），以运河与货栈为主，水面与码头构成独特的低视野走廊。' },
      { h: '战况', s: 0, p: '赃物库的货桶、德尔塔精炼厂、中继站 TRS-150 三个任务集中在此，兼具突袭与破坏两类目标。' }
    ],
    sources: ['官方区域说明', '社区地图整理'],
    updated: '2026-12-14'
  },
  {
    id: 'metalfab-36',
    type: 'zone',
    key: 'Metalfab 36 · 金属厂 36',
    name: '金属厂 36',
    en: 'Metalfab 36',
    badge: '金',
    code: 'Manufactory HL-17-36',
    brief: '重工业制造区：冶炼炉、电力矩阵与货运场，帝国战争机器的车间。',
    sections: [
      { h: '地理', s: 0, p: '制造厂区（Manufactory HL-17-36），高温、蒸汽与大型机械，交火距离从贴脸走廊到开阔厂房都有。' },
      { h: '战况', s: 0, p: '货运场的补给列车、电力矩阵的电池搬运、冶炼厂的正面试探，是三条节奏完全不同的任务线。' }
    ],
    sources: ['官方区域说明', '社区地图整理'],
    updated: '2026-12-14'
  },
  {
    id: 'throneside',
    type: 'zone',
    key: 'Throneside · 王座区',
    name: '王座区',
    en: 'Throneside',
    badge: '座',
    code: 'Habzone HL-19-24',
    brief: '巢都上层：行政、档案与贵族居所，腐化的另一条入口在账本里。',
    sections: [
      { h: '地理', s: 0, p: '居住区（Habzone HL-19-24），位置更靠上，建筑更高、视野更开，与下层的逼仄形成对照。' },
      { h: '战况', s: 0, p: '通讯复合体、巴洛斯飞地与赛科拉克斯档案馆都在此，也是亚托玛贵族与腐化勾连的线索层。' }
    ],
    sources: ['官方区域说明', '社区地图整理'],
    updated: '2026-12-14'
  },
  {
    id: 'torrent',
    type: 'zone',
    key: 'The Torrent · 激流区',
    name: '激流区',
    en: 'The Torrent',
    aliases: ['狂潮区'],
    badge: '激',
    code: 'Habzone HL-18-66',
    brief: '中下层居住区，水道与筒仓密集，全篇最拥挤的巷战都在这里。',
    sections: [
      { h: '地理', s: 0, p: '居住区（Habzone HL-18-66），供水系统与水处理设施贯穿全区，筒仓、铁丝网与窄巷让队形很难展开。' },
      { h: '战况', s: 0, p: '法庭密牢、筒仓群、遗忘监测站，以及卡纳克双胞胎的 Orthus 攻势，四个任务覆盖刺杀、打击、谍报与 Boss。' }
    ],
    sources: ['官方区域说明', '社区地图整理'],
    updated: '2026-12-14'
  },
  {
    id: 'carnival',
    type: 'zone',
    key: 'The Carnival · 狂欢区',
    name: '狂欢区',
    en: 'The Carnival',
    badge: '欢',
    code: 'The Carnival',
    brief: '声色街区：兴奋剂、赌局与教派「赐福」一起流通，腐化最像娱乐的地方。',
    sections: [
      { h: '地理', s: 0, p: '特提恩的娱乐与灰色交易街区，商业区、窄巷、场馆与地下通道交错，人口密度极高。' },
      { h: '战况', s: 0, p: '2023 年「叛徒诅咒」开区，商业区取样、窄巷扫描，2024 年「阴森协议」又把黑暗圣餐放回最深处。' }
    ],
    sources: ['Fatshark 官方公告（2023-11 / 2024-12）', '官方关卡设计日志'],
    updated: '2026-12-14'
  },
  {
    id: 'void-omega-12',
    type: 'zone',
    key: 'Inter-Zone Void Sector Ω-12',
    name: '跨区虚空地带 Ω-12',
    en: 'Inter-Zone Void Sector Omega-12',
    badge: '虚',
    code: 'Ω-12',
    brief: '巢都区与区之间的空腔地带，藏着不属于常规街区的隐秘设施。',
    sections: [
      { h: '地理', s: 0, p: '不在特提恩常规街区序列里，而是跨区之间的虚空地带。空间尺度与光照条件都和巢都内部不同。' },
      { h: '战况', s: 0, p: '仅「隐秘所·格洛丽安娜」一个任务：2024-06-25「机械神的秘密」上线，目标是唤醒沉睡的机械教铸造复合体（此前预告名 Atelium Foundryplex Omega V）；旧名已并入该任务，不再单列区域。' }
    ],
    sources: ['Fatshark 官方公告（2024-06-25）', '社区区域整理'],
    updated: '2026-12-15'
  },
  {
    id: 'spillway',
    type: 'zone',
    key: 'Spillway',
    name: '泄洪道',
    en: 'Spillway',
    badge: '泄',
    code: 'Spillway',
    brief: '巢都底层的排水泄洪结构，2026 年战线下沉到这里。',
    sections: [
      { h: '地理', s: 0, p: '巢都底层的泄洪与排水结构，开阔水道与工业残骸构成新地形。' },
      { h: '战况', s: 1, p: '随「受诅咒的深处」开放，配套「腐朽先知」Boss 与限时活动。' }
    ],
    sources: ['Fatshark 官方公告（2026-09-29）', 'Spillway 关卡设计日志'],
    updated: '2026-12-14'
  },
  {
    id: 'consora',
    type: 'zone',
    key: "Consora's Folly · 康索拉之愚",
    name: '康索拉之愚',
    en: "Consora's Folly",
    badge: '愚',
    code: 'Consora\'s Folly',
    brief: '特提恩城墙外的废弃街区，无人之境行动在此展开。',
    sections: [
      { h: '地理', s: 0, p: '古老而战痕累累的特提恩里，整片街区都可能因年久失修而废弃；康索拉之愚就是其中一片，位于城墙之外的新战区。' },
      { h: '战况', s: 0, p: '2025-12-02 补丁 1.10.0 的无人之境行动在这里打响：告诫会占据了废墟，并把一座失落战争留下的旧堡垒当作据点。区域目前仅「无人之境行动」1 个任务。' }
    ],
    sources: ['Fatshark 官方公告（1.10.0 补丁说明 / No Man\'s Land）'],
    updated: '2026-12-15'
  },
  {
    id: 'deadside',
    type: 'zone',
    key: 'Deadside · 死境荒野',
    name: '死境荒野',
    en: 'Deadside',
    badge: '野',
    code: 'Deadside',
    brief: '巢都之外的荒野，Expeditions 远征模式的战场：辐射沙漠、无常气候与散落的科技遗存。',
    sections: [
      { h: '地理', s: 0, p: '离开巢都特提恩之后的荒野。官方开发者日志形容它「无情荒野、无尽辐射沙漠、无数秘密」；悲悼星号的远程传感器因当地气候剧烈波动，难以稳定更新地图。' },
      { h: '玩法', s: 0, p: '2026-03-17「巢都之外」上线的 Expeditions 远征模式在此展开：在网格节点上推进，收集 Tech-Remnants 开启新节点；2026-04-14 补丁 1.11.4 引入首轮地图轮换。目前没有常规任务板任务，所以本区任务列为空。' }
    ],
    sources: ['Fatshark 官方公告（Beyond the Hive / 1.11.0、1.11.4 补丁说明）'],
    note: '区域名 Deadside 沿用官方英文（中文暂译「死境荒野」）；具体远征节点无公开官方名称，未单列。',
    updated: '2026-12-15'
  }
);
