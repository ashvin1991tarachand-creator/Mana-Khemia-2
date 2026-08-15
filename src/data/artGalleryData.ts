export interface GalleryArtwork {
  id: string;
  title: string;
  japaneseTitle?: string;
  category: 'Key Visuals' | 'Protagonists & Party' | 'Environments & Cauldrons' | 'Combat & Bursts' | 'Concept Art & CGs' | 'Nelke & Crossover Legends';
  imageUrl: string;
  aspectRatio: '16:9' | '3:4' | '4:3' | '1:1';
  characterOrSubject: string;
  artistOrSource: string;
  description: string;
  loreContext: string;
  tags: string[];
}

import keyVisualImg from '../assets/images/mk2_key_visual_1786772711219.jpg';
import razeArtImg from '../assets/images/mk2_raze_art_1786772722147.jpg';
import ulrikaArtImg from '../assets/images/mk2_ulrika_art_1786772734274.jpg';
import workshopCauldronImg from '../assets/images/mk2_workshop_cauldron_1786772746075.jpg';
import battleBurstImg from '../assets/images/mk2_battle_burst_1786772758685.jpg';
import nelkeRazeUlrikaImg from '../assets/images/nelke_raze_ulrika_art_1786773140111.jpg';
import nelkeUlrikaPortraitImg from '../assets/images/nelke_ulrika_portrait_1786773152540.jpg';
import nelkeRazePortraitImg from '../assets/images/nelke_raze_portrait_1786773165715.jpg';
import nelkeUryuPortraitImg from '../assets/images/nelke_uryu_portrait_1786773377764.jpg';
import nelkeUryuEventCgImg from '../assets/images/nelke_uryu_event_cg_1786773393755.jpg';
import mk2CampusAlrevisImg from '../assets/images/mk2_campus_alrevis_1786773636128.jpg';
import mk2BurstBattleCgImg from '../assets/images/mk2_burst_battle_cg_1786773650381.jpg';
import mk2AtelierWorkshopImg from '../assets/images/mk2_atelier_workshop_1786773662927.jpg';

export const GALLERY_ARTWORKS: GalleryArtwork[] = [
  {
    id: 'art-mk2-campus-alrevis',
    title: 'Al-Revis Floating Academy Campus (Daytime Vista)',
    japaneseTitle: 'アルレビス学園 浮遊島全景ビジュアル',
    category: 'Environments & Cauldrons',
    imageUrl: mk2CampusAlrevisImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Al-Revis Academy Main Grounds, Clock Tower & Courtyard',
    artistOrSource: 'Gust Corporation / Environmental Design Team',
    description: 'Breathtaking panoramic illustration of the prestigious Al-Revis Academy floating atop majestic clouds with its iconic alchemical clock tower, workshop spires, and student gardens.',
    loreContext: 'The legendary floating academy where both Raze Meitzen and Ulrika Mulberry enroll, facing the historic decline known as the Fall of Alchemy.',
    tags: ['Al-Revis Academy', 'Floating Island', 'Campus Grounds', 'Key Environment', 'Environment']
  },
  {
    id: 'art-mk2-burst-battle-cg',
    title: 'Burst Ignition: Dual Vanguard Intimate Strike CG',
    japaneseTitle: 'バースト発動！光刃とマナエッグの同時連携アタック',
    category: 'Combat & Bursts',
    imageUrl: mk2BurstBattleCgImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Raze Meitzen, Ulrika Mulberry & Uryu vs Apex Dragon',
    artistOrSource: 'Combat Effects & Key Animation / Gust Studio',
    description: 'Electrifying in-battle climax artwork showing Raze unleashing his Mana-forged light blade alongside Ulrika and baby Mana Uryu triggering a maximum 200% Burst chain strike against an apex dragon.',
    loreContext: 'Depicts the pinnacle of the battle system where Intimate Strikes seamlessly flow into 100%+ Burst Mode, delivering overwhelming multi-hit damage.',
    tags: ['Burst Mode', 'Intimate Strike', 'Raze', 'Ulrika', 'Uryu', 'Battle CG', 'Action']
  },
  {
    id: 'art-mk2-atelier-workshop',
    title: 'Student Atelier: The Cauldron of Ether & Synthesis',
    japaneseTitle: '学生アトリエ調合室 錬金釜と魔導フラスコ',
    category: 'Environments & Cauldrons',
    imageUrl: mk2AtelierWorkshopImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Student Workshop Cauldron & Alchemy Workspace',
    artistOrSource: 'Background Illustration Team / Gust',
    description: 'Warm, cozy workshop interior centered around the glowing alchemical cauldron with bubbling ethers, glowing flasks, drying medicinal herbs, and antique spellbooks.',
    loreContext: 'The core creative heart where students spin the Ether Wheel, adjust ingredient affinities, and synthesize over 100 legendary recipes to master their Grow Books.',
    tags: ['Atelier Workshop', 'Synthesis Cauldron', 'Ether Wheel', 'Workshop', 'Al-Revis']
  },
  {
    id: 'art-nelke-uryu-portrait',
    title: 'Baby Mana Uryu (Nelke 3D Model & Westwald Sweets Mascot)',
    japaneseTitle: 'ウリュー 3Dモデル＆ウェストヴァルト看板マスコット（ネルケ）',
    category: 'Nelke & Crossover Legends',
    imageUrl: nelkeUryuPortraitImg,
    aspectRatio: '1:1',
    characterOrSubject: 'Baby Mana Uryu (3D Cel-Shaded Model & Westwald Mascot)',
    artistOrSource: 'Koei Tecmo Games / Gust 3D Character Team',
    description: '3D cel-shaded character artwork of baby Mana Uryu from Nelke & the Legendary Alchemists, floating happily amidst sweet confectionery, glowing sparkles, and golden honey pastries in Westwald.',
    loreContext: 'Voiced by Aya Hirano (平野綾), Uryu serves as Westwald’s undisputed town mascot and sweet pastry taste-tester. Whenever Ulrika operates a bakery or atelier, Uryu’s presence boosts town happiness and item batch yields.',
    tags: ['Uryu', 'Baby Mana', 'Nelke 3D', 'Aya Hirano', 'Westwald Mascot', 'Nelke Crossover']
  },
  {
    id: 'art-nelke-uryu-event-cg',
    title: 'Westwald Afternoon Tea: Uryu’s Grand Pastry Feast Event CG',
    japaneseTitle: 'ウェストヴァルトのお茶会！ウリューの大好物イベントCG（ネルケ）',
    category: 'Nelke & Crossover Legends',
    imageUrl: nelkeUryuEventCgImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Uryu, Ulrika, Nelke, Marie & Rorona',
    artistOrSource: 'Event Cutscene Production / Gust Studio',
    description: 'In-game event cutscene artwork illustrating Uryu floating in delight over a banquet table filled with Westwald apple pies, fairy jam biscuits, and rainbow candy concoctions prepared by legendary alchemists across the series.',
    loreContext: 'An iconic cross-series event where Rorona, Marie, and Meruru compete to bake the ultimate pastry capable of winning baby Mana Uryu’s ultimate joyful squeak.',
    tags: ['Uryu', 'Event CG', 'Nelke Tea Party', 'Rorona', 'Marie', 'Pie Feast', 'Nelke Crossover']
  },
  {
    id: 'art-nelke-crossover-main',
    title: 'Nelke & the Legendary Alchemists: Al-Revis Champions in Westwald',
    japaneseTitle: 'ネルケと伝説の錬金術士たち ロゼ＆ウルリカ 参戦ビジュアル',
    category: 'Nelke & Crossover Legends',
    imageUrl: nelkeRazeUlrikaImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Razeluxe Meitzen, Ulrika Mulberry, Uryu & Nelke von Lestamm',
    artistOrSource: 'Koei Tecmo Games / Gust Atelier 20th Anniversary Team',
    description: 'Special crossover illustration from Nelke & the Legendary Alchemists depicting Razeluxe Meitzen and Ulrika Mulberry with baby Mana Uryu arriving in the sunny frontier town of Westwald alongside Lady Nelke.',
    loreContext: 'Summoned across dimensions to aid in the discovery of the sacred Granzweit Tree, Raze and Ulrika represent Mana Khemia 2 in the 20th-anniversary celebration of the Atelier series.',
    tags: ['Nelke and the Legendary Alchemists', 'Raze', 'Ulrika', 'Uryu', 'Nelke', 'Westwald', 'Crossover']
  },
  {
    id: 'art-nelke-ulrika-3d',
    title: 'Ulrika Mulberry (Nelke 3D Model & Atelier CG)',
    japaneseTitle: 'ウルリカ・ミュルベリ 3Dモデルビジュアル（ネルケ）',
    category: 'Nelke & Crossover Legends',
    imageUrl: nelkeUlrikaPortraitImg,
    aspectRatio: '3:4',
    characterOrSubject: 'Ulrika Mulberry & Uryu (3D Cel-shaded Model)',
    artistOrSource: 'Character 3D Modeling: Gust / NOCO Character Concept',
    description: 'High-definition 3D character portrait of Ulrika in Nelke & the Legendary Alchemists, rendered with her trademark pumpkin-orange twin braids, stylish alchemist beret, and cheerful companion Uryu.',
    loreContext: 'Voiced by Ayako Kawasumi (川澄綾子), Ulrika manages the town\'s confectionery and sundries workshops, delivering joy and chaotic alchemical surprises to the citizens of Westwald.',
    tags: ['Ulrika', 'Uryu', 'Nelke 3D', 'Ayako Kawasumi', 'Nelke Crossover']
  },
  {
    id: 'art-nelke-raze-3d',
    title: 'Razeluxe Meitzen (Nelke 3D Model & Atelier CG)',
    japaneseTitle: 'ロゼリュクス・マイツェン 3Dモデルビジュアル（ネルケ）',
    category: 'Nelke & Crossover Legends',
    imageUrl: nelkeRazePortraitImg,
    aspectRatio: '3:4',
    characterOrSubject: 'Razeluxe Meitzen (3D Cel-shaded Model)',
    artistOrSource: 'Character 3D Modeling: Gust / NOCO Character Concept',
    description: 'High-definition 3D character portrait of Raze in Nelke & the Legendary Alchemists, standing resolute in his midnight-blue academy coat with dual photon sabers ready at his side.',
    loreContext: 'Voiced by Daisuke Ono (小野大輔), Raze operates the equipment forge and spearheads hazardous boundary defense expeditions against high-tier boss beasts in the frontier.',
    tags: ['Raze', 'Nelke 3D', 'Daisuke Ono', 'Dual Sabers', 'Nelke Crossover']
  },
  {
    id: 'art-key-visual-main',
    title: 'Mana Khemia 2: Fall of Alchemy - Official Key Visual',
    japaneseTitle: 'マナケミア2 〜おちた学園と錬金術士たち〜 メインビジュアル',
    category: 'Key Visuals',
    imageUrl: keyVisualImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Razeluxe Meitzen, Ulrika Mulberry, Uryu & Al-Revis Academy',
    artistOrSource: 'Gust Corporation / Team Atelier Production',
    description: 'The monumental official cover visual showcasing dual protagonists Raze and Ulrika standing in unison before the towering spires of Al-Revis Academy and the radiant Golden Cauldron.',
    loreContext: 'Depicts the dual pathways of the student body—the disciplined martial council route led by Raze alongside the warmhearted atelier workshop led by Ulrika.',
    tags: ['Key Visual', 'Raze', 'Ulrika', 'Uryu', 'Al-Revis', 'Cauldron', 'Official Art']
  },
  {
    id: 'art-raze-portrait',
    title: 'Razeluxe Meitzen - Master Alchemical Knight',
    japaneseTitle: 'ロゼリュクス・マイツェン キャラクターイラスト',
    category: 'Protagonists & Party',
    imageUrl: razeArtImg,
    aspectRatio: '3:4',
    characterOrSubject: 'Razeluxe Meitzen & Dion (Light Mana)',
    artistOrSource: 'Character Design: Kazuhito Udou / Gust Art Division',
    description: 'Detailed character portrait of Raze wielding his dual light-infused blades in his tailored Al-Revis navy uniform with gold filigree and silver breastplate.',
    loreContext: 'Raze carries the burden of a hidden past and an unyielding contract with the Light Mana Dion, approaching alchemy with strict martial precision.',
    tags: ['Raze', 'Student Council', 'Light Mana', 'Dual Blades', 'Character Art']
  },
  {
    id: 'art-ulrika-portrait',
    title: 'Ulrika Mulberry - Atelier Egg Hatchling Prodigy',
    japaneseTitle: 'ウルリカ・ミュルベリ キャラクターイラスト',
    category: 'Protagonists & Party',
    imageUrl: ulrikaArtImg,
    aspectRatio: '3:4',
    characterOrSubject: 'Ulrika Mulberry & Uryu (Baby Mana)',
    artistOrSource: 'Character Design: Kazuhito Udou / Gust Art Division',
    description: 'Vibrant character illustration of Ulrika with her signature beret, warm pumpkin-orange braids, and her faithful baby Mana companion Uryu hovering alongside a glowing potion flask.',
    loreContext: 'Ulrika arrived from the countryside carrying a mysterious Mana egg. Her creative unorthodox alchemy turns chaotic lab mishaps into legendary discoveries.',
    tags: ['Ulrika', 'Uryu', 'Mana Egg', 'Atelier Prodigy', 'Character Art']
  },
  {
    id: 'art-workshop-cauldron',
    title: 'Al-Revis Central Workshop & Golden Cauldron',
    japaneseTitle: 'アルレビス学園 錬金術アトリエと黄金の釜',
    category: 'Environments & Cauldrons',
    imageUrl: workshopCauldronImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Workshop Cauldron, Grimoires & Reagent Shelves',
    artistOrSource: 'Background Concept Team / Gust Studios',
    description: 'An atmospheric perspective inside the student atelier workshop, filled with bubbling elemental fluids, ancient leather-bound grimoires, glowing crystal geodes, and drying medicinal herbs.',
    loreContext: 'The sacred heart of all gameplay where the Ether Level wheel is aligned, turning base ingredients into wondrous equipment and elixirs.',
    tags: ['Workshop', 'Cauldron', 'Atelier', 'Ether Wheel', 'Environment']
  },
  {
    id: 'art-battle-burst',
    title: 'Burst Climax: Intimate Strike Resonance',
    japaneseTitle: 'バーストモード発動！インティメイトストライク',
    category: 'Combat & Bursts',
    imageUrl: battleBurstImg,
    aspectRatio: '16:9',
    characterOrSubject: 'Front & Back Row Vanguard vs Apex Boss',
    artistOrSource: 'Battle Cutscene Unit / Gust Corporation',
    description: 'Dynamic in-game combat illustration capturing the exact moment the Burst Gauge hits 100%, triggering explosive support tags and glowing Time Card chain reactions.',
    loreContext: 'Mana Khemia 2 revolutionized JRPG turn-based combat with fluid 6-character active support switching and high-velocity Intimate Strikes.',
    tags: ['Burst Mode', 'Combat Arena', 'Support Attack', 'Intimate Strike', 'Action']
  },
  {
    id: 'art-lily-concept',
    title: 'Lily Levin - Aristocratic Rapier Arts',
    japaneseTitle: 'リリィ・レヴィン 貴族の剣技',
    category: 'Protagonists & Party',
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
    aspectRatio: '3:4',
    characterOrSubject: 'Lily Levin',
    artistOrSource: 'Gust Character Archives',
    description: 'Concept artwork detailing Lily Levin\'s elegant fencing stance and lightning-infused rapier techniques.',
    loreContext: 'Raze\'s childhood confidante who refuses to let commoners look down upon the Levin noble lineage.',
    tags: ['Lily', 'Rapier', 'Lightning', 'Raze Route']
  },
  {
    id: 'art-mana-sanctuary-env',
    title: 'Sanctuary of the Primordial Mana Tree',
    japaneseTitle: '原初マナの聖域',
    category: 'Environments & Cauldrons',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: '16:9',
    characterOrSubject: 'Mana Tree Heart & Ancient Leylines',
    artistOrSource: 'World Environment Concept Design',
    description: 'The ethereal celestial sanctum where the pure origin of alchemy resides, hidden deep beneath Al-Revis island.',
    loreContext: 'The final destination where Raze and Ulrika unify their workshops in the Extra Scenario to halt the Fall of Alchemy.',
    tags: ['Mana Sanctuary', 'Mana Tree', 'Secret Dungeon', 'Environment']
  },
  {
    id: 'art-flay-heroic',
    title: 'Flay Gunnar - The Defender of Justice Returns',
    japaneseTitle: '正義の味方 フレイ・ガンナー',
    category: 'Concept Art & CGs',
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80',
    aspectRatio: '3:4',
    characterOrSubject: 'Flay Gunnar',
    artistOrSource: 'Al-Revis Alumni Memorial',
    description: 'Heroic portrait of the legendary senior graduate Flay Gunnar inspiring the next generation of students with fiery justice speeches.',
    loreContext: 'Mana Khemia 1\'s fan-favorite hero who returned as an academy faculty instructor in Mana Khemia 2.',
    tags: ['Flay Gunnar', 'Faculty', 'Justice Club', 'Hero']
  }
];
