import { Ingredient, AlchemyRecipe, CharacterProfile, ManaSpirit, AcademyAssignment, GrowBookNode, DungeonZone, BestiaryEntry, OSTTrack, VideoCinematic, FacultyNPC } from '../types';

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'spinflower',
    name: 'Spinflower',
    category: 'Plants',
    element: 'Wind',
    baseEther: 60,
    iconName: 'Flower2',
    location: 'Campus Grounds / Living Forest',
    description: 'A delicate flower whose petals spin like a pinwheel in the gentlest breeze.'
  },
  {
    id: 'taun',
    name: 'Taun',
    category: 'Plants',
    element: 'Earth',
    baseEther: 50,
    iconName: 'Leaf',
    location: 'Wind\'s Corridor - Mist',
    description: 'A classic alchemical herb packed with basic medicinal nutrients.'
  },
  {
    id: 'festis',
    name: 'Festis',
    category: 'Ores',
    element: 'Earth',
    baseEther: 45,
    iconName: 'Gem',
    location: 'Old Schoolhouse',
    description: 'A dense, chalky mineral frequently ground down into basic alchemy flux.'
  },
  {
    id: 'radish_uni',
    name: 'Uni (Radish Uni)',
    category: 'Plants',
    element: 'Earth',
    baseEther: 55,
    iconName: 'Sparkles',
    location: 'Campus Orchards / Fruit Hill',
    description: 'Spiky fruit staple of the Atelier universe. Hurts when thrown, tastier when boiled.'
  },
  {
    id: 'flame_ore',
    name: 'Flame Ore',
    category: 'Ores',
    element: 'Fire',
    baseEther: 75,
    iconName: 'Flame',
    location: 'Mana Ruins - Core',
    description: 'A smoldering stone that radiates eternal warmth. Ignites without charcoal.'
  },
  {
    id: 'clear_water',
    name: 'Clear Water',
    category: 'Liquids',
    element: 'Water',
    baseEther: 50,
    iconName: 'Droplets',
    location: 'School Well / Campus Fountain',
    description: 'Pure, mineral-rich spring water pumped directly into Al-Revis workshop cauldrons.'
  },
  {
    id: 'lightning_stone',
    name: 'Lightning Stone',
    category: 'Ores',
    element: 'Lightning',
    baseEther: 80,
    iconName: 'Zap',
    location: 'Wind\'s Corridor - Depths',
    description: 'Crackles with stored atmospheric static. Sparks violently upon impact.'
  },
  {
    id: 'puni_jelly',
    name: 'Puni Jelly',
    category: 'Monster Drops',
    element: 'Water',
    baseEther: 65,
    iconName: 'Blob',
    location: 'Puni Woods',
    description: 'Sweet, gelatinous extract from friendly Puni slimes. Excellent stabilizer.'
  },
  {
    id: 'shining_feather',
    name: 'Shining Feather',
    category: 'Monster Drops',
    element: 'Light',
    baseEther: 85,
    iconName: 'Feather',
    location: 'Heaven\'s Road',
    description: 'A luminescent down dropped by celestial Gryphons. Resonates with Dion\'s light.'
  },
  {
    id: 'dark_dew',
    name: 'Dark Dew',
    category: 'Liquids',
    element: 'Dark',
    baseEther: 70,
    iconName: 'Moon',
    location: 'Shadow Workshop Vaults',
    description: 'Viscous shadow fluid that absorbs nearby illumination.'
  },
  {
    id: 'dragon_scale',
    name: 'Dragon Scale',
    category: 'Monster Drops',
    element: 'Fire',
    baseEther: 95,
    iconName: 'Shield',
    location: 'Dragon\'s Grave',
    description: 'Impenetrable scale harvested from ancient Wyrms. Withstands magma heat.'
  },
  {
    id: 'holy_herb',
    name: 'Holy Herb',
    category: 'Plants',
    element: 'Light',
    baseEther: 90,
    iconName: 'Sun',
    location: 'Sanctuary of Light / Mana\'s Sanctuary',
    description: 'A divine plant blessed by ancient Mana that cures mortal fatigue.'
  },
  {
    id: 'pendelook',
    name: 'Pendelook',
    category: 'Ores',
    element: 'Dark',
    baseEther: 92,
    iconName: 'Gem',
    location: 'Deep Sea Ruins / Mana\'s Sanctuary',
    description: 'A gemstone that traps spirits of darkness inside a prismatic mineral cage.'
  },
  {
    id: 'dunkelheit',
    name: 'Dunkelheit',
    category: 'Plants',
    element: 'Dark',
    baseEther: 100,
    iconName: 'Flower2',
    location: 'Mana\'s Sanctuary (Secret Depths)',
    description: 'The legendary dark flower of Atelier that blooms only once every eclipse. Immense alchemical potency.'
  }
];


export const RECIPES: AlchemyRecipe[] = [
  {
    id: 'healing_jar',
    name: 'Healing Jar',
    category: 'Consumables',
    element: 'Water',
    targetELevel: 60,
    baseQuality: 70,
    requiredIngredients: [
      { slotName: 'Medicinal Herb', allowedCategories: ['Plants'], defaultIngredientId: 'taun' },
      { slotName: 'Base Solvent', allowedCategories: ['Liquids'], defaultIngredientId: 'clear_water' }
    ],
    description: 'A baseline restorative medicine synthesized in a clay flask.',
    effects: ['Heal HP 120 (Single)', 'Cure Mild Poison', 'Boost Support Gauge +5%'],
    derivatives: [
      { derivedRecipeId: 'divine_jar', triggerIngredientId: 'holy_herb', derivedName: 'Divine Jar' }
    ],
    growBookLink: {
      characterId: 'raze',
      nodeId: 'raze_heal_1',
      statBoost: '+15 HP, +5 DEF',
      skillUnlocked: 'First Aid Bandage'
    }
  },
  {
    id: 'divine_jar',
    name: 'Divine Jar',
    category: 'Consumables',
    element: 'Light',
    targetELevel: 100,
    baseQuality: 95,
    requiredIngredients: [
      { slotName: 'Divine Herb', allowedCategories: ['Plants'], defaultIngredientId: 'holy_herb' },
      { slotName: 'Celestial Dew', allowedCategories: ['Liquids', 'Monster Drops'], defaultIngredientId: 'shining_feather' }
    ],
    description: 'A sacred draught blessed with incandescent light that revives and fully rejuvenates.',
    effects: ['Heal HP 999 (All Allies)', 'Auto-Revive (1 Turn)', 'Purify All Debuffs'],
    growBookLink: {
      characterId: 'ulrika',
      nodeId: 'ulrika_divine',
      statBoost: '+30 HP, +20 RES, +10 MAG',
      skillUnlocked: 'Miracle Touch'
    }
  },
  {
    id: 'uni_bag',
    name: 'Uni Bag',
    category: 'Consumables',
    element: 'Earth',
    targetELevel: 50,
    baseQuality: 65,
    requiredIngredients: [
      { slotName: 'Spiky Plant', allowedCategories: ['Plants'], defaultIngredientId: 'radish_uni' },
      { slotName: 'Wrapping Sheet', allowedCategories: ['Plants', 'Monster Drops'], defaultIngredientId: 'spinflower' }
    ],
    description: 'A sack filled with razor-sharp Unis. Lobbed at monsters for area physical trauma.',
    effects: ['Earth Physical DMG 180 (Area)', 'Time-Card Delay +2', 'Stun Chance 25%'],
    growBookLink: {
      characterId: 'ulrika',
      nodeId: 'ulrika_uni_bag',
      statBoost: '+10 ATK, +10 SPD',
      skillUnlocked: 'Uni Toss Mastery'
    }
  },
  {
    id: 'flame_flute',
    name: 'Flame Flute',
    category: 'Consumables',
    element: 'Fire',
    targetELevel: 80,
    baseQuality: 85,
    requiredIngredients: [
      { slotName: 'Thermal Ore', allowedCategories: ['Ores'], defaultIngredientId: 'flame_ore' },
      { slotName: 'Resonator Wood', allowedCategories: ['Plants', 'Monster Drops'], defaultIngredientId: 'spinflower' }
    ],
    description: 'A carved musical pipe that breathes scorching embers when blown.',
    effects: ['Fire Magic DMG 340 (Cone)', 'Burn Damage over 3 Turns', 'Burst Gauge +15%'],
    derivatives: [
      { derivedRecipeId: 'tera_flame', triggerIngredientId: 'dragon_scale', derivedName: 'Tera Flame' }
    ],
    growBookLink: {
      characterId: 'raze',
      nodeId: 'raze_flame_flute',
      statBoost: '+20 ATK, +12 MAG',
      skillUnlocked: 'Blazing Brand'
    }
  },
  {
    id: 'tera_flame',
    name: 'Tera Flame',
    category: 'Consumables',
    element: 'Fire',
    targetELevel: 100,
    baseQuality: 99,
    requiredIngredients: [
      { slotName: 'Dragon Core', allowedCategories: ['Monster Drops'], defaultIngredientId: 'dragon_scale' },
      { slotName: 'Inferno Ore', allowedCategories: ['Ores'], defaultIngredientId: 'flame_ore' }
    ],
    description: 'Cataclysmic incendiary explosive that summons miniature solar flares.',
    effects: ['Massive Fire DMG 850 (All)', 'Defense Break -40%', 'Instant Burst Mode Trigger (+40%)'],
    growBookLink: {
      characterId: 'raze',
      nodeId: 'raze_tera_flame',
      statBoost: '+35 ATK, +25 MAG',
      skillUnlocked: 'Crimson Apocalypse'
    }
  },
  {
    id: 'vanguard_blade',
    name: 'Vanguard Blade',
    category: 'Weapons',
    element: 'Light',
    targetELevel: 75,
    baseQuality: 80,
    requiredIngredients: [
      { slotName: 'Alloy Core', allowedCategories: ['Ores'], defaultIngredientId: 'festis' },
      { slotName: 'Luminescent Catalyst', allowedCategories: ['Monster Drops'], defaultIngredientId: 'shining_feather' }
    ],
    description: 'A sharp, balanced dual-edge sword tuned to Dion\'s photon oscillation.',
    effects: ['ATK +45', 'Crit Rate +15%', 'Support Attack Follow-up Chance +20%'],
    growBookLink: {
      characterId: 'raze',
      nodeId: 'raze_vanguard',
      statBoost: '+25 ATK, +10 SPD',
      skillUnlocked: 'Photon Edge'
    }
  },
  {
    id: 'witch_broom',
    name: 'Witch\'s Broom',
    category: 'Weapons',
    element: 'Wind',
    targetELevel: 70,
    baseQuality: 78,
    requiredIngredients: [
      { slotName: 'Wood Cane', allowedCategories: ['Plants'], defaultIngredientId: 'spinflower' },
      { slotName: 'Spirit Core', allowedCategories: ['Monster Drops', 'Liquids'], defaultIngredientId: 'puni_jelly' }
    ],
    description: 'Chloe and Ulrika\'s flying wand broom with built-in spell amplification bristles.',
    effects: ['MAG +50', 'SP Cost -15%', 'Wind Spell Boost +25%'],
    growBookLink: {
      characterId: 'chloe',
      nodeId: 'chloe_broom',
      statBoost: '+20 MAG, +15 SP',
      skillUnlocked: 'Hex Vortex'
    }
  },
  {
    id: 'platinum_mail',
    name: 'Platinum Mail',
    category: 'Armor',
    element: 'Earth',
    targetELevel: 85,
    baseQuality: 90,
    requiredIngredients: [
      { slotName: 'Heavy Ingot', allowedCategories: ['Ores'], defaultIngredientId: 'festis' },
      { slotName: 'Dragon Plate', allowedCategories: ['Monster Drops'], defaultIngredientId: 'dragon_scale' }
    ],
    description: 'Solid forged cuirass etched with protective ward runes.',
    effects: ['DEF +60', 'HP +150', 'Support Guard Damage Cut +30%'],
    growBookLink: {
      characterId: 'pepperoni',
      nodeId: 'pep_mail',
      statBoost: '+40 HP, +25 DEF',
      skillUnlocked: 'Titan Bulwark'
    }
  },
  {
    id: 'symbol_uroboros',
    name: 'Symbol of Uroboros',
    category: 'Accessories',
    element: 'Dark',
    targetELevel: 95,
    baseQuality: 92,
    requiredIngredients: [
      { slotName: 'Dark Fluid', allowedCategories: ['Liquids'], defaultIngredientId: 'dark_dew' },
      { slotName: 'Thunder Conduit', allowedCategories: ['Ores'], defaultIngredientId: 'lightning_stone' }
    ],
    description: 'An ancient talisman showing a serpent biting its own tail, symbolizing infinite mana.',
    effects: ['Regenerate 10% SP per turn', 'Time-Card Cooldown -20%', 'All Elements RES +15'],
    growBookLink: {
      characterId: 'lily',
      nodeId: 'lily_uroboros',
      statBoost: '+20 SP, +15 RES',
      skillUnlocked: 'Infinite Aether'
    }
  },
  {
    id: 'elixir',
    name: 'Elixir of Al-Revis',
    category: 'Consumables',
    element: 'Light',
    targetELevel: 100,
    baseQuality: 100,
    requiredIngredients: [
      { slotName: 'Holy Miracle Herb', allowedCategories: ['Plants'], defaultIngredientId: 'holy_herb' },
      { slotName: 'Shining Essence', allowedCategories: ['Monster Drops'], defaultIngredientId: 'shining_feather' }
    ],
    description: 'The pinnacle of school alchemy! The absolute panacea that heals all mortal limits.',
    effects: ['Full HP/SP Revive All', 'Max Burst Gauge Instantly', 'Invincibility for 1 Turn'],
    growBookLink: {
      characterId: 'ulrika',
      nodeId: 'ulrika_elixir',
      statBoost: '+50 HP, +30 SP, +25 MAG',
      skillUnlocked: 'Genesis Spark'
    }
  }
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'raze',
    name: 'Raze',
    fullName: 'Razeluxe Meitzen',
    title: 'Pragmatic Alchemist & Student Council Knight',
    route: 'Raze',
    manaPartner: 'Dion (Light Mana)',
    weapon: 'Dual Sword & Ring Daggers',
    role: 'Fast Physical / Light Attacker & Burst Finisher',
    avatarBg: 'from-blue-900 via-indigo-900 to-slate-900',
    accentColor: '#38bdf8',
    description: 'A reserved, pragmatic student who enrolls at Al-Revis with a secret past and a contract with the Light Mana Dion. Unlike carefree students, Raze treats alchemy with strict martial discipline.',
    combatStyle: 'Rapid multi-hit slashes, Time-card manipulation, and blazing light elemental finishers.',
    stats: {
      hp: 840,
      sp: 210,
      atk: 145,
      def: 95,
      mag: 110,
      res: 88,
      spd: 130
    },
    skills: [
      {
        name: 'Phantom Flare',
        spCost: 24,
        type: 'Active',
        element: 'Fire',
        description: 'Blends sword thrusts with concentrated flame orbs to ignite the target.'
      },
      {
        name: 'Overdrive Slash',
        spCost: 38,
        type: 'Active',
        element: 'Light',
        description: 'Dion charges Raze\'s blades into beam sabers, dealing 4 consecutive critical strikes.'
      },
      {
        name: 'Sonic Step',
        spCost: 0,
        type: 'Support Attack',
        element: 'Wind',
        description: 'Swaps in immediately after an ally strike to deliver an instant follow-up cross-slash.'
      },
      {
        name: 'Aegis Parry',
        spCost: 0,
        type: 'Support Guard',
        element: 'Light',
        description: 'Jumps in front of an ally, deflecting 60% of incoming physical damage with Dion\'s barrier.'
      },
      {
        name: 'Intimate Burst: Solar Judgment',
        spCost: 80,
        type: 'Finisher',
        element: 'Light',
        description: 'Channeling Dion\'s full celestial luminescence into an orbital laser annihilation.'
      }
    ],
    quotes: [
      '“Alchemy is a tool. What matters is the will behind the cauldron.”',
      '“Dion, lend me your blade. We end this in one stroke!”',
      '“I don\'t need praise. I just need results.”'
    ],
    nelkeProfile: {
      japaneseVA: 'Daisuke Ono (小野大輔)',
      townTitle: 'Disciplined Dual-Blade Alchemist',
      westwaldSpecialty: 'Weapons, Attack Items & Frontier Patrol',
      assignedFacilities: [
        'Weapon Synthesis Workshop (Atelier)',
        'Equipment & Armor Forge',
        'Frontier Expedition Outpost'
      ],
      investigationRole: 'Frontline Vanguard & Boss Slayer (High Single-Target DPS)',
      crossSeriesInteractions: [
        {
          characterName: 'Nelke von Lestamm',
          series: 'Nelke and the Legendary Alchemists',
          interactionSummary: 'Nelke admires Raze\'s punctuality and combat discipline. Raze respects Nelke\'s organizational acumen in running Westwald efficiently without bureaucratic waste.'
        },
        {
          characterName: 'Vayne Aurelius',
          series: 'Mana Khemia: Alchemists of Al-Revis',
          interactionSummary: 'Raze meets the legendary senior alchemist from Al-Revis\' past era. They compare notes on Mana contracts (Dion vs Sulpher) and campus traditions.'
        },
        {
          characterName: 'Ulrika Mulberry',
          series: 'Mana Khemia 2: Fall of Alchemy',
          interactionSummary: 'Despite their campus rivalry, Raze quietly watches over Ulrika\'s safety in Westwald, making sure her wild cauldron experiments don\'t blow up the district.'
        },
        {
          characterName: 'Sterkenburg Cranach (Sterk)',
          series: 'Atelier Rorona / Arland',
          interactionSummary: 'Sterk and Raze bond over knightly discipline, weapon maintenance, and the eternal struggle of supervising chaotic young alchemist prodigies.'
        }
      ],
      nelkeBattleSkills: [
        {
          name: 'Photon Blade',
          japaneseName: 'フォトンブレード',
          type: 'Attack',
          effect: 'Strikes an enemy with twin light blades, dealing heavy Physical & Light damage and raising own ATK.'
        },
        {
          name: 'Cross Break',
          japaneseName: 'クロスブレイク',
          type: 'Attack',
          effect: 'Rapid X-shaped cross slash that lowers target DEF and inflicts delay on enemy turn order.'
        },
        {
          name: 'Mana Overdrive',
          japaneseName: 'マナオーバードライブ',
          type: 'Support',
          effect: 'Channels Dion\'s luminous ether, granting himself Critical Rate +50% and Speed +30% for 3 turns.'
        },
        {
          name: 'Solar Judgment: Radiant Nova',
          japaneseName: 'ソーラージャッジメント',
          type: 'Special',
          effect: 'Full-power burst unleashing an orbital light laser column that decimates all enemy ranks.'
        }
      ],
      westwaldEventDialogues: [
        {
          title: 'A Familiar Scent of Cauldron Smoke',
          sceneContext: 'Nelke visits Raze\'s workshop in the Northern District of Westwald.',
          lines: [
            { speaker: 'Nelke', text: 'Good day, Razeluxe! How is the synthesis queue for the frontier defense team coming along?' },
            { speaker: 'Raze', text: 'On schedule, Lady Nelke. The enchanted blades and flame bombs are already packed and inspected.' },
            { speaker: 'Nelke', text: 'Incredible! You\'re always so dependable. I never have to worry about missing deadlines with you.' },
            { speaker: 'Raze', text: 'In Al-Revis, missing an assignment meant failing the semester. Old habits die hard. Besides... if I finish early, I can keep an eye on Ulrika\'s workshop before she sets off another fertilizer explosion.' }
          ]
        },
        {
          title: 'Two Eras of Al-Revis',
          sceneContext: 'Raze encounters Vayne Aurelius walking through the central plaza.',
          lines: [
            { speaker: 'Vayne', text: 'You\'re... from Al-Revis Academy as well, aren\'t you? Though your uniform looks a bit different from my time.' },
            { speaker: 'Raze', text: 'Yes. I\'m Razeluxe Meitzen. You must be Vayne Aurelius from the academy\'s historical archives. It\'s an honor.' },
            { speaker: 'Vayne', text: 'Haha, please, no need to be so formal! How is the academy doing now? Are the cauldrons still bubbling as lively as ever?' },
            { speaker: 'Raze', text: 'Livelier than ever. Especially with students like Ulrika turning every semester into an adventure.' }
          ]
        }
      ],
      crossoverLore: 'In Nelke & the Legendary Alchemists, Raze brings his sharp intellect and unmatched twin-blade martial arts to Westwald. He acts as one of the premier combatants for investigating high-threat monster zones while reliably fulfilling high-grade weapon and armor synthesis requests for the town\'s defense forces.'
    }
  },
  {
    id: 'ulrika',
    name: 'Ulrika',
    fullName: 'Ulrika Mulberry',
    title: 'Spirited Atelier Prodigy & Egg Hatchling Alchemist',
    route: 'Ulrika',
    manaPartner: 'Uryu (Mana of Life / Baby Mana)',
    weapon: 'Alchemical Staff & Cauldrons',
    role: 'Party Support, Elemental Magic & Chaos Burst',
    avatarBg: 'from-amber-700 via-rose-900 to-amber-950',
    accentColor: '#fbbf24',
    description: 'An enthusiastic, sunny-spirited girl from the countryside who hatched a mystical Mana egg containing Uryu. Her unorthodox, creative approach to alchemy often turns lab explosions into miraculous discoveries.',
    combatStyle: 'Summons cauldrons, bouncy Mana pets, and explosive area-of-effect elemental spells.',
    stats: {
      hp: 710,
      sp: 320,
      atk: 90,
      def: 80,
      mag: 160,
      res: 125,
      spd: 105
    },
    skills: [
      {
        name: 'Uryu Smash!',
        spCost: 20,
        type: 'Active',
        element: 'Earth',
        description: 'Uryu inflates into a giant bouncy orb and flattens the enemy frontline.'
      },
      {
        name: 'Cauldron Surprise',
        spCost: 35,
        type: 'Active',
        element: 'Neutral',
        description: 'Hurls random alchemical reagents into the fray, granting buffs or applying party heal.'
      },
      {
        name: 'Ducky Dash',
        spCost: 0,
        type: 'Support Attack',
        element: 'Water',
        description: 'Leaps in during combo with a flying splash hammer to delay enemy time cards.'
      },
      {
        name: 'Uryu Hug Shield',
        spCost: 0,
        type: 'Support Guard',
        element: 'Neutral',
        description: 'Uryu acts as a soft cushion to absorb magical damage for the defending ally.'
      },
      {
        name: 'Intimate Burst: Genesis Wonderland',
        spCost: 80,
        type: 'Finisher',
        element: 'Light',
        description: 'Ulrika and Uryu awaken the primal Mana of origin, showering the field in rainbow starbursts.'
      }
    ],
    quotes: [
      '“If at first your cauldron doesn\'t brew, stir it twice as fast!”',
      '“Uryu, hang on tight! We\'re going to show them true Atelier magic!”',
      '“A good alchemist never leaves an ingredient behind!”'
    ],
    nelkeProfile: {
      japaneseVA: 'Ayako Kawasumi (川澄綾子)',
      townTitle: 'Bouncy Atelier Prodigy & Mana Caretaker',
      westwaldSpecialty: 'Food, Agricultural Harvest, Consumables & Confectionery',
      assignedFacilities: [
        'Gourmet Food & Confectionery Atelier',
        'Medicinal Herb Garden & Farm',
        'Boutique Sundries & Toy Workshop'
      ],
      investigationRole: 'Party Morale Booster, Area Healer & Item Thrower',
      crossSeriesInteractions: [
        {
          characterName: 'Nelke von Lestamm',
          series: 'Nelke and the Legendary Alchemists',
          interactionSummary: 'Nelke is charmed by Ulrika\'s boundless cheer and Uryu\'s adorable squeaks. Ulrika happily invents new town dishes using Westwald crops.'
        },
        {
          characterName: 'Marie (Marlone)',
          series: 'Atelier Marie: The Alchemist of Salburg',
          interactionSummary: 'Marie and Ulrika instantly bond over their mutual talent for creating unexpected laboratory explosions and sharing laughs over unorthodox recipes.'
        },
        {
          characterName: 'Sophie Neuenmuller',
          series: 'Atelier Sophie / Mysterious',
          interactionSummary: 'Sophie and Ulrika share deep talks about making alchemy bring smiles to everyone. Sophie is completely captivated by Uryu\'s softness.'
        },
        {
          characterName: 'Razeluxe Meitzen',
          series: 'Mana Khemia 2: Fall of Alchemy',
          interactionSummary: 'Ulrika constantly challenges Raze to synthesis contests in Westwald, teasing his serious face and making sure he eats her freshly baked pies.'
        }
      ],
      nelkeBattleSkills: [
        {
          name: 'Uryu Bouncy Roll',
          japaneseName: 'ウリューころころ',
          type: 'Attack',
          effect: 'Sends baby Mana Uryu rolling across the battlefield, damaging all enemies with high chance of Stun.'
        },
        {
          name: 'Cheerful Cauldron Soup',
          japaneseName: '元気いっぱい大鍋スープ',
          type: 'Support',
          effect: 'Brews a restorative broth that restores 40% HP and cures all status ailments for the entire vanguard.'
        },
        {
          name: 'Uryu Cheering Squad',
          japaneseName: 'ウリュー応援団',
          type: 'Support',
          effect: 'Uryu waves cheering pom-poms, increasing all allies\' Drive Gauge gain by 50% for 3 turns.'
        },
        {
          name: 'Genesis Wonderland: Star Symphony',
          japaneseName: '創世ワンダーランド',
          type: 'Special',
          effect: 'Ulrika and Uryu trigger a magnificent fireworks display of primal mana, dealing colossal magic damage and bestowing Auto-Revive on allies.'
        }
      ],
      westwaldEventDialogues: [
        {
          title: 'The Great Westwald Pastry Experiment',
          sceneContext: 'Ulrika invites Nelke and Sophie to taste her latest pastry creation in Westwald.',
          lines: [
            { speaker: 'Ulrika', text: 'Tadaaa! Presenting the Mulberry Special: Honey-Glazed Westwald Berry Tart, synthesized with 100% natural love and a pinch of glowing crystal powder!' },
            { speaker: 'Nelke', text: 'Oh, it smells heavenly! Wait... did you say crystal powder?! Is that edible?' },
            { speaker: 'Sophie', text: 'Uryu is already munching on a slice, so it must be super safe and tasty! *munch* ...Wah! It\'s delicious and sparkling inside my mouth!' },
            { speaker: 'Ulrika', text: 'See? That\'s the magic of Al-Revis cuisine! Uryu, give Lady Nelke a slice!' },
            { speaker: 'Uryu', text: '*Kyuu-kyuu!* (Happily presents a glowing tart slice to Nelke)' }
          ]
        },
        {
          title: 'Atelier Mischief Across Time',
          sceneContext: 'Ulrika and Marie chat outside the synthesis greenhouse.',
          lines: [
            { speaker: 'Marie', text: 'You know, Ulrika, back in Salburg Academy my teacher Professor Ingrid always yelled at me for blowing up cauldrons.' },
            { speaker: 'Ulrika', text: 'Haha! At Al-Revis, our teacher Tony gave me extra credits once just because my explosion blew away a rogue ghost monster!' },
            { speaker: 'Marie', text: 'Now THAT is my kind of school! We should team up and synthesize the ultimate explosive fertilizer for Nelke\'s fields!' }
          ]
        }
      ],
      crossoverLore: 'In Nelke & the Legendary Alchemists, Ulrika is summoned to Westwald with her beloved baby Mana Uryu. She runs one of the town\'s most beloved food and sundries ateliers, charming the townspeople and bridging connections between legendary alchemists from across the 20-year Atelier series history.'
    }
  },
  {
    id: 'lily',
    name: 'Lily',
    fullName: 'Lily Levin',
    title: 'Noble Rapier Mistress & Raze\'s Childhood Confidante',
    route: 'Raze',
    manaPartner: 'None (Martial Fencer)',
    weapon: 'Electrified Rapier',
    role: 'Lightning Striker & Time-Card Delay Specialist',
    avatarBg: 'from-cyan-900 via-blue-950 to-slate-900',
    accentColor: '#38bdf8',
    description: 'A haughty yet deeply loyal aristocrat who joined Al-Revis alongside Raze. She excels at rapid precision fencing with electric arc infusions.',
    combatStyle: 'Multi-thrust thrusting attacks, inflicting Paralysis and delaying enemy turns.',
    stats: {
      hp: 760,
      sp: 240,
      atk: 135,
      def: 85,
      mag: 120,
      res: 95,
      spd: 140
    },
    skills: [
      {
        name: 'Lightning Thrust',
        spCost: 18,
        type: 'Active',
        element: 'Lightning',
        description: 'Pierces through defenses with a surge of high-voltage fencing.'
      },
      {
        name: 'Noble Pirouette',
        spCost: 40,
        type: 'Active',
        element: 'Wind',
        description: 'Spins gracefully across all foes, inflicting time-card pushback.'
      }
    ],
    quotes: [
      '“Bow before the elegance of house Levin!”',
      '“Raze, do try to keep up with my tempo!”'
    ]
  },
  {
    id: 'chloe',
    name: 'Chloe',
    fullName: 'Chloe Hartogh',
    title: 'Dark Magic Scholar & Cursing Specialist',
    route: 'Ulrika',
    manaPartner: 'None (Gothic Grimoire Pact)',
    weapon: 'Cursed Broom & Hex Dolls',
    role: 'Debuffer, Dark Magic & Status Inflictor',
    avatarBg: 'from-purple-950 via-slate-900 to-indigo-950',
    accentColor: '#c084fc',
    description: 'A quiet, gothic girl who has a morbid curiosity with curses, dark hexes, and voodoo dolls, but secretly cares for Ulrika and her friends.',
    combatStyle: 'Inflicts Poison, Curse, Sleep, and casts crushing Dark gravity spells.',
    stats: {
      hp: 680,
      sp: 340,
      atk: 75,
      def: 75,
      mag: 175,
      res: 140,
      spd: 95
    },
    skills: [
      {
        name: 'Hex Doll: Torment',
        spCost: 22,
        type: 'Active',
        element: 'Dark',
        description: 'Pins a voodoo needle to drop enemy defense and magic resist.'
      },
      {
        name: 'Abyssal Gravity',
        spCost: 48,
        type: 'Active',
        element: 'Dark',
        description: 'Summons a miniature black hole that crushes all targets.'
      }
    ],
    quotes: [
      '“Hehehe... would you like me to sew a doll in your likeness?”',
      '“Fall into darkness and sleep forever...”'
    ]
  },
  {
    id: 'pepperoni',
    name: 'Pepperoni',
    fullName: 'Pepperoni (Pep)',
    title: 'Fairy Knight & Gourmet Chef',
    route: 'Ulrika',
    manaPartner: 'None (Woodsman Fairy)',
    weapon: 'Giant Cleaver & Culinary Bags',
    role: 'High HP Tank & Party Sustenance Chef',
    avatarBg: 'from-emerald-950 via-teal-900 to-slate-900',
    accentColor: '#34d399',
    description: 'A large, cheerful fairy knight with a passion for romance novels and high cuisine. His giant frame protects Ulrika from harm.',
    combatStyle: 'Heavy Earth swings, high damage soaking, and support food healing.',
    stats: {
      hp: 1150,
      sp: 180,
      atk: 150,
      def: 130,
      mag: 70,
      res: 75,
      spd: 80
    },
    skills: [
      {
        name: 'Gourmet Feast',
        spCost: 25,
        type: 'Active',
        element: 'Earth',
        description: 'Whips up a 3-course meal on the battlefield, restoring 300 HP to everyone.'
      },
      {
        name: 'Meat Cleaver Slam',
        spCost: 32,
        type: 'Active',
        element: 'Earth',
        description: 'Smashes down with titanic fairy strength to shatter physical guards.'
      }
    ],
    quotes: [
      '“Love and cooking conquer all obstacles in life!”',
      '“Stand behind Pepperoni, little Ulrika!”'
    ]
  },
  {
    id: 'etward',
    name: 'Etward',
    fullName: 'Etward (Et)',
    title: 'Hyperactive Wind Dancer & Claw Fighter',
    route: 'Raze',
    manaPartner: 'Nimbi (Wind Mana)',
    weapon: 'Iron Claws',
    role: 'Blazing Fast Speed & Combo Chain Multiplier',
    avatarBg: 'from-amber-900 via-orange-950 to-slate-900',
    accentColor: '#fb923c',
    description: 'A boisterous, feline-like martial artist who can never sit still. She loves fighting, gambling, and teasing Raze.',
    combatStyle: 'Unleashes 10-hit claw combos that rapidly fill the Burst Gauge.',
    stats: {
      hp: 790,
      sp: 210,
      atk: 140,
      def: 82,
      mag: 90,
      res: 80,
      spd: 165
    },
    skills: [
      {
        name: 'Wild Scratch Flurry',
        spCost: 20,
        type: 'Active',
        element: 'Wind',
        description: 'Shreds the enemy with a whirlwind of claws (+12% Burst gauge).'
      },
      {
        name: 'Cyclone Kick',
        spCost: 36,
        type: 'Active',
        element: 'Wind',
        description: 'Rounds up all enemies in a tornado and slams them down.'
      }
    ],
    quotes: [
      '“Yahoo! Let\'s go make some noise!”',
      '“Too slow, slowpoke! Catch me if you can!”'
    ]
  }
];

export const MANA_SPIRITS: ManaSpirit[] = [
  {
    id: 'dion',
    name: 'Dion',
    title: 'Mana of Light',
    element: 'Light',
    contractor: 'Razeluxe Meitzen',
    affinityTraits: ['Calm', 'Disciplined', 'Purifying', 'Analytical'],
    lore: 'An enigmatic, blade-shaped Light Mana who chose Raze as his contractor. Provides luminous laser blades and defensive photon refraction.',
    color: '#38bdf8',
    nelkeData: {
      japaneseVoice: 'Light Mana Resonance (Special FX)',
      townRole: 'Westwald Sacred Light Guardian & Blade Catalyst',
      mascotRank: 'SSR Divine Vanguard Spirit',
      favoriteWestwaldSnacks: ['Pure Light Crystals', 'Refined Ether Water', 'Sunlight Dewdrops'],
      nelkeSupportPassives: [
        {
          name: 'Blade of Dawn',
          japaneseName: 'あけぼののやいば',
          effect: 'Grants +20% Critical hit rate and Light element damage to Raze and vanguard frontline allies in Westwald expeditions.'
        },
        {
          name: 'Photon Aegis Barrier',
          japaneseName: 'フォトンシールド',
          effect: 'Nullifies all fatal single-hit attacks for frontline allies once per expedition battle.'
        }
      ],
      townEventLore: 'Dion stands steadfast beside Raze in Westwald, observing the interdimensional congregation of alchemists while keeping a watchful eye on Uryu to prevent chaotic accidents.',
      crossSeriesInteractions: [
        {
          characterName: 'Razeluxe Meitzen',
          series: 'Mana Khemia 2 / Nelke',
          interactionSummary: 'Dion channels radiant photon energy straight into Raze’s custom blades during frontline combat in Westwald.'
        },
        {
          characterName: 'Uryu (Mana of Life)',
          series: 'Mana Khemia 2 / Nelke',
          interactionSummary: 'Maintains a stoic, paternal vigilance over Uryu whenever the baby Mana wanders near hazardous synthesis cauldrons.'
        }
      ],
      voiceCries: ['“The light shall guide our blade.”', '“Stay vigilant, Raze.”']
    }
  },
  {
    id: 'uryu',
    name: 'Uryu',
    title: 'Mana of Life & Origin',
    element: 'Neutral',
    contractor: 'Ulrika Mulberry',
    affinityTraits: ['Playful', 'Bouncy', 'Inquisitive', 'Adaptive'],
    lore: 'Hatched from an ancient egg found by Ulrika. Uryu is a baby Mana with limitless potential who can mimic other elemental properties and loves snacks.',
    color: '#fbbf24',
    nelkeData: {
      japaneseVoice: 'Aya Hirano (平野綾) / Voice FX',
      townRole: 'Town Mascot, Morale Booster & Legendary Sweets Taster',
      mascotRank: 'SSR Royal Sweetheart / Miracle Companion',
      favoriteWestwaldSnacks: [
        'Westwald Honey Berry Tart',
        'Grounded Rainbow Apple Pie',
        'Fluffy Fairy Biscuit & Jam',
        'Aroma Glazed Sugar Donut',
        'Sugar Pearl Sparkling Float'
      ],
      nelkeSupportPassives: [
        {
          name: "Uryu's Feast Miracle",
          japaneseName: 'ウリューのごちそうミラクル',
          effect: 'When Ulrika synthesizes food or snacks in Westwald ateliers, production output increases by +20% and town resident happiness rises.'
        },
        {
          name: 'Playful Wings of Light',
          japaneseName: 'ひかりのはね',
          effect: 'In Westwald investigation expeditions, provides passive +15% turn speed and restores 25% HP to frontline allies when HP drops below 30%.'
        },
        {
          name: 'Curious Mana Spark',
          japaneseName: 'まなのきらめき',
          effect: 'Emits a pulse of pure origin ether that charges the party Drive/Burst gauge +10% at the start of each turn cycle.'
        }
      ],
      townEventLore: 'In Westwald, Uryu is universally beloved by all arriving alchemists across 20 years of Atelier history. Ulrika carries Uryu everywhere around town, sampling pastries with Marie, Elie, and Meruru, while filling the town with joyful Mana sparkles.',
      crossSeriesInteractions: [
        {
          characterName: 'Nelke von Lestamm',
          series: 'Nelke & the Legendary Alchemists',
          interactionSummary: 'Nelke is utterly enchanted by Uryu’s round shape and joyful squeaks, frequently inviting Ulrika and Uryu to Town Hall to alleviate administrative fatigue.'
        },
        {
          characterName: 'Marie (Marlone)',
          series: 'Atelier Marie (Salburg)',
          interactionSummary: 'Marie shared experimental Salburg cheese crackers; Uryu ate them with glee, performing aerial spins that had the Salburg alchemist roaring with laughter.'
        },
        {
          characterName: 'Rorona (Rorolina Frixell)',
          series: 'Atelier Rorona (Arland)',
          interactionSummary: 'Rorona baked a special 7-color miracle pie for Uryu. Uryu ate it in one swift gulp and nuzzled Rorona’s cheek with glowing sparkles.'
        },
        {
          characterName: 'Meruru (Merurulince Rede Arls)',
          series: 'Atelier Meruru (Arland)',
          interactionSummary: 'Meruru and Uryu chased luminous forest butterflies together during an exploration mission outside Westwald.'
        },
        {
          characterName: 'Dion (Mana of Light)',
          series: 'Mana Khemia 2 / Nelke',
          interactionSummary: 'Dion acts as a stern yet caring elder spirit, ensuring Uryu doesn’t eat raw explosive alchemical catalysts.'
        }
      ],
      voiceCries: [
        '“Kyuu-kyuu~! Uryuu-u!” (Happy munching)',
        '“Pii-pii! Uryuu!” (Excited flap)',
        '“Kyuuu~? (Inquisitive head tilt)',
        '“Uryuu-u~! ✨” (Burst of rainbow Mana sparkles)'
      ]
    }
  },
  {
    id: 'diemia',
    name: 'Diemia',
    title: 'Mana of Fire & Blade',
    element: 'Fire',
    contractor: 'Flay Gunnar / Workshop Alumni',
    affinityTraits: ['Passionate', 'Blazing', 'Aggressive', 'Brave'],
    lore: 'Embodied inside a burning lance. Infuses strikes with explosive heat and triggers instantaneous Burst state combustion.',
    color: '#f87171'
  },
  {
    id: 'nimbi',
    name: 'Nimbi',
    title: 'Mana of Wind',
    element: 'Wind',
    contractor: 'Etward',
    affinityTraits: ['Free-spirited', 'Swift', 'Unpredictable', 'Joyful'],
    lore: 'The spirit of mountain gales. Grants contractors unrivaled agility and the power to manipulate atmospheric pressure.',
    color: '#4ade80'
  },
  {
    id: 'siren',
    name: 'Siren',
    title: 'Mana of Water & Sound',
    element: 'Water',
    contractor: 'Al-Revis Music Guild',
    affinityTraits: ['Gentle', 'Harmonious', 'Restorative', 'Empathetic'],
    lore: 'A mermaid-like spirit of melodies and healing spring tides. Cleanses negative ether pollution and cures all status afflictions.',
    color: '#60a5fa'
  },
  {
    id: 'fanatos',
    name: 'Fanatos',
    title: 'Mana of Dark & Time',
    element: 'Dark',
    contractor: 'Alchemical Arch-Mages',
    affinityTraits: ['Mysterious', 'Calculating', 'Solemn', 'Unyielding'],
    lore: 'Carries the scythe of entropy. Capable of freezing time cards and inflicting irresistible mortality curses.',
    color: '#c084fc'
  }
];

export const INITIAL_GROWBOOK_NODES: Record<string, GrowBookNode[]> = {
  raze: [
    {
      id: 'node_1',
      recipeId: 'healing_jar',
      recipeName: 'Healing Jar',
      x: 0,
      y: 0,
      statBonus: { stat: 'HP', value: 40 },
      skillName: 'First Aid Bandage',
      skillType: 'Support',
      skillDescription: 'Restores 15% HP when defending in back-row.',
      isUnlocked: true,
      element: 'Water'
    },
    {
      id: 'node_2',
      recipeId: 'vanguard_blade',
      recipeName: 'Vanguard Blade',
      x: 1,
      y: 0,
      statBonus: { stat: 'ATK', value: 25 },
      skillName: 'Photon Edge',
      skillType: 'Active',
      skillDescription: 'Deals 220 Light physical damage.',
      isUnlocked: false,
      element: 'Light'
    },
    {
      id: 'node_3',
      recipeId: 'flame_flute',
      recipeName: 'Flame Flute',
      x: 0,
      y: 1,
      statBonus: { stat: 'MAG', value: 18 },
      skillName: 'Blazing Brand',
      skillType: 'Passive',
      skillDescription: 'Normal attacks have 20% chance to Burn.',
      isUnlocked: false,
      element: 'Fire'
    },
    {
      id: 'node_4',
      recipeId: 'tera_flame',
      recipeName: 'Tera Flame',
      x: 1,
      y: 1,
      statBonus: { stat: 'ATK', value: 45 },
      skillName: 'Crimson Apocalypse',
      skillType: 'Finisher',
      skillDescription: 'Solar eruption finishing technique.',
      isUnlocked: false,
      element: 'Fire'
    },
    {
      id: 'node_5',
      recipeId: 'symbol_uroboros',
      recipeName: 'Symbol of Uroboros',
      x: 2,
      y: 1,
      statBonus: { stat: 'SPD', value: 20 },
      skillName: 'Quick Reaction',
      skillType: 'Passive',
      skillDescription: 'Reduces turn cooldown after Time Cards by 15%.',
      isUnlocked: false,
      element: 'Dark'
    }
  ],
  ulrika: [
    {
      id: 'u_node_1',
      recipeId: 'uni_bag',
      recipeName: 'Uni Bag',
      x: 0,
      y: 0,
      statBonus: { stat: 'ATK', value: 15 },
      skillName: 'Uni Toss Mastery',
      skillType: 'Active',
      skillDescription: 'Throws high velocity Unis with 35% stun.',
      isUnlocked: true,
      element: 'Earth'
    },
    {
      id: 'u_node_2',
      recipeId: 'healing_jar',
      recipeName: 'Healing Jar',
      x: 1,
      y: 0,
      statBonus: { stat: 'SP', value: 30 },
      skillName: 'Herbal Aroma',
      skillType: 'Passive',
      skillDescription: 'Increases all healing received by 25%.',
      isUnlocked: false,
      element: 'Water'
    },
    {
      id: 'u_node_3',
      recipeId: 'divine_jar',
      recipeName: 'Divine Jar',
      x: 0,
      y: 1,
      statBonus: { stat: 'MAG', value: 35 },
      skillName: 'Miracle Touch',
      skillType: 'Active',
      skillDescription: 'Restores all allies HP and applies Regen.',
      isUnlocked: false,
      element: 'Light'
    },
    {
      id: 'u_node_4',
      recipeId: 'witch_broom',
      recipeName: 'Witch\'s Broom',
      x: 1,
      y: 1,
      statBonus: { stat: 'RES', value: 25 },
      skillName: 'Cauldron Stirrer',
      skillType: 'Passive',
      skillDescription: 'Boosts synthesis E-Level bonus by +10.',
      isUnlocked: false,
      element: 'Wind'
    },
    {
      id: 'u_node_5',
      recipeId: 'elixir',
      recipeName: 'Elixir of Al-Revis',
      x: 2,
      y: 1,
      statBonus: { stat: 'MAG', value: 50 },
      skillName: 'Genesis Spark',
      skillType: 'Finisher',
      skillDescription: 'Awakens Uryu\'s ancient celestial form.',
      isUnlocked: false,
      element: 'Light'
    }
  ]
};

export const ACADEMY_ASSIGNMENTS: AcademyAssignment[] = [
  {
    id: 'assign_1',
    semester: 1,
    courseName: 'Basic Cauldron Alchemy 101',
    instructor: 'Instructor Zeppel',
    targetItemOrQuest: 'Synthesize a Healing Jar with at least 60 E-Level',
    requiredGradeCriteria: 'Grade A: E-Level 80+, Grade B: E-Level 60+, Grade C: E-Level 40+',
    recommendedRoute: 'Both',
    reward: 'Workshop Key & 300 Cole',
    completed: true,
    userGrade: 'A'
  },
  {
    id: 'assign_2',
    semester: 2,
    courseName: 'Field Foraging & Monster Subjugation',
    instructor: 'Flay Gunnar',
    targetItemOrQuest: 'Gather Flame Ore from Old Schoolhouse and forge Flame Flute',
    requiredGradeCriteria: 'Grade A: High Quality Flame Flute crafted',
    recommendedRoute: 'Raze',
    reward: 'Fire Ring & Combat Skill Tome',
    completed: false
  },
  {
    id: 'assign_3',
    semester: 3,
    courseName: 'Mana Egg Incubation & Creature Resonance',
    instructor: 'Marta Levin',
    targetItemOrQuest: 'Synthesize Uni Bag & nourish baby Mana with 3 element types',
    requiredGradeCriteria: 'Grade A: Complete within 3 campus cycles',
    recommendedRoute: 'Ulrika',
    reward: 'Mana Bangle & 800 Cole',
    completed: false
  },
  {
    id: 'assign_4',
    semester: 4,
    courseName: 'Advanced Metallurgy & Vanguard Armaments',
    instructor: 'Tony Eisler',
    targetItemOrQuest: 'Synthesize Vanguard Blade or Platinum Mail at 90+ E-Level',
    requiredGradeCriteria: 'Grade A: Unlocks Platinum Recipe book',
    recommendedRoute: 'Both',
    reward: 'Rare Catalyst: Dragon Scale',
    completed: false
  }
];

export const MANA_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'When starting an alchemical experiment in the workshop, your first instinct is:',
    options: [
      { text: 'Measure each reagent precisely and follow the blueprint to the letter.', spiritId: 'dion' },
      { text: 'Toss in spontaneous ingredients and see what wild magic happens!', spiritId: 'uryu' },
      { text: 'Maximize the flame heat and forge a weapon of immense power.', spiritId: 'diemia' },
      { text: 'Listen to the natural whisper of the wind and adjust fluidly.', spiritId: 'nimbi' }
    ]
  },
  {
    id: 2,
    question: 'In a difficult battle against a campus boss monster, what role suits you best?',
    options: [
      { text: 'Deliver rapid, surgical critical strikes with laser focus.', spiritId: 'dion' },
      { text: 'Support allies with cheerful buffs, snacks, and bouncing shields.', spiritId: 'uryu' },
      { text: 'Charge the Burst Gauge immediately and launch a colossal finisher.', spiritId: 'diemia' },
      { text: 'Disrupt enemy time cards and sing songs of deep ocean healing.', spiritId: 'siren' }
    ]
  },
  {
    id: 3,
    question: 'Which element resonates most with your alchemical philosophy?',
    options: [
      { text: 'Light: Order, clarity, speed, and truth.', spiritId: 'dion' },
      { text: 'Primal Life: Infinite wonder, growth, and surprise.', spiritId: 'uryu' },
      { text: 'Fire: Unstoppable drive, courage, and intense passion.', spiritId: 'diemia' },
      { text: 'Dark & Time: Patience, ancient esoteric wisdom, and deep secrets.', spiritId: 'fanatos' }
    ]
  }
];

export const FACULTY_NPCS: FacultyNPC[] = [
  {
    id: 'flay_gunnar',
    name: 'Flay Gunnar',
    fullName: 'Flay Gunnar (The Defender of Justice)',
    role: 'Instructor & Senior Hero',
    title: 'Legendary Al-Revis Graduate',
    affiliation: 'Al-Revis Academy Faculty & Justice Club',
    description: 'The bombastic, wildly passionate ex-student from Mana Khemia 1 who returned to Al-Revis as an instructor. Believes true alchemy is forged through justice, guts, and absurd physical conditioning.',
    favoriteItem: 'Flame Flute & Hero Cloak',
    quote: 'Justice never sleeps, and neither do alchemists during semester finals! Stand up and unleash your Burst!',
    avatarBg: 'from-amber-700 to-red-900'
  },
  {
    id: 'zeppel_kriever',
    name: 'Zeppel Kriever',
    fullName: 'Principal Zeppel Kriever',
    role: 'Principal of Al-Revis Academy',
    title: 'Keeper of the Mana Tree Archives',
    affiliation: 'Administration Office',
    description: 'The gentle-natured, slightly anxious headmaster of Al-Revis Academy. Dedicated to preserving the school during the catastrophic decline of Mana spirits across the world.',
    favoriteItem: 'Healing Jar & Ancient Scrolls',
    quote: 'Please, students... try not to blow up the West Wing cauldron room again this semester.',
    avatarBg: 'from-blue-800 to-indigo-950'
  },
  {
    id: 'tony_renee',
    name: 'Tony & Renee',
    fullName: 'Tony Eisler & Renee Valendorf',
    role: 'Rival Elite Workshop',
    title: 'Student Council Champions',
    affiliation: 'Honor Student Guild',
    description: 'The arrogant yet highly skilled student duo who challenge both Raze and Ulrika at every exam. Tony specializes in ruthless metallic alchemy, while Renee commands dark illusion arts.',
    favoriteItem: 'Platinum Mail & Pendelook',
    quote: 'Hah! You amateur commoners think you can out-synthesize the Academy elite?',
    avatarBg: 'from-purple-800 to-slate-900'
  },
  {
    id: 'marta_schevesti',
    name: 'Marta Schevesti',
    fullName: 'Marta Schevesti',
    role: 'Cafeteria Matron & Provisioner',
    title: 'Alchemical Nutritionist',
    affiliation: 'Campus Dining Hall',
    description: 'Warm, jovial caretaker of the student body who trades rare ingredients for freshly synthesized foods. Can discern an alchemist’s skill just by tasting their stew.',
    favoriteItem: 'Radish Uni & Clear Water',
    quote: 'Eat well, study hard, and never skip breakfast before a dungeon expedition!',
    avatarBg: 'from-emerald-800 to-teal-950'
  },
  {
    id: 'mr_goto',
    name: 'Mr. Goto',
    fullName: 'Mr. Goto (The Mysterious Familiar)',
    role: 'Supervisor & Mascot',
    title: 'Ancient Mana Scholar',
    affiliation: 'Ulrika’s Workshop Advisor',
    description: 'A peculiar, scholarly creature who guides Ulrika and keeps Pepperoni from eating the cauldron ingredients. Possesses deep knowledge of the lost Golden Age of Mana.',
    favoriteItem: 'Spinflower & Tea Leaves',
    quote: 'Hmph. Incompetence at this hour? Focus your mind on the Ether flow!',
    avatarBg: 'from-amber-800 to-yellow-950'
  }
];

export const DUNGEON_ZONES: DungeonZone[] = [
  {
    id: 'living_forest',
    name: 'Living Forest',
    japaneseName: '生きている森',
    chapterUnlocked: 'Chapter 1 (Prologue)',
    recommendedLevel: 5,
    environment: 'Lush temperate woodland surrounding Al-Revis campus grounds.',
    description: 'A vibrant ecosystem of sentient flora and gentle Puni slimes. The primary gathering zone for first-year apprentice alchemists learning basic herb extraction.',
    gatheringMaterials: ['Spinflower', 'Taun', 'Clear Water', 'Radish Uni'],
    enemies: ['Puni', 'Woodland Kobold', 'Mandrake', 'Forest Wolf'],
    bossName: 'Elder Wood Guardian',
    bgGradient: 'from-emerald-950 via-green-900 to-slate-950'
  },
  {
    id: 'winds_corridor',
    name: 'Wind\'s Corridor (Mist & Abyss)',
    japaneseName: '風の回廊',
    chapterUnlocked: 'Chapter 2',
    recommendedLevel: 15,
    environment: 'Floating sky ruins swept by fierce, perpetual gales.',
    description: 'Ancient suspended bridges where the Mana of Wind Nimbi once congregated. Requires balance and timing to harvest high-potency static lightning crystals.',
    gatheringMaterials: ['Lightning Stone', 'Spinflower', 'Taun', 'Festis'],
    enemies: ['Storm Falcon', 'Thunder Puni', 'Gale Kobold', 'Sky Harpy'],
    bossName: 'Gale Emperor Wyvern',
    bgGradient: 'from-cyan-950 via-teal-900 to-slate-950'
  },
  {
    id: 'old_schoolhouse',
    name: 'Old Schoolhouse & Vaults',
    japaneseName: '旧校舎',
    chapterUnlocked: 'Chapter 3',
    recommendedLevel: 24,
    environment: 'Abandoned subterranean corridors of the original academy campus.',
    description: 'Sealed off decades ago after catastrophic alchemy experiments. Haunted by rogue animated armor and lingering spectral energies.',
    gatheringMaterials: ['Festis', 'Dark Dew', 'Flame Ore', 'Puni Jelly'],
    enemies: ['Ghost Scholar', 'Living Armor', 'Shadow Bat', 'Alchemic Slime'],
    bossName: 'Grand Necromancer',
    specialCondition: 'Requires Lantern to reveal invisible doors.',
    bgGradient: 'from-purple-950 via-indigo-950 to-slate-950'
  },
  {
    id: 'fruit_hill',
    name: 'Fruit Hill & Orchards',
    japaneseName: 'フルーツの丘',
    chapterUnlocked: 'Chapter 4',
    recommendedLevel: 32,
    environment: 'Sunny hill terraces abundant with rare fruit trees and Uni bushes.',
    description: 'Home to prized alchemical delicacies. Pepperoni’s favorite foraging spot, teeming with giant golden Punis and aggressive bees.',
    gatheringMaterials: ['Radish Uni', 'Spinflower', 'Clear Water', 'Puni Jelly'],
    enemies: ['Gold Puni', 'Killer Bee', 'Fruit Mandragora', 'Treant'],
    bossName: 'Queen Hornet',
    bgGradient: 'from-amber-950 via-yellow-900 to-slate-950'
  },
  {
    id: 'dragons_grave',
    name: 'Dragon\'s Grave',
    japaneseName: '竜の墓場',
    chapterUnlocked: 'Chapter 6',
    recommendedLevel: 45,
    environment: 'Scorched volcanic badlands strewn with ancient draconic fossils.',
    description: 'A perilous wasteland where lava streams boil subterranean veins. Alchemists brave this inferno to claim indestructible Dragon Scales and core coals.',
    gatheringMaterials: ['Dragon Scale', 'Flame Ore', 'Festis', 'Lightning Stone'],
    enemies: ['Lava Drake', 'Fire Elemental', 'Magma Puni', 'Bone Golem'],
    bossName: 'Infernal Red Dragon',
    bgGradient: 'from-red-950 via-orange-950 to-slate-950'
  },
  {
    id: 'deep_sea_ruins',
    name: 'Deep Sea Ruins',
    japaneseName: '深海遺跡',
    chapterUnlocked: 'Chapter 7',
    recommendedLevel: 52,
    environment: 'Submerged oceanic temple beneath Al-Revis island shelf.',
    description: 'Sunken shrines of Siren’s oceanic clan. Pressure and aquatic mana require synthesizing Air Drops to breathe and explore freely.',
    gatheringMaterials: ['Pendelook', 'Clear Water', 'Holy Herb', 'Puni Jelly'],
    enemies: ['Abyssal Siren', 'Deep Leviathan', 'Kraken Spawn', 'Tidal Serpent'],
    bossName: 'Lord of the Tides',
    specialCondition: 'Requires Air Drop item in inventory to dive.',
    bgGradient: 'from-blue-950 via-sky-950 to-slate-950'
  },
  {
    id: 'heavens_road',
    name: 'Heaven\'s Road',
    japaneseName: '天の道',
    chapterUnlocked: 'Chapter 8',
    recommendedLevel: 60,
    environment: 'Crystal stairs ascending into the stratospheric aurora.',
    description: 'The sacred pilgrimage route to the upper Mana spheres. Only seasoned student alchemists carrying light-attuned items can climb its steps.',
    gatheringMaterials: ['Shining Feather', 'Holy Herb', 'Lightning Stone'],
    enemies: ['Celestial Gryphon', 'Archangel Golem', 'Sun Phoenix', 'Radiant Puni'],
    bossName: 'Solar Seraph',
    bgGradient: 'from-amber-900 via-yellow-950 to-slate-950'
  },
  {
    id: 'manas_sanctuary',
    name: 'Mana\'s Sanctuary (Secret Deep Realm)',
    japaneseName: 'マナの聖域',
    chapterUnlocked: 'Chapter 9 / Extra Scenario (Unite Mode)',
    recommendedLevel: 75,
    environment: 'The timeless primordial heart of the Mana Tree and origin of all alchemy.',
    description: 'The ultimate secret dungeon unlocked when Raze and Ulrika combine forces. Contains the recipes for "Godly Weapons", "Legendary Armaments", and the rare Dunkelheit blossom.',
    gatheringMaterials: ['Dunkelheit', 'Pendelook', 'Dragon Scale', 'Holy Herb', 'Shining Feather'],
    enemies: ['Chaos Chimera', 'Void Lord', 'Primordial Mana Shade', 'Eclipse Dragon'],
    bossName: 'Ancient Tree Avatar & Fall Incarnate',
    specialCondition: 'Accessible in Chapter 9 Week 2 & Extra Scenario.',
    bgGradient: 'from-indigo-950 via-purple-900 to-amber-950'
  }
];

export const BESTIARY: BestiaryEntry[] = [
  {
    id: 'puni',
    name: 'Puni',
    japaneseName: 'ぷにぷに',
    category: 'Puni',
    element: 'Water',
    weakness: ['Fire', 'Lightning'],
    resistance: ['Water'],
    hp: 120,
    locations: ['Living Forest', 'Puni Woods', 'Campus Grounds'],
    dropItems: ['Puni Jelly', 'Clear Water'],
    stealItem: 'Puni Jelly',
    description: 'The adorable, bouncy gelatinous mascot of the Atelier series. Attacks by squishing into a ball and dropping onto students.',
    tactics: 'Vulnerable to Fire Flute and physical rush attacks. Easy target for building initial Burst Gauge.'
  },
  {
    id: 'gold_puni',
    name: 'Gold Puni',
    japaneseName: 'ゴールドぷに',
    category: 'Puni',
    element: 'Light',
    weakness: ['Dark'],
    resistance: ['Light', 'Physical'],
    hp: 950,
    locations: ['Fruit Hill', 'Mana\'s Sanctuary'],
    dropItems: ['Festis', 'Shining Feather', '500 Cole'],
    stealItem: 'Gold Chunk',
    description: 'A gleaming, metallic subspecies of Puni that hoards shiny treasure and runs away swiftly if not stunned immediately.',
    tactics: 'High defense. Use magic attacks, Time Card delays, or Chloe’s Dark Hexes to eliminate before it flees.'
  },
  {
    id: 'storm_wyvern',
    name: 'Gale Emperor Wyvern',
    japaneseName: '嵐の飛竜',
    category: 'Dragon',
    element: 'Wind',
    weakness: ['Earth', 'Fire'],
    resistance: ['Wind', 'Water'],
    hp: 8400,
    locations: ['Wind\'s Corridor - Summit'],
    dropItems: ['Dragon Scale', 'Lightning Stone', 'Wind Feather'],
    stealItem: 'Dragon Fang',
    description: 'A terrifying draconic lord of the upper troposphere capable of unleashing hurricane gusts and sonic diving claws.',
    tactics: 'Place Earth Time Cards and switch in Raze or Enna for long-range piercing support attacks during Burst Mode.'
  },
  {
    id: 'living_armor',
    name: 'Living Knight Armor',
    japaneseName: '生ける鎧',
    category: 'Machine',
    element: 'Neutral',
    weakness: ['Lightning', 'Fire'],
    resistance: ['Earth', 'Physical'],
    hp: 2600,
    locations: ['Old Schoolhouse - Lower Vaults'],
    dropItems: ['Festis', 'Dark Dew'],
    stealItem: 'Polished Plate',
    description: 'An enchanted medieval suit of plate armor guarding abandoned classrooms. Wields a heavy broadsword with sweeping counter-attacks.',
    tactics: 'Physical resistance is high. Melt armor using Lightning Stone and Flame Flutes.'
  },
  {
    id: 'celestial_gryphon',
    name: 'Celestial Gryphon',
    japaneseName: '天翔る怪鳥',
    category: 'Beast',
    element: 'Light',
    weakness: ['Dark'],
    resistance: ['Light', 'Wind'],
    hp: 6800,
    locations: ['Heaven\'s Road'],
    dropItems: ['Shining Feather', 'Holy Herb'],
    stealItem: 'Gryphon Beak',
    description: 'A proud, majestic chimera of lion and eagle that roosts on the high skyway. Commands blinding flash storms.',
    tactics: 'Bring Chloe and Lily. Dispel its light buffs with Dark Dew alchemy bombs.'
  },
  {
    id: 'infernal_red_dragon',
    name: 'Infernal Red Dragon',
    japaneseName: '煉獄の巨竜',
    category: 'Dragon',
    element: 'Fire',
    weakness: ['Water', 'Ice'],
    resistance: ['Fire', 'Earth'],
    hp: 14500,
    locations: ['Dragon\'s Grave - Core Crater'],
    dropItems: ['Dragon Scale', 'Flame Ore', 'Dragon Heart'],
    stealItem: 'Molten Horn',
    description: 'An ancient apex dragon nesting amidst magma lakes. Its Magma Breath can wipe unprotected parties in one salvo.',
    tactics: 'Equip Fire Ward rings. Use Lily’s Siren Ice magic and Ulrika’s healing draughts to stabilize between turns.'
  },
  {
    id: 'chaos_chimera',
    name: 'Chaos Chimera',
    japaneseName: '混沌のキメラ',
    category: 'Boss',
    element: 'Dark',
    weakness: ['Light'],
    resistance: ['Dark', 'Fire', 'Water'],
    hp: 28000,
    locations: ['Mana\'s Sanctuary - Depth Sanctum'],
    dropItems: ['Dunkelheit', 'Pendelook', 'Elixir Core'],
    stealItem: 'Prismatic Mana Soul',
    description: 'A monstrous abomination born from the decaying residue of the Fall of Alchemy. Attacks multiple times per round with shifting elements.',
    tactics: 'Save Raze’s and Ulrika’s dual Finishing Bursts for the 200% Burst climax to burst down its final phase.'
  }
];

export const OST_CATALOG: OSTTrack[] = [
  {
    id: 'my_silly_days',
    title: 'My Silly Days (Opening Theme)',
    japaneseName: 'My Silly Days',
    disc: 1,
    trackNumber: 1,
    composer: 'Ken Nakagawa',
    vocalist: 'Chata',
    category: 'Vocal & Themes',
    bpm: 142,
    description: 'The vibrant, upbeat anime opening theme capturing the whimsical academy life and youthful alchemical dreams of Raze and Ulrika.',
    musicalStyle: 'Upbeat J-Pop with brass, sparkling bells, and driving drums.',
    notesSequence: [
      { note: 'C5', duration: 0.3 },
      { note: 'E5', duration: 0.3 },
      { note: 'G5', duration: 0.4 },
      { note: 'A5', duration: 0.6 },
      { note: 'G5', duration: 0.3 },
      { note: 'E5', duration: 0.3 },
      { note: 'D5', duration: 0.4 },
      { note: 'C5', duration: 0.8 }
    ]
  },
  {
    id: 'roar_of_delirium',
    title: 'Roar of Delirium (Standard Battle Theme)',
    japaneseName: '狂瀾の咆哮',
    disc: 1,
    trackNumber: 16,
    composer: 'Daisuke Achiwa',
    category: 'Battle',
    bpm: 156,
    description: 'Fast-paced, adrenaline-fueled battle theme featuring soaring acoustic violin solos, progressive rock electric guitars, and rapid bass rhythms.',
    musicalStyle: 'Progressive JRPG Battle Rock with furious violin and electric rhythm guitar.',
    notesSequence: [
      { note: 'A4', duration: 0.2 },
      { note: 'C5', duration: 0.2 },
      { note: 'D5', duration: 0.2 },
      { note: 'E5', duration: 0.4 },
      { note: 'D5', duration: 0.2 },
      { note: 'C5', duration: 0.2 },
      { note: 'A4', duration: 0.4 },
      { note: 'G4', duration: 0.2 },
      { note: 'A4', duration: 0.6 }
    ]
  },
  {
    id: 'defender_of_justice',
    title: 'Defender of Justice Has Come 2',
    japaneseName: '正義の味方がやってきた2',
    disc: 1,
    trackNumber: 5,
    composer: 'Ken Nakagawa',
    category: 'Campus & Workshop',
    bpm: 138,
    description: 'The bombastic, heroic brass march dedicated to Flay Gunnar. Exudes swagger, justice, and comic exuberance.',
    musicalStyle: 'Showy superhero marching brass with punchy snare accents.',
    notesSequence: [
      { note: 'G4', duration: 0.2 },
      { note: 'C5', duration: 0.4 },
      { note: 'E5', duration: 0.3 },
      { note: 'G5', duration: 0.5 },
      { note: 'F5', duration: 0.2 },
      { note: 'E5', duration: 0.2 },
      { note: 'D5', duration: 0.5 }
    ]
  },
  {
    id: 'tsunderella_honeymoon',
    title: 'Tsunderella Honeymoon (Lily\'s Theme)',
    japaneseName: 'ツンデレラ・ハネムーン',
    disc: 1,
    trackNumber: 7,
    composer: 'Ken Nakagawa',
    category: 'Campus & Workshop',
    bpm: 128,
    description: 'Aristocratic, haughty harpsichord and violin melody perfectly symbolizing Lily Valendorf’s noble pride and hidden soft heart.',
    musicalStyle: 'Playful Baroque Harpsichord & Classical Strings.',
    notesSequence: [
      { note: 'E5', duration: 0.3 },
      { note: 'B4', duration: 0.3 },
      { note: 'C5', duration: 0.3 },
      { note: 'A4', duration: 0.5 },
      { note: 'G#4', duration: 0.4 },
      { note: 'A4', duration: 0.6 }
    ]
  },
  {
    id: 'wind_through_valley',
    title: 'Wind Through the Valley',
    japaneseName: '谷を渡る風',
    disc: 2,
    trackNumber: 6,
    composer: 'Daisuke Achiwa',
    category: 'Exploration',
    bpm: 112,
    description: 'Soothing, evocative acoustic melody played during open field excursions across Al-Revis island plateaus.',
    musicalStyle: 'Acoustic Guitar, Irish Tin Whistle, and ambient nature chimes.',
    notesSequence: [
      { note: 'D5', duration: 0.4 },
      { note: 'F#5', duration: 0.4 },
      { note: 'A5', duration: 0.5 },
      { note: 'B5', duration: 0.5 },
      { note: 'A5', duration: 0.3 },
      { note: 'F#5', duration: 0.4 },
      { note: 'E5', duration: 0.8 }
    ]
  },
  {
    id: 'sailin_theme',
    title: 'Sailin\' (Ulrika\'s Atelier Workshop Theme)',
    japaneseName: 'Sailin\'',
    disc: 1,
    trackNumber: 2,
    composer: 'Ken Nakagawa',
    category: 'Campus & Workshop',
    bpm: 124,
    description: 'Charming, sunny, acoustic-driven workshop theme filled with tambourines, lively accordion melodies, and cheerful whistling for Ulrika’s atelier.',
    musicalStyle: 'Country-Folk Acoustic with cheerful accordion and wooden percussion.',
    notesSequence: [
      { note: 'G4', duration: 0.3 },
      { note: 'B4', duration: 0.3 },
      { note: 'D5', duration: 0.4 },
      { note: 'E5', duration: 0.4 },
      { note: 'D5', duration: 0.3 },
      { note: 'B4', duration: 0.3 },
      { note: 'A4', duration: 0.6 }
    ]
  },
  {
    id: 'student_council_dignity',
    title: 'The Student Council\'s Dignity (Raze\'s Atelier Theme)',
    japaneseName: '生徒会の威厳',
    disc: 1,
    trackNumber: 8,
    composer: 'Daisuke Achiwa',
    category: 'Campus & Workshop',
    bpm: 130,
    description: 'Crisp, structured academic tempo with baroque cello, harpsichord, and dignified brass representing the disciplined Student Council Workshop under Flay and Raze.',
    musicalStyle: 'Academic Neoclassical Chamber Music with modern percussion.',
    notesSequence: [
      { note: 'D4', duration: 0.3 },
      { note: 'F4', duration: 0.3 },
      { note: 'A4', duration: 0.4 },
      { note: 'D5', duration: 0.5 },
      { note: 'C#5', duration: 0.3 },
      { note: 'D5', duration: 0.6 }
    ]
  },
  {
    id: 'rocking_alchemist',
    title: 'Rocking Alchemist (Rival Duel & Mid-Boss Theme)',
    japaneseName: 'ロッキング・アルケミスト',
    disc: 1,
    trackNumber: 18,
    composer: 'Daisuke Achiwa',
    category: 'Battle',
    bpm: 160,
    description: 'Hard-hitting arena rock battle track with overdriven electric guitar riffs, slap bass solos, and energetic drum fills for intense classroom rivalries.',
    musicalStyle: 'High-Octane Hard Rock with shredding guitar solos.',
    notesSequence: [
      { note: 'E4', duration: 0.2 },
      { note: 'E4', duration: 0.2 },
      { note: 'G4', duration: 0.3 },
      { note: 'A4', duration: 0.3 },
      { note: 'B4', duration: 0.4 },
      { note: 'D5', duration: 0.3 },
      { note: 'E5', duration: 0.5 }
    ]
  },
  {
    id: 'nostalgic_schoolyard',
    title: 'Nostalgic Schoolyard (Campus Courtyard & Clock Tower)',
    japaneseName: '懐かしの学園',
    disc: 1,
    trackNumber: 11,
    composer: 'Ken Nakagawa',
    category: 'Exploration',
    bpm: 108,
    description: 'Gentle, comforting acoustic piano and acoustic guitar waltz echoing across the Al-Revis campus grounds between class terms.',
    musicalStyle: 'Acoustic Piano Waltz with warm clarinet and chimes.',
    notesSequence: [
      { note: 'C5', duration: 0.4 },
      { note: 'E5', duration: 0.4 },
      { note: 'G5', duration: 0.5 },
      { note: 'A5', duration: 0.4 },
      { note: 'G5', duration: 0.8 }
    ]
  },
  {
    id: 'scholars_blue_sky',
    title: 'Scholars of the Blue Sky (Wind\'s Corridor Theme)',
    japaneseName: '蒼穹の学徒たち',
    disc: 2,
    trackNumber: 8,
    composer: 'Daisuke Achiwa',
    category: 'Exploration',
    bpm: 132,
    description: 'Soaring, breezy orchestral adventure piece featuring dynamic string sweeps, woodwind runs, and open-sky horn melodies in the floating Wind\'s Corridor.',
    musicalStyle: 'Symphonic Fantasy Exploration with soaring flute and strings.',
    notesSequence: [
      { note: 'F4', duration: 0.3 },
      { note: 'A4', duration: 0.3 },
      { note: 'C5', duration: 0.4 },
      { note: 'F5', duration: 0.6 },
      { note: 'E5', duration: 0.3 },
      { note: 'D5', duration: 0.5 }
    ]
  },
  {
    id: 'battle_of_alchemists',
    title: 'Battle of the Alchemists (Workshop Tournament Final)',
    japaneseName: '錬金術士たちの闘い',
    disc: 2,
    trackNumber: 17,
    composer: 'Daisuke Achiwa',
    category: 'Battle',
    bpm: 168,
    description: 'Epic climactic battle music played during the fateful tournament clash between Raze’s vanguard squad and Ulrika’s alchemical team.',
    musicalStyle: 'Epic Symphonic Rock with choir and double-bass drums.',
    notesSequence: [
      { note: 'A4', duration: 0.2 },
      { note: 'E5', duration: 0.3 },
      { note: 'D5', duration: 0.2 },
      { note: 'C5', duration: 0.3 },
      { note: 'B4', duration: 0.4 },
      { note: 'A4', duration: 0.6 }
    ]
  },
  {
    id: 'water_drop_memory',
    title: 'Water Drop\'s Memory (Pact of the Mana)',
    japaneseName: '水滴の記憶',
    disc: 2,
    trackNumber: 21,
    composer: 'Ken Nakagawa',
    category: 'Story & Climax',
    bpm: 96,
    description: 'Melancholic, deeply moving music box and harp piece echoing the fading connection between humanity and the primal Mana spirits.',
    musicalStyle: 'Intimate Music Box & Concert Harp with ambient cellos.',
    notesSequence: [
      { note: 'E5', duration: 0.5 },
      { note: 'G5', duration: 0.5 },
      { note: 'B5', duration: 0.6 },
      { note: 'A5', duration: 0.4 },
      { note: 'G5', duration: 0.8 }
    ]
  },
  {
    id: 'sacred_saber',
    title: 'Sacred Saber (Climax Battle Theme)',
    japaneseName: '聖なる剣撃',
    disc: 2,
    trackNumber: 12,
    composer: 'Daisuke Achiwa',
    category: 'Battle',
    bpm: 165,
    description: 'Intense, dramatic boss theme with driving double-bass drums, soaring choir, and lightning-fast guitar arpeggios.',
    musicalStyle: 'Symphonic Power Metal with Gothic Choir.',
    notesSequence: [
      { note: 'E4', duration: 0.2 },
      { note: 'G4', duration: 0.2 },
      { note: 'B4', duration: 0.3 },
      { note: 'E5', duration: 0.5 },
      { note: 'D#5', duration: 0.3 },
      { note: 'E5', duration: 0.6 }
    ]
  },
  {
    id: 'namenloses_licht',
    title: 'Namenloses Licht (Vocal Climax Theme)',
    japaneseName: '名も無き光',
    disc: 2,
    trackNumber: 24,
    composer: 'Ken Nakagawa',
    vocalist: 'Mami Yanagi',
    category: 'Story & Climax',
    bpm: 120,
    description: 'The breathtaking vocal hymn that plays during the climactic restoration of the Mana Tree at the finale of the Extra Scenario.',
    musicalStyle: 'Ethereal Hymnal Celtic Ballad with full orchestra.',
    notesSequence: [
      { note: 'G4', duration: 0.4 },
      { note: 'C5', duration: 0.5 },
      { note: 'D5', duration: 0.3 },
      { note: 'E5', duration: 0.6 },
      { note: 'D5', duration: 0.4 },
      { note: 'C5', duration: 0.8 }
    ]
  }
];

export const VIDEO_CINEMATICS: VideoCinematic[] = [
  {
    id: 'mk2_op_cinematic',
    title: 'Mana Khemia 2: Fall of Alchemy - Animated Opening',
    category: 'Opening & PV',
    characterOrTopic: 'Full Cast / Raze & Ulrika',
    youtubeId: 'W1YF2zS9qP8',
    duration: '2:15',
    description: 'The iconic high-energy anime opening sequence animated by Studio Point with theme song "My Silly Days" by Chata.',
    highlights: ['Dual route introduction', 'Alchemical cauldron explosions', 'Mana Spirit contract summons']
  },
  {
    id: 'mk2_psp_portable_plus_pv',
    title: 'Mana Khemia 2: Portable Plus (PSP) - Official Trailer',
    category: 'Opening & PV',
    characterOrTopic: 'PSP Portable Plus Features & Arena',
    youtubeId: 'xO5W7gW2-qM',
    duration: '3:45',
    description: 'Official promotional trailer highlighting the PlayStation Portable release featuring co-op multiplayer battles, jump-in party members, and new character scenario routes.',
    highlights: ['Multiplayer battle arena', 'New character battle uniforms', 'Dual-language audio track options']
  },
  {
    id: 'intimate_strikes_showcase',
    title: 'All Intimate Strikes & Support Co-op Attacks',
    category: 'Intimate Strikes & Bursts',
    characterOrTopic: 'Raze, Lily, Etward, Yun, Ulrika, Chloe, Pepperoni, Enna',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '6:42',
    description: 'Comprehensive showcase of the Intimate Attack and Intimate Guard system where front and back rows tag in seamlessly during combat.',
    highlights: ['Raze & Lily Photon Dual Dance', 'Ulrika & Pepperoni Fairy Pancake Smashing', 'Chloe & Enna Hex Artillery Barrage']
  },
  {
    id: 'finishing_bursts_compilation',
    title: 'All Ultimate Finishing Bursts & Secret Arts',
    category: 'Intimate Strikes & Bursts',
    characterOrTopic: 'Ultimate Skills Compilation',
    youtubeId: 'e-ORhEE9VVg',
    duration: '8:30',
    description: 'High-damage level-3 Finishing Bursts executed during 100%+ Burst Mode that trigger dynamic anime portrait cut-ins.',
    highlights: ['Raze: Light Slasher Zero', 'Ulrika: Great Mana Egg Genesis', 'Flay: Star of Justice Meteor']
  },
  {
    id: 'extra_scenario_boss',
    title: 'Secret Dungeon: Mana\'s Sanctuary & True Boss',
    category: 'Boss Showcases',
    characterOrTopic: 'Chapter 9 / Extra Scenario Climax',
    youtubeId: 'L_LUpnjgPso',
    duration: '14:20',
    description: 'The united front battle where Raze and Ulrika’s workshops join forces in the depths of the sanctuary to halt the Fall of Alchemy.',
    highlights: ['Unite Mode Party Switching', 'True Alchemic Origin Lore', 'Max E-Level Godly Gear Demonstration']
  },
  {
    id: 'psp_guest_bosses_showcase',
    title: 'PSP Portable Plus: Secret Guest Bosses (Marie, Elie & Vayne)',
    category: 'Boss Showcases',
    characterOrTopic: 'Atelier Legend Boss Encounters',
    youtubeId: 'rEQG_kM_D_8',
    duration: '11:15',
    description: 'High-difficulty challenge battles exclusive to Portable Plus featuring classic Atelier protagonists Marie, Elie, and Mana Khemia 1’s Vayne Aurelius & Muppy.',
    highlights: ['Vayne\'s Variable Strike: Chaos Slash', 'Muppy\'s Flying Saucer Bombardment', 'Marie & Elie Dual Tera Flame']
  },
  {
    id: 'growbook_max_synthesis_guide',
    title: '100% Grow Book & E-Level 100 Synthesis Breakdown',
    category: 'Guides & Analysis',
    characterOrTopic: 'Alchemy System & Growth Matrix',
    youtubeId: 'Y9jG6_K1R20',
    duration: '9:50',
    description: 'Step-by-step masterclass analyzing the Ether Wheel, element synchronization, and node-linking techniques to achieve maximum 999 stats across all party members.',
    highlights: ['Ether Wheel speed control', 'Recipe morphing sequences', 'Ultimate Armor & Weapon synthesis']
  }
];

