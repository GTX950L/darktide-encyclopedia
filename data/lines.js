/* 台词原文：只从公开转录（Fandom/BreezeWiki 的 Mourningstar Vox Chatter、任务台词页、Fatshark 论坛转录帖）摘取。
 * 保留英文原文与转录中的拼写/标点（含省略号、[Sotto] 等），不翻译、不改写；中文要点见 CHAR_DIALOGUE。
 * 单位：{ scene, who, text }。scene 对应 dialogue.js 的场景 id，who 对应人物 id。 */
window.LINES = [
  /* ---- 舰上待机 · Rannick 广播（Fandom：Interrogator Rannick） ---- */
  { scene: 'hub', who: 'rannick', text: 'We have so many new faces aboard. Such a pity I will never learn your names.' },
  { scene: 'hub', who: 'rannick', text: 'Remember: Heroism is a poor guide to duty.' },
  { scene: 'hub', who: 'rannick', text: 'We live to serve ... and die at the Emperor\'s pleasure.' },
  { scene: 'hub', who: 'rannick', text: 'Grendyl expects great things of you. I am rather more realistic.' },
  { scene: 'hub', who: 'rannick', text: 'One cannot win a war without sacrifice. Be assured that I am prepared to sacrifice all of you.' },
  { scene: 'hub', who: 'rannick', text: 'This will be a long and difficult road. Take comfort in the fact that you likely will not see its end.' },
  { scene: 'hub', who: 'rannick', text: 'Total obedience is required at all times. If this is burdensome, I can have someone show you where the airlock is.' },
  { scene: 'hub', who: 'rannick', text: 'Loyalty to anyone save Grendyl is an expensive commodity.' },
  { scene: 'hub', who: 'rannick', text: 'We stand at a crossroads. I expect your very best.' },
  { scene: 'hub', who: 'rannick', text: 'The Emperor may not be watching ... but Grendyl is.' },
  { scene: 'hub', who: 'rannick', text: 'Truth. Honour. Justice. Trust. You have earned none of these things. Strive Harder.' },
  { scene: 'hub', who: 'rannick', text: 'Fight as though this is your last day alive ... because it very well may be.' },
  { scene: 'hub', who: 'rannick', text: 'Not for the moment. Having a backdoor into our rejects\' psyches might prove ... useful.' },
  { scene: 'hub', who: 'rannick', text: 'Delightful. Order another encryption rotation, for all the good that will do.' },

  /* ---- 舰上待机 · Morrow 广播（Fandom：Sergeant Major Morrow） ---- */
  { scene: 'hub', who: 'morrow', text: 'I need a Strike Team on deck right now. Volunteers will be selected if there ain\'t any forthcoming.' },
  { scene: 'hub', who: 'morrow', text: 'This is your polite reminder to obey all standing order. Don\'t wait for the impolite one.' },
  { scene: 'hub', who: 'morrow', text: 'Attention all Rejects: The Hourglass is seething with heretics. Report for duty and kill some for me, would you?' },
  { scene: 'hub', who: 'morrow', text: 'Attention to all Rejects: Anyone caught doing side business for that Krall character is gonna wish they hadn\'t. You have been warned.' },
  { scene: 'hub', who: 'morrow', text: 'Attention all Rejects: Just remember, I don\'t want to hear any complaints. Ever.' },
  { scene: 'hub', who: 'morrow', text: 'Attention to all Rejects: Report any sightings of Wolfer to me and only to me. I know Zola asked first, but I\'m asking nicely. Got it?' },
  { scene: 'hub', who: 'morrow', text: 'If anyone sees Zola, tell her I want to have a word in private.' },
  { scene: 'hub', who: 'morrow', text: 'Don\'t let me catch any of you spreading rumours about one of the Karnak twins still being among the living. Got it?' },
  { scene: 'hub', who: 'morrow', text: 'Getting a lot of vox distortion right now. That can\'t be good.' },
  { scene: 'hub', who: 'morrow', text: 'They still alive? Then the rest don\'t matter.' },

  /* ---- 舰上待机 · Zola 与各人对话（Fandom：Explicator Zola / Sergeant Major Morrow） ---- */
  { scene: 'hub', who: 'zola', text: 'Morrow? We need you in the wardroom.' },
  { scene: 'hub', who: 'zola', text: 'Hadron, things would go smoother if you\'d stop quarrelling with Masozi.' },
  { scene: 'hub', who: 'zola', text: 'I was busy, all right? Data-work can wait.' },
  { scene: 'hub', who: 'zola', text: 'Commodore ... Lady Alice ... I need you to stop aggravating Morrow. He\'s bad enough at the best of times.' },
  { scene: 'hub', who: 'zola', text: 'Our old friends the Sky Reavers? I\'ll let Rannick know.' },
  { scene: 'hub', who: 'zola', text: 'Interrogator Rannick says the matter is in hand. Trust to your superiors, Morrow.' },

  /* ---- 舰上待机 · Morrow 与 Dukane / Hadron / Hallowette / Masozi / Melk 对话（Fandom：Sergeant Major Morrow） ---- */
  { scene: 'hub', who: 'morrow', text: 'You making me an offer, ma\'am?' },
  { scene: 'hub', who: 'morrow', text: 'Have I? To be honest, I can\'t say that I\'ve really noticed.' },
  { scene: 'hub', who: 'morrow', text: 'There\'s only one Battle for Armageddon that matters, ma\'am.' },
  { scene: 'hub', who: 'morrow', text: 'The only one we can, ma\'am. However we can.' },
  { scene: 'hub', who: 'morrow', text: 'Not sure how we\'re supposed to win a war with weapons like these ...' },
  { scene: 'hub', who: 'hadron', text: 'Silence, varlet! These are holy relics of which you speak.' },
  { scene: 'hub', who: 'hadron', text: 'I have petitioned the Forges of Mars for additional materiel, Sergeant Major. The response was not... encouraging.' },
  { scene: 'hub', who: 'hadron', text: 'Communications systems are operating at 63.7% efficiency. Well above tolerances.' },
  { scene: 'hub', who: 'hadron', text: 'Sergeant-Major Morrow. Kindly remind your charges to be more careful with their sanctioned equipment!' },
  { scene: 'hub', who: 'hadron', text: 'Sergeant-Major. We really must hasten the production of Moebian Steel.' },
  { scene: 'hub', who: 'hadron', text: 'It is not I who quarrels. You should instruct her to learn more discipline.' },
  { scene: 'hub', who: 'hadron', text: 'Explicator Zola! You are three cycles late for our meeting.' },
  { scene: 'hub', who: 'morrow', text: 'Me? Nah. Destroyed some contraband, that\'s all.' },
  { scene: 'hub', who: 'morrow', text: 'I\'m not gonna warn you again, Hallowette. Pack it in, or I\'ll get the inquisitor involved.' },
  { scene: 'hub', who: 'morrow', text: 'Commodore? The ammo supplies for my auric strike teams keep going missing. Wouldn\'t know anything about that, would you?' },
  { scene: 'hub', who: 'morrow', text: 'You ready to fly, Masozi?' },
  { scene: 'hub', who: 'masozi', text: 'Always am. Just give the word.' },
  { scene: 'hub', who: 'masozi', text: 'Traitors cracked our vox scrambler. Knew every move we were about to make.' },
  { scene: 'hub', who: 'masozi', text: 'Really? I will have a word with him myself.' },
  { scene: 'hub', who: 'melk', text: 'Never fear, Sergeant-Major. I shall be glad to report any scuttlebutt.' },
  { scene: 'hub', who: 'melk', text: 'Indeed not! The very idea is literally unthinkable. [Sotto] That said, I have my concerns.' },
  { scene: 'hub', who: 'melk', text: 'Is that so? Well, protocol is a duty gladly shared... even with those who mock its importance.' },
  { scene: 'hub', who: 'melk', text: 'Grateful for your support though I am, I\'m quite capable of handling these ruffians.' },

  /* ---- 舰上待机 · Masozi / Brahms（Fandom：Gillia Masozi / Shipmistress Brahms） ---- */
  { scene: 'hub', who: 'masozi', text: 'Oi, Clanky! Have you been messing with my Storm Raptor again? Something doesn\'t feel right.' },
  { scene: 'hub', who: 'masozi', text: 'It is a misunderstanding, I promise you.' },
  { scene: 'hub', who: 'masozi', text: 'Slow. Too much thinking getting in the way of their instincts.' },
  { scene: 'hub', who: 'brahms', text: 'Lieutenant Masozi, I would remind you that shipboard regulations are not to be treated as guidelines.' },
  { scene: 'hub', who: 'brahms', text: 'Whatever laxity pervades the Navis Imperialis, the Mourningstar is never less than efficient.' },
  { scene: 'hub', who: 'brahms', text: 'Explicator Zola, please join me on the bridge at your convenience. I have a proposal for you.' },

  /* ---- 舰上待机 · Prine / Krall（Fandom：Hestia Prine / TV Tropes） ---- */
  { scene: 'hub', who: 'prine', text: 'I find them abhorrent, but necessary.' },
  { scene: 'hub', who: 'prine', text: 'All the more reason to show them some kindness.' },
  { scene: 'hub', who: 'prine', text: 'I wish I could join the strike teams.' },
  { scene: 'hub', who: 'prine', text: 'They shall, interrogator. Unto their last breath.' },
  { scene: 'hub', who: 'krall', text: 'I sculpt in blood and bone. Peeling back fleshy illusion to reveal shining truth hidden within.' },

  /* ---- 任务简报 ---- */
  { scene: 'briefing', who: 'morrow', text: 'Give him the old Steel Legion \'hello\' from me, would you?' },
  { scene: 'briefing', who: 'zola', text: 'I have something special for you today. Wyrmwood agents have confirmed the location of the Karnak twins: two of Wolfer\'s key war leaders.' },
  { scene: 'briefing', who: 'zola', text: 'Take them down, but leave one breathing. I want a prisoner capable of talking.' },
  { scene: 'briefing', who: 'rannick', text: 'Then may the Emperor Protect them.' },

  /* ---- 任务中插话 ---- */
  { scene: 'in-mission', who: 'rannick', text: 'Explicator Zola, I relieve you of your responsibilities to this mission.' },
  { scene: 'in-mission', who: 'zola', text: 'This isn\'t obsession. It\'s strategy. We need to fight back.' },
  { scene: 'in-mission', who: 'rannick', text: 'Strike Team? Do try to stay alive. I will arrange extraction.' },
  { scene: 'in-mission', who: 'zola', text: 'We can\'t get support to you. You\'ll have to handle this yourselves!' },
  { scene: 'in-mission', who: 'rannick', text: 'It would appear that Wolfer has a master.' },
  { scene: 'in-mission', who: 'rannick', text: 'It occurs to me that perhaps we are not as prepared for this as I had believed.' },

  /* ---- 信任里程碑 ---- */
  { scene: 'trust', who: 'grendyl', text: 'I am Grendyl. It is my honour to serve the God-Emperor of Mankind, and fight the darkness that contaminates the Imperium.' },
  { scene: 'trust', who: 'prine', text: 'Soldiers of the Blessed Emperor, I am Hestia Prine, a Daughter of Messelina and representative of the Holy Inquisition.' },
  { scene: 'trust', who: 'prine', text: 'It is my solemn duty to stand in witness to your deeds and to record the penances you undertake.' },
  { scene: 'trust', who: 'prine', text: 'History shall remember the martyrs who fell in Atoma\'s defence.' },
  { scene: 'trust', who: 'prine', text: 'May Saint Messelina walk ever beside you in the Emperor\'s Light.' },
  { scene: 'trust', who: 'prine', text: 'Though it take a lifetime of blood and strife, Atoma will be free.' },

  /* ---- 限时活动 ---- */
  { scene: 'event', who: 'prine', text: 'Disturbing news has reached us from the poorer hab zones in Tertium. The recovered rations that were recently distributed to the unfortunate souls who reside in these districts appear to have been tainted.' }
];
