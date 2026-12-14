/* 势力。camp 决定分组：ordo 审判庭与帝国机构 / chaos 混沌与叛军 / civil 中立与平民 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [] };

window.DB.factions.push(
  { id: 'inquisition', name: '异端审判庭', en: 'Ordo Hereticus', camp: 'ordo', badge: '审', brief: '以格伦迪尔为首，征召囚犯充当「弃儿」清剿特提乌姆的纳垢腐化。' },
  { id: 'mourningstar', name: '悲悼星号', en: 'Mourningstar', camp: 'ordo', parent: 'inquisition', badge: '舰', brief: '改造自火焰风暴级护卫舰的私掠船，格伦迪尔战帮的移动总部。' },
  { id: 'mechanicus', name: '机械神教', en: 'Adeptus Mechanicus', camp: 'ordo', badge: '机', brief: '技术考古学家哈德隆与生物贤者卡里布在舰上采样、分析纳垢瘟疫。' },
  { id: 'admonition', name: '告诫会', en: 'The Admonition', camp: 'chaos', badge: '邪', brief: '在特提乌姆下层扎根的纳垢教派，借水质与兴奋剂扩散「赐福」。' },
  { id: 'moebian-6th', name: '莫比安第六团', en: 'Moebian 6th', camp: 'chaos', badge: '六', brief: '回防特提乌姆后叛变的帝国卫队团，沃尔弗上尉麾下的叛军主力。' },
  { id: 'atoma-nobility', name: '阿托玛贵族', en: 'Atoman Nobility', camp: 'civil', badge: '贵', brief: '马尔格雷夫与巴尔克特等家族，被指为腐化提供落脚点的内应。' }
);
