import { FanFictionStory } from '../types';

export const FAN_FICTION_STORIES: FanFictionStory[] = [
  {
    id: 'ff-raze-ulrika-cauldron',
    title: 'The Two-Handed Cauldron',
    japaneseTitle: '二人の大鍋と重なる熱',
    authorNote: 'Inspired by the beloved "RZXUL" community fanfiction archives & after-school atelier rivalry threads on GameFAQs & FanFiction.net.',
    category: 'Romance & Rivalry',
    pairingOrCast: ['Razeluxe Meitzen', 'Ulrika Mulberry', 'Dion', 'Uryu'],
    readTime: '6 min read',
    tags: ['Romance', 'Rivalry to Love', 'Late Night Synthesis', 'Fluff', 'Dual Mana'],
    summary: 'After losing a bet over a campus assignment, Raze is dragged into Ulrika\'s workshop past midnight to rescue a runaway berry soufflé potion that threatens to drown the campus cellar in glowing foam.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: The Midnight Atelier',
        location: 'Ulrika\'s Workshop (Campus West Wing)',
        bgAtmosphere: 'from-[#1c1427] via-[#2a1738] to-[#12121a]',
        narration: 'The clock in the Al-Revis central courtyard had struck midnight nearly an hour ago. While most students were fast asleep in the dormitories, a vibrant magenta glow pulsed frantically beneath the door of Workshop #7.',
        dialogue: [
          {
            speaker: 'Ulrika',
            emotion: 'flustered',
            text: 'Stir, stir, STIR! Uryu, hold the ladle! No, wait, don\'t eat the cinnamon bark, that\'s a catalyst!!',
            soundCue: 'wheel'
          },
          {
            speaker: 'Uryu',
            emotion: 'happy',
            text: '*Kyuu-kyuu!* (Happily nibbling on a sparkling sugar crystal while bouncing on a flour sack)'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'I told you three hours ago. If you overload a Fire-element base with Radish Uni and sparkling yeast, the ether expansion coefficient triples.',
            soundCue: 'click'
          },
          {
            speaker: 'Ulrika',
            emotion: 'angry',
            text: 'You don\'t understand culinary alchemy, Mr. Serious Student Council! A true master doesn\'t measure with boring scales, they measure with passion and gut instinct!'
          },
          {
            speaker: 'Raze',
            emotion: 'smug',
            text: 'Your "gut instinct" is currently five centimeters away from boiling over and turning the entire hallway into strawberry marshmallow sludge.'
          },
          {
            speaker: 'Dion',
            emotion: 'mysterious',
            text: 'Raze. The thermal output of the cauldron is reaching critical saturation. If containment fails, our uniforms will smell like caramelized sugar for weeks.'
          }
        ],
        choice: {
          prompt: 'How does Raze intervene in Ulrika\'s chaotic cauldron emergency?',
          options: [
            {
              text: 'Step forward, grip the ladle handle over Ulrika\'s hands, and synchronize the stirring rhythm.',
              outcomeSummary: 'Raze steps in close, causing Ulrika to blush violently as their hands touch over the glowing ladle.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'determined',
                  text: 'Move over. Like this—counter-clockwise to bleed off the excess ether pressure, then clockwise three turns.',
                  soundCue: 'wheel'
                },
                {
                  speaker: 'Ulrika',
                  emotion: 'flustered',
                  text: 'R-Raze?! Your hands are... hey, don\'t suddenly grab the handle while I\'m holding it! You\'re way too close!'
                },
                {
                  speaker: 'Uryu',
                  emotion: 'happy',
                  text: '*Kyuu-kyuu~!* (Hops onto Raze\'s shoulder, rubbing against his cheek playfully)'
                },
                {
                  speaker: 'Raze',
                  emotion: 'flustered',
                  text: 'Quiet down and breathe. Look at the cauldron surface—the foam is subsiding.'
                }
              ]
            },
            {
              text: 'Call upon Dion\'s light lasers to flash-crystallize the escaping steam into candy glass.',
              outcomeSummary: 'Dion unleashes a precision photon burst that turns the expanding foam into sparkling edible crystals.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'determined',
                  text: 'Dion, prism focus! Low intensity flash-cool across the lip of the cauldron!',
                  soundCue: 'success'
                },
                {
                  speaker: 'Dion',
                  emotion: 'mysterious',
                  text: 'Understood. Purifying refraction activated.'
                },
                {
                  speaker: 'Ulrika',
                  emotion: 'happy',
                  text: 'Woah!! Look at that! The froth turned into crunchy sugar crystals! It looks like a starry night sky inside the pot!'
                },
                {
                  speaker: 'Raze',
                  emotion: 'neutral',
                  text: '...Don\'t eat it off the floor, Mulberry.'
                }
              ]
            }
          ]
        }
      },
      {
        id: 'scene-2',
        title: 'Act II: The Resonance of Two Hearts',
        location: 'Workshop Balcony under the Starry Al-Revis Sky',
        bgAtmosphere: 'from-[#0d1b2a] via-[#1b263b] to-[#12121a]',
        narration: 'With the disaster averted and the cauldron cooling to a gentle, luminescent amber simmer, the pair sat on the stone balcony overlooking the floating campus grounds. The warm night breeze carried the scent of sweet vanilla and fresh chamomile.',
        dialogue: [
          {
            speaker: 'Ulrika',
            emotion: 'neutral',
            text: '...Hey, Raze?'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'What is it? Did another ingredient sprout legs and run away?'
          },
          {
            speaker: 'Ulrika',
            emotion: 'flustered',
            text: 'No, silly! I just... I wanted to say thanks. Everyone on the student council always thinks you\'re scary and unapproachable, but whenever things get really tough... you always show up.'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'Someone has to keep you from blowing up the academy before graduation. Who else would make sure the dining hall has fresh peach pies?'
          },
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'Hmph! You actually admit my pies are the best! You always eat two slices when you think no one is looking!'
          },
          {
            speaker: 'Raze',
            emotion: 'flustered',
            text: 'I... that was strictly for quality assurance purposes.'
          },
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'Hehehe. Promise me that after graduation, we\'ll keep having synthesis matches, okay? Even if you go off on serious knightly missions, you can\'t forget our atelier!'
          },
          {
            speaker: 'Raze',
            emotion: 'happy',
            text: '...I promise. I couldn\'t forget you even if I tried, Ulrika.',
            soundCue: 'success'
          }
        ]
      }
    ]
  },
  {
    id: 'ff-lily-raze-vow',
    title: 'A Fencer\'s Pride & A Retainer\'s Vow',
    japaneseTitle: '銀のレイピアと従者の誓い',
    authorNote: 'Focuses on the poignant aristocratic tension between Lily Levin and Raze, exploring their childhood bond at the Levin estate and Lily\'s hidden feelings.',
    category: 'Romance & Rivalry',
    pairingOrCast: ['Lily Levin', 'Razeluxe Meitzen'],
    readTime: '5 min read',
    tags: ['Lily x Raze', 'Childhood Friends', 'Aristocratic Duty', 'Moonlight Duel', 'Tsundere'],
    summary: 'High above the academy atop the Clock Tower Terrace, Lily challenges Raze to a sparring match under the silver moon to confront the unsaid feelings between master and retainer.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: Sparks in the Moonlight',
        location: 'Al-Revis Clock Tower Terrace',
        bgAtmosphere: 'from-[#0f172a] via-[#1e293b] to-[#12121a]',
        narration: 'The silver moon cast long, sharp shadows across the ancient cobblestones of the terrace. The ringing clash of steel echoed through the midnight air as lightning sparked between rapier and twin daggers.',
        dialogue: [
          {
            speaker: 'Lily',
            emotion: 'determined',
            text: 'En garde, Raze! Your footing was half an inch too wide on that transition! Have you grown sluggish since joining the Student Council?',
            soundCue: 'click'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'My guard was intentional, Milady. I was leaving an opening to gauge whether your lightning arc could penetrate a parry.'
          },
          {
            speaker: 'Lily',
            emotion: 'angry',
            text: 'Hmph! "Milady", is it? How infuriatingly formal! When we were children at the Levin estate, you used to call me just "Lily" without all these stiff titles!'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'We were children then. Here at Al-Revis, people watch our every step. The Levin house has a reputation to uphold.'
          }
        ],
        choice: {
          prompt: 'How does Raze respond as Lily lowers her rapier, her eyes glimmering with unshed frustration?',
          options: [
            {
              text: 'Sheathe your blades, step forward, and gently adjust her fencer\'s glove.',
              outcomeSummary: 'Raze closes the distance and speaks with quiet, unyielding sincerity.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'happy',
                  text: 'Reputation doesn\'t change what\'s in my heart, Lily. I took up these swords to protect you, not a family crest.',
                  soundCue: 'success'
                },
                {
                  speaker: 'Lily',
                  emotion: 'flustered',
                  text: 'R-Raze... you fool! Saying something so brazen with that calm look on your face...'
                },
                {
                  speaker: 'Lily',
                  emotion: 'happy',
                  text: '...Then promise me you won\'t walk ahead where I can\'t reach you. We fight side by side.'
                }
              ]
            },
            {
              text: 'Execute a flawless finishing parry to remind her of the martial discipline they built together.',
              outcomeSummary: 'A respectful, crisp martial display that earns Lily\'s proud, aristocratic smile.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'determined',
                  text: 'Then test my resolve with your blade, Lily! Show me the full brilliance of the Levin fencing style!',
                  soundCue: 'wheel'
                },
                {
                  speaker: 'Lily',
                  emotion: 'smug',
                  text: 'Very well! Do not dare blink, Raze—Lightning Thrust: Noble Crescendo!!'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  {
    id: 'ff-chloe-love-hex',
    title: 'The Witching Hour & The Heartstring Truffle',
    japaneseTitle: '呪い少女と爆裂トリュフ騒動',
    authorNote: 'A fan-favorite comedic scenario centering on Chloe\'s bizarre dark hexes, Pepperoni\'s over-the-top chivalry, and Ulrika\'s frantic alchemical counter-measures.',
    category: 'Gothic & Mystery',
    pairingOrCast: ['Chloe Hartogh', 'Pepperoni', 'Ulrika Mulberry', 'Razeluxe Meitzen'],
    readTime: '7 min read',
    tags: ['Comedy', 'Gothic Hexes', 'Culinary Chaos', 'Wholesome', 'Fairy Mischief'],
    summary: 'Chloe brews a legendary "Heartstring Truffle" meant to reveal hidden affection, but Pepperoni mistakenly eats the entire test batch and starts declaring undying love to campus furniture.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: The Dark Grimoire Discovery',
        location: 'Atelier Workshop #3 (Gothic Wing)',
        bgAtmosphere: 'from-[#1e102a] via-[#2d123b] to-[#12121a]',
        narration: 'Eerie purple candles flickered in skull-shaped holders. Chloe gently stitched a tiny black ribbon onto a plush voodoo bear while muttering incantations in ancient Old-Alchemical.',
        dialogue: [
          {
            speaker: 'Chloe',
            emotion: 'mysterious',
            text: 'Hehehe... according to page 666 of the Shadow Grimoire, this truffle requires three drops of Dark Dew and a strand of fairy silk. Whoever consumes it must confess their most embarrassing secret...'
          },
          {
            speaker: 'Pepperoni',
            emotion: 'happy',
            text: 'Ohoho! Is that chocolate I smell?! A true knight of the culinary realm never ignores the call of fresh confectionery!',
            soundCue: 'click'
          },
          {
            speaker: 'Chloe',
            emotion: 'flustered',
            text: 'Wait, Pep, do NOT swallow that in one—'
          },
          {
            speaker: 'Pepperoni',
            emotion: 'happy',
            text: '*GULP!* Ahh! The texture is exquisitely fluffy, like a swan drifting on a lake of bittersweet cocoa!'
          },
          {
            speaker: 'Pepperoni',
            emotion: 'determined',
            text: '...OH HEAVENS! THE FIRE IN MY SOUL HAS AWOKEN! OH NOBLE BROOMSTICK OF THE NORTHERN CORRIDOR, THOU HAST SWEPT AWAY MY HEART!',
            soundCue: 'wheel'
          },
          {
            speaker: 'Ulrika',
            emotion: 'flustered',
            text: 'PEPPERONI IS PROPOSING MARRIAGE TO OUR SWEEPING BROOM AGAIN!! CHLOE, WHAT DID YOU DO?!'
          }
        ],
        choice: {
          prompt: 'How do Ulrika and Chloe synthesize an immediate antidote?',
          options: [
            {
              text: 'Synthesize the "Super-Sour Lemon Thunder Tonic" to shock Pepperoni back to his senses.',
              outcomeSummary: 'The ultra-tart potion snaps Pepperoni out of his trance in a hilarious burst of lemon sparks.',
              reactionDialogue: [
                {
                  speaker: 'Ulrika',
                  emotion: 'determined',
                  text: 'Grab the Radish Uni and five Sour Lemons! Stir on maximum heat!!',
                  soundCue: 'success'
                },
                {
                  speaker: 'Pepperoni',
                  emotion: 'flustered',
                  text: '*Drinks tonic* ...GAAAAAH!! MY TONGUE FEELS LIKE A LIGHTNING ROD! ...Wait, why am I wearing a wedding veil and holding a broom?'
                },
                {
                  speaker: 'Chloe',
                  emotion: 'smug',
                  text: 'Hehehe... fascinating. The hex had an unexpected side effect on fairy biology. I must document this in my diary.'
                }
              ]
            },
            {
              text: 'Let Raze and Dion use a calming light aura to pacify the fairy knight.',
              outcomeSummary: 'Raze arrives just in time to pacify the chaos with pure discipline.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'neutral',
                  text: 'I could hear shouting from across the courtyard. What on earth is happening here?'
                },
                {
                  speaker: 'Pepperoni',
                  emotion: 'happy',
                  text: 'RAZE! MY NOBLE BROTHER IN ARMS! BEHOLD MY WOODEN BRIDE!'
                },
                {
                  speaker: 'Raze',
                  emotion: 'flustered',
                  text: '...Dion. High-intensity tranquilizing light, immediately.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  {
    id: 'ff-etward-yun-heist',
    title: 'The Clandestine Campus Bazaar',
    japaneseTitle: '怪盗エトと裏商人の夜間作戦',
    authorNote: 'An adrenaline-filled comedic fanfiction highlighting the hilarious antics between Etward\'s hyperactive beastgirl energy and Yun\'s underground merchant empire.',
    category: 'Comedy & Campus Life',
    pairingOrCast: ['Etward', 'Yun', 'Tony (Vice Principal)', 'Razeluxe Meitzen'],
    readTime: '6 min read',
    tags: ['Comedy', 'Heist', 'Black Market', 'Rooftop Chase', 'Beastgirl Action'],
    summary: 'Yun sets up a clandestine pop-up shop in the Old Schoolhouse attic to sell contraband alchemy catalysts. When Vice Principal Tony launches a midnight raid, Et and Yun execute a frantic rooftop escape.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: Midnight Black Market',
        location: 'Old Schoolhouse Attic',
        bgAtmosphere: 'from-[#141e30] via-[#243b55] to-[#12121a]',
        narration: 'Under the dim light of floating mana lanterns, students from both pathways gathered around a velvet-draped crate filled with glowing dragon scales, forbidden cookbooks, and ultra-rare synthesis catalysts.',
        dialogue: [
          {
            speaker: 'Yun',
            emotion: 'smug',
            text: 'Step right up, ladies and scholars! Genuine Phoenix Down, directly imported past customs! Only 500 Cole a feather!',
            soundCue: 'click'
          },
          {
            speaker: 'Etward',
            emotion: 'happy',
            text: 'Yahoo! Security guard Etward is on duty! Anyone who tries to haggle gets a playful scratch on the nose!'
          },
          {
            speaker: 'Tony',
            emotion: 'angry',
            text: 'HALT RIGHT THERE, UNLICENSED VENDORS! By the authority of the Student Disciplinary Board, this contraband flea market is TERMINATED!'
          },
          {
            speaker: 'Etward',
            emotion: 'determined',
            text: 'Gwah! It\'s Teach Tony with his giant disciplinary ruler! Yun, grab the cashbox and JUMP!'
          }
        ],
        choice: {
          prompt: 'How do Etward and Yun evade Vice Principal Tony\'s rooftop pursuit?',
          options: [
            {
              text: 'Etward unleashes "Cyclone Kick" to create a whirlwind gust and glide across to the Clock Tower.',
              outcomeSummary: 'Etward whips up a wind funnel, carrying Yun and the merchandise across the academy roofs.',
              reactionDialogue: [
                {
                  speaker: 'Etward',
                  emotion: 'happy',
                  text: 'Hold on tight to my tail, Yun! Wind Mana, lend us your wings!!',
                  soundCue: 'wheel'
                },
                {
                  speaker: 'Yun',
                  emotion: 'flustered',
                  text: 'WAHHH! MY MERCHANDISE! MY LEDGERS! ETWARD, DON\'T SPIN SO FAST!!'
                },
                {
                  speaker: 'Tony',
                  emotion: 'angry',
                  text: 'CURSE YOU, TROUBLEMAKERS! I AM DEDUCTING TWENTY CREDITS FROM YOUR HOMEWORK!!'
                }
              ]
            },
            {
              text: 'Yun drops a pouch of sparkling flash pellets and distributes "50% Discount Coupons" to Tony.',
              outcomeSummary: 'Yun bewilders Tony with merchant eloquence and smoke distractions.',
              reactionDialogue: [
                {
                  speaker: 'Yun',
                  emotion: 'smug',
                  text: 'Vice Principal Tony! Before you detain us, consider this exclusive VIP voucher for free premium herbal tea at the campus cafe!',
                  soundCue: 'success'
                },
                {
                  speaker: 'Tony',
                  emotion: 'flustered',
                  text: 'Free herbal tea...? Wait, with genuine chamomile?! ...NO! Do not attempt to bribe a faculty member!!'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  {
    id: 'ff-puniyo-whim-prophecy',
    title: 'The Puni King & The Fading Mana Spring',
    japaneseTitle: 'ぷに王の預言と水精霊の戯れ',
    authorNote: 'A deep lore fanfiction celebrating Puniyo\'s unique bond with slimes and Whim\'s sharp-tongued water spirit wisdom.',
    category: 'Gothic & Mystery',
    pairingOrCast: ['Puniyo', 'Whim', 'Razeluxe Meitzen', 'Ulrika Mulberry'],
    readTime: '5 min read',
    tags: ['Puni Lore', 'Spirits', 'Fading Mana', 'Wholesome', 'Exploration'],
    summary: 'Puniyo uncovers an ancient Golden King Puni deep in the Living Forest that possesses memories from before the Fall of Alchemy. Whim translates the creature\'s cryptic song.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: The Chorus of Slimes',
        location: 'Living Forest - Sacred Puni Sanctuary',
        bgAtmosphere: 'from-[#0b3c2e] via-[#114b3a] to-[#12121a]',
        narration: 'Deep within the emerald glade where sunlight filtered through giant lotus leaves, thousands of Punis gathered in concentric rings, vibrating in harmonious musical hums.',
        dialogue: [
          {
            speaker: 'Puniyo',
            emotion: 'happy',
            text: 'Puni-puni~! The King Puni says his crown is tingling! The ancient springs beneath Al-Revis are singing a forgotten song!'
          },
          {
            speaker: 'Whim',
            emotion: 'smug',
            text: 'Translation for mortals with normal ears: the water table below the academy contains residual mana from the Age of Origin. These squishy blobs can feel the pulse before any human alchemist.'
          },
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'Uryu is bouncing in tune with them! Look, they\'re forming a heart shape around Puniyo!'
          },
          {
            speaker: 'Raze',
            emotion: 'neutral',
            text: 'If the underground springs are stirring, that means the Mana depletion cycle can be halted if we synthesize the right catalyst.'
          }
        ],
        choice: {
          prompt: 'What alchemical tribute do Raze and Ulrika offer to the Golden King Puni?',
          options: [
            {
              text: 'Synthesize the "Prismatic Rainbow Puni Jelly" with purified clear water.',
              outcomeSummary: 'The King Puni bestows an ancient Golden Crown core recipe upon the party.',
              reactionDialogue: [
                {
                  speaker: 'Puniyo',
                  emotion: 'happy',
                  text: 'Puni-puni!! The King Puni is so happy he sprouted sparkling angel wings!',
                  soundCue: 'success'
                },
                {
                  speaker: 'Whim',
                  emotion: 'happy',
                  text: 'Not bad, kid alchemists. That brew satisfied even a spirit\'s taste.'
                }
              ]
            }
          ]
        }
      }
    ]
  },
  {
    id: 'ff-rebirth-al-revis',
    title: 'The Rebirth of Al-Revis: Beyond the Fall',
    japaneseTitle: '錬金術の黄昏を越えて ~ 創世のアル・レビス',
    authorNote: 'The ultimate True Route Post-Graduation Fanfiction Epic. Unites Raze\'s and Ulrika\'s parties in an emotional climax to reverse the Fall of Alchemy forever.',
    category: 'Post-Graduation & Rebirth',
    pairingOrCast: ['Razeluxe Meitzen', 'Ulrika Mulberry', 'Lily Levin', 'Chloe Hartogh', 'Pepperoni', 'Etward', 'Yun', 'Puniyo', 'Dion', 'Uryu'],
    readTime: '8 min read',
    tags: ['True Ending', 'After-Story', 'Grand Synthesis', 'Epic Climax', 'All Cast'],
    summary: 'Two years after graduation, the ancient core of the floating island begins to collapse. Raze, now a master fencer-alchemist, and Ulrika, wandering the world as a miracle healer, reunite to execute the ultimate dual-cauldron synthesis.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: The Reunion at the Floating Core',
        location: 'Mana Sanctuary - Heart of Al-Revis',
        bgAtmosphere: 'from-[#2b0938] via-[#4a154b] to-[#12121a]',
        narration: 'The colossal stone gears of Al-Revis groaned as fractures of iridescent light split the crystal floor. Standing at the center of the ancient sanctuary were two figures whose paths had diverged after graduation, now standing side by side once more.',
        dialogue: [
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'You\'re late, Raze! Did you stop to polish your twin blades on the way up?',
            soundCue: 'click'
          },
          {
            speaker: 'Raze',
            emotion: 'happy',
            text: 'I was busy clearing a path through the monster horde so your wagon wouldn\'t get scratched, Mulberry.'
          },
          {
            speaker: 'Lily',
            emotion: 'smug',
            text: 'The Levin knights have secured the perimeter! None of those shadow beasts shall disturb this ritual!'
          },
          {
            speaker: 'Chloe',
            emotion: 'mysterious',
            text: 'The dark leylines are anchored... no curses will interfere with the light...'
          },
          {
            speaker: 'Pepperoni',
            emotion: 'determined',
            text: 'Pepperoni has prepared the sacred alchemical firewood! The cauldron will burn with the passion of a thousand stars!'
          },
          {
            speaker: 'Etward',
            emotion: 'happy',
            text: 'Let\'s go, everyone! Show this ancient island what the graduates of Al-Revis can do!!'
          }
        ],
        choice: {
          prompt: 'How do Raze and Ulrika initiate the Primal Genesis Synthesis?',
          options: [
            {
              text: 'Combine Dion\'s Blade of Light and Uryu\'s Life Spark directly into the center of the giant cauldron.',
              outcomeSummary: 'A pillar of radiant rainbow ether erupts into the heavens, rejuvenating all Mana across the world.',
              reactionDialogue: [
                {
                  speaker: 'Raze',
                  emotion: 'determined',
                  text: 'Dion! Channel the purity of dawn into the matrix!',
                  soundCue: 'wheel'
                },
                {
                  speaker: 'Ulrika',
                  emotion: 'determined',
                  text: 'Uryu! Give everything you\'ve got! Let\'s breathe life back into the world!!'
                },
                {
                  speaker: 'Uryu & Dion',
                  emotion: 'happy',
                  text: '★ LIGHT & LIFE MANA SYNERGY RESONANCE: 100% ★',
                  soundCue: 'success'
                },
                {
                  speaker: 'Raze & Ulrika',
                  emotion: 'happy',
                  text: 'THIS IS OUR ALCHEMY: GENESIS AL-REVIS!!'
                }
              ]
            }
          ]
        }
      },
      {
        id: 'scene-2',
        title: 'Epilogue: Under the Eternal Cherry Blossoms',
        location: 'Al-Revis Central Plaza (Rebuilt)',
        bgAtmosphere: 'from-[#1a1c2e] via-[#283044] to-[#12121a]',
        narration: 'The sky above Al-Revis was clear and cerulean. New Mana spirits, glowing like fireflies, danced among the pink petals of the campus cherry blossoms. The Fall of Alchemy had ended; a new dawn of harmony had begun.',
        dialogue: [
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'We really did it, Raze. Look at the sky... the spirits are back.'
          },
          {
            speaker: 'Raze',
            emotion: 'happy',
            text: 'Yeah. And our story is just getting started.'
          },
          {
            speaker: 'Ulrika',
            emotion: 'flustered',
            text: '...Hey, does that mean you\'ll finally agree to move your workshop into my town?'
          },
          {
            speaker: 'Raze',
            emotion: 'happy',
            text: 'Only if you promise not to burn the apple pies, Ulrika.'
          }
        ]
      }
    ]
  },
  {
    id: 'ff-nelke-gathering',
    title: 'The Legendary Alchemists\' Moonlit Banquet',
    japaneseTitle: '伝説の錬金術士たちの月夜の晩餐',
    authorNote: 'An Atelier 20th Anniversary crossover fanfiction featuring Raze and Ulrika interacting with Vayne Aurelius, Marie, Sophie, and Nelke in Westwald.',
    category: 'Crossover Legends',
    pairingOrCast: ['Razeluxe Meitzen', 'Ulrika Mulberry', 'Vayne Aurelius', 'Marie (Marlone)', 'Sophie Neuenmuller', 'Nelke von Lestamm'],
    readTime: '7 min read',
    tags: ['Nelke Crossover', 'Vayne Cameo', 'Atelier All-Stars', 'Wholesome', 'Banquet'],
    summary: 'Nelke hosts a gala dinner for the visiting alchemists. Raze and Vayne compare notes on being quiet alchemists with unusual mana partners, while Marie and Ulrika conspire to synthesize the ultimate party firework.',
    scenes: [
      {
        id: 'scene-1',
        title: 'Act I: The Two Mana Khemia Heroes',
        location: 'Westwald Manor Courtyard',
        bgAtmosphere: 'from-[#191d32] via-[#282f44] to-[#12121a]',
        narration: 'Under the starlit sky of Westwald, the courtyard was filled with laughter, the clinking of cider mugs, and the aroma of gourmet roasted meats prepared by the town\'s finest ateliers.',
        dialogue: [
          {
            speaker: 'Vayne',
            emotion: 'neutral',
            text: 'So your Mana partner took the shape of a sacred light blade? That sounds so much more disciplined than Sulpher... who mostly slept in my bag or scratched Flay.',
            soundCue: 'click'
          },
          {
            speaker: 'Raze',
            emotion: 'happy',
            text: 'Dion is very disciplined, though he has a habit of critiquing my fencing technique mid-battle. Still, hearing about your campus days at Al-Revis... it seems student life hasn\'t changed much in decades.'
          },
          {
            speaker: 'Marie',
            emotion: 'happy',
            text: 'Hey, hey! Ulrika! Look what happens when I combine this Westwald Star Ore with your exploding Uni bag!'
          },
          {
            speaker: 'Ulrika',
            emotion: 'happy',
            text: 'WAHHH! IT SPARKLES PINK AND PURPLE! Let\'s throw it into the sky before Nelke catches us!!'
          },
          {
            speaker: 'Nelke',
            emotion: 'flustered',
            text: 'I HEARD THAT, LADIES! NO EXPLOSIVES NEAR THE FLOWER BEDS!!'
          },
          {
            speaker: 'Sophie',
            emotion: 'happy',
            text: 'Hehehe! Everyone here loves alchemy so much! This town is the happiest place in the world!'
          }
        ],
        choice: {
          prompt: 'How does the grand banquet conclude?',
          options: [
            {
              text: 'Launch the synthesized Rainbow Starburst firework together with all alchemists!',
              outcomeSummary: 'A glorious rainbow firework illuminates the Westwald night, drawing cheers across the land.',
              reactionDialogue: [
                {
                  speaker: 'All Alchemists',
                  emotion: 'happy',
                  text: 'CHEERS TO ALCHEMY, DREAMS, AND TIMELESS FRIENDSHIP!!',
                  soundCue: 'success'
                }
              ]
            }
          ]
        }
      }
    ]
  }
];
