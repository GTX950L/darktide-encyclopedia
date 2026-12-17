/* 势力。camp 决定分组：ordo 审判庭与帝国机构 / chaos 混沌与叛军 / civil 中立与平民 */
window.DB = window.DB || { factions: [], characters: [], updates: [], missions: [] };

window.DB.factions.push(
  { id: 'inquisition', name: '异端审判庭', en: 'Ordo Hereticus', camp: 'ordo', badge: '审', updated: '2026-12-17', brief: '以格伦迪尔为首，征召囚犯充当「废弃者」清剿特提恩的纳垢腐化。' },
  { id: 'mourningstar', name: '哀星号', en: 'Mourningstar', camp: 'ordo', parent: 'inquisition', badge: '舰', updated: '2026-12-17', brief: '改造自火焰风暴级护卫舰的私掠船，格伦迪尔战帮的移动总部。' },
  { id: 'mechanicus', name: '机械神教', en: 'Adeptus Mechanicus', camp: 'ordo', badge: '机', updated: '2026-12-17', brief: '技术考古学家海德昂与生物贤者卡里布在舰上采样、分析纳垢瘟疫。' },
  { id: 'admonition', name: '告诫会', en: 'The Admonition', camp: 'chaos', badge: '邪', updated: '2026-12-17', brief: '在特提恩下层扎根的纳垢教派，借水质与兴奋剂扩散「赐福」。' },
  { id: 'moebian-6th', name: '莫比亚第六团', en: 'Moebian 6th', camp: 'chaos', badge: '六', updated: '2026-12-17', aliases: ['莫比安第六团', 'Moebian Sixth'], brief: '回防特提恩后叛变的帝国卫队团，沃尔弗上尉麾下的叛军主力。' },
  { id: 'atoma-nobility', name: '亚托玛贵族', en: 'Atoman Nobility', camp: 'civil', badge: '贵', updated: '2026-12-17', brief: '马尔格雷夫与巴尔克特等家族，被指为腐化提供落脚点的内应。' },
  { id: 'moebian-53rd', name: '莫比亚第 53 团', en: 'Moebian 53rd', camp: 'ordo', badge: '五', updated: '2026-12-17', aliases: ['53团', '钢头团', 'Moebian 53rd'], brief: '仍在效忠帝国的莫比亚团；政委杜坎带部进驻哀星号，与战帮既合作又摩擦。' },
  { id: 'arbites', name: '法务部仲裁官', en: 'Adeptus Arbites', camp: 'ordo', badge: '法', updated: '2026-12-17', aliases: ['Arbites', '仲裁官'], brief: '执行帝国法（Lex Imperialis）的执法者；以第五职业身份登舰，并派代表驻船。' },
  { id: 'cartels', name: '卡特尔与康克莱夫', en: 'Cartels / The Conclave', camp: 'civil', badge: '帮', updated: '2026-12-17', aliases: ['Conclave', '康克莱夫', '巢都黑帮', '水帮', 'Water Cartel'], brief: '把持特提恩地下生意的犯罪集团；巢都渣滓职业即来自被称作「康克莱夫」的卡特尔头目会；其中水帮掌控水循环设施，首领是褴褛王。' },
  { id: 'sororitas', name: '国教修女会', en: 'Adepta Sororitas', camp: 'ordo', badge: '修', updated: '2026-12-17', aliases: ['Sororitas', 'Adepta Sororitas', '修女会', '见习修女'], brief: '国教的武装修会；以「见习修女」职业登舰，普莱恩与上级修女都属于这条线。' },
  { id: 'water-cartel', name: '水帮', en: 'Water Cartel', camp: 'civil', badge: '水', updated: '2026-12-17', aliases: ['Water Cartel', '水卡特尔'], brief: '特提恩的犯罪辛迪加之一，起家于管理巢都的水循环与净化设施；现任首领是褴褛王，后来与审判庭有条件结盟。' },
  { id: 'sky-reavers', name: '掠天者', en: 'Sky Reavers', camp: 'civil', badge: '掠', updated: '2026-12-17', aliases: ['Sky Reavers'], brief: '只在舰上对话里被点名的空中掠袭者；来历与立场官方未展开。' },
  { id: 'moebian-loyal', name: '莫比亚第六团忠诚派', en: 'Loyalist Moebian 6th', camp: 'ordo', badge: '忠', updated: '2026-12-17', aliases: ['忠诚派', 'Loyalists', 'Nox Alpha loyalists'], brief: '诺克斯 A 战役中没有跟随沃尔弗叛变（或起而反抗）的第六团官兵——他们的声音留在「亚空间回响」里。' }
);
