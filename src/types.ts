export type ElementType = 'Fire' | 'Water' | 'Wind' | 'Earth' | 'Lightning' | 'Light' | 'Dark' | 'Neutral' | 'Physical' | 'Ice';

export type StoryRoute = 'Raze' | 'Ulrika';

export type ItemCategory = 'Consumables' | 'Weapons' | 'Armor' | 'Accessories' | 'Synthesis Materials';

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  element: ElementType;
  baseEther: number; // 0 to 100
  iconName: string;
  location: string;
  description: string;
}

export interface AlchemyRecipe {
  id: string;
  name: string;
  category: ItemCategory;
  element: ElementType;
  targetELevel: number;
  baseQuality: number;
  requiredIngredients: {
    slotName: string;
    allowedCategories: string[];
    defaultIngredientId?: string;
  }[];
  description: string;
  effects: string[];
  derivatives?: {
    derivedRecipeId: string;
    triggerIngredientId: string;
    derivedName: string;
  }[];
  growBookLink?: {
    characterId: string;
    nodeId: string;
    statBoost: string;
    skillUnlocked?: string;
  };
}

export interface GrowBookNode {
  id: string;
  recipeId: string;
  recipeName: string;
  x: number; // grid position x
  y: number; // grid position y
  statBonus: {
    stat: 'HP' | 'SP' | 'ATK' | 'DEF' | 'MAG' | 'RES' | 'SPD';
    value: number;
  };
  skillName?: string;
  skillType?: 'Active' | 'Passive' | 'Support' | 'Finisher';
  skillDescription?: string;
  isUnlocked: boolean;
  element: ElementType;
}

export interface NelkeCrossoverData {
  japaneseVA: string;
  townTitle: string;
  westwaldSpecialty: string;
  assignedFacilities: string[];
  investigationRole: string;
  crossSeriesInteractions: {
    characterName: string;
    series: string;
    interactionSummary: string;
  }[];
  nelkeBattleSkills: {
    name: string;
    japaneseName: string;
    type: 'Attack' | 'Support' | 'Special' | 'Passive';
    effect: string;
  }[];
  westwaldEventDialogues: {
    title: string;
    sceneContext: string;
    lines: { speaker: string; text: string }[];
  }[];
  crossoverLore: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  fullName: string;
  title: string;
  route: StoryRoute;
  manaPartner: string;
  weapon: string;
  role: string;
  avatarBg: string;
  accentColor: string;
  description: string;
  combatStyle: string;
  stats: {
    hp: number;
    sp: number;
    atk: number;
    def: number;
    mag: number;
    res: number;
    spd: number;
  };
  skills: {
    name: string;
    spCost: number;
    type: 'Active' | 'Support Attack' | 'Support Guard' | 'Finisher';
    description: string;
    element: ElementType;
  }[];
  quotes: string[];
  nelkeProfile?: NelkeCrossoverData;
}

export interface NelkeManaData {
  japaneseVoice: string;
  townRole: string;
  mascotRank: string;
  favoriteWestwaldSnacks: string[];
  nelkeSupportPassives: {
    name: string;
    japaneseName: string;
    effect: string;
  }[];
  townEventLore: string;
  crossSeriesInteractions: {
    characterName: string;
    series: string;
    interactionSummary: string;
  }[];
  voiceCries: string[];
}

export interface ManaSpirit {
  id: string;
  name: string;
  title: string;
  element: ElementType;
  contractor: string;
  affinityTraits: string[];
  lore: string;
  color: string;
  nelkeData?: NelkeManaData;
}

export interface AcademyAssignment {
  id: string;
  semester: number;
  courseName: string;
  instructor: string;
  targetItemOrQuest: string;
  requiredGradeCriteria: string;
  recommendedRoute: 'Both' | 'Raze' | 'Ulrika';
  reward: string;
  completed: boolean;
  userGrade?: 'A' | 'B' | 'C' | 'F';
}

export interface DungeonZone {
  id: string;
  name: string;
  japaneseName: string;
  chapterUnlocked: string;
  recommendedLevel: number;
  environment: string;
  description: string;
  gatheringMaterials: string[];
  enemies: string[];
  bossName: string;
  specialCondition?: string;
  bgGradient: string;
}

export interface BestiaryEntry {
  id: string;
  name: string;
  japaneseName: string;
  category: 'Puni' | 'Beast' | 'Demon' | 'Dragon' | 'Spirit' | 'Plant' | 'Machine' | 'Boss';
  element: ElementType;
  weakness: ElementType[];
  resistance: ElementType[];
  hp: number;
  locations: string[];
  dropItems: string[];
  stealItem: string;
  description: string;
  tactics: string;
}

export interface OSTTrack {
  id: string;
  title: string;
  japaneseName?: string;
  japaneseTitle?: string;
  disc: number;
  trackNumber: number;
  composer: 'Ken Nakagawa' | 'Daisuke Achiwa' | 'Ken Nakagawa & Daisuke Achiwa';
  vocalist?: string;
  category: 'Battle' | 'Exploration' | 'Campus & Workshop' | 'Story & Climax' | 'Vocal & Themes';
  bpm: number;
  description: string;
  musicalStyle: string;
  notesSequence?: { note: string; duration: number }[];
}

export interface VideoCinematic {
  id: string;
  title: string;
  category: 'Opening & PV' | 'Intimate Strikes & Bursts' | 'Key Story Cutscenes' | 'Boss Showcases' | 'Soundtrack Showcases' | 'Guides & Analysis';
  characterOrTopic: string;
  youtubeId: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface FacultyNPC {
  id: string;
  name: string;
  fullName: string;
  role: string;
  title: string;
  affiliation: string;
  description: string;
  favoriteItem: string;
  quote: string;
  avatarBg: string;
}

export interface FanFictionDialogueLine {
  speaker: string;
  avatar?: string;
  emotion?: 'neutral' | 'happy' | 'flustered' | 'angry' | 'smug' | 'mysterious' | 'determined';
  text: string;
  soundCue?: 'click' | 'success' | 'wheel';
}

export interface FanFictionChoice {
  text: string;
  reactionDialogue: FanFictionDialogueLine[];
  outcomeSummary: string;
}

export interface FanFictionScene {
  id: string;
  title: string;
  location: string;
  bgAtmosphere: string;
  narration?: string;
  dialogue: FanFictionDialogueLine[];
  choice?: {
    prompt: string;
    options: FanFictionChoice[];
  };
}

export interface FanFictionStory {
  id: string;
  title: string;
  japaneseTitle?: string;
  authorNote: string;
  category: 'Romance & Rivalry' | 'Comedy & Campus Life' | 'Gothic & Mystery' | 'Knightly & Fairy Lore' | 'Post-Graduation & Rebirth' | 'Crossover Legends';
  pairingOrCast: string[];
  summary: string;
  readTime: string;
  tags: string[];
  scenes: FanFictionScene[];
}

