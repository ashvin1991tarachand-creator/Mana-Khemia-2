import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  FlaskConical,
  Sparkles,
  RefreshCw,
  Flame,
  ChevronRight,
  Sliders,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Zap,
  Award,
  Eye,
  EyeOff,
  Package,
  BarChart3,
  Trophy,
  Target
} from 'lucide-react';
import { AlchemyRecipe, Ingredient, ItemCategory, ElementType } from '../types';
import { RECIPES, INGREDIENTS } from '../data/gameData';
import { sounds } from '../utils/soundEffects';
import { SynthesisAnalytics } from './SynthesisAnalytics';
import { SynthesisProgressTracker } from './SynthesisProgressTracker';
import workshopCauldronImg from '../assets/images/mk2_workshop_cauldron_1786772746075.jpg';

interface SynthesisWorkshopProps {
  onRecipeSynthesized: (recipe: AlchemyRecipe, finalELevel: number) => void;
  synthesizedRecipeIds: Set<string>;
  synthesisFrequency?: Record<string, number>;
  onSynthesizeSample?: (recipeId: string) => void;
}

interface WheelSector {
  element: ElementType;
  kanji: string;
  angle: number; // Center angle in degrees
  color: string;
  lightColor: string;
  gradient: string;
  statBonus: string;
}

const ELEMENT_SECTORS: WheelSector[] = [
  {
    element: 'Fire',
    kanji: '火',
    angle: 0,
    color: '#e11d48',
    lightColor: '#fb7185',
    gradient: 'from-rose-600 to-amber-600',
    statBonus: '+ATK & Explosive Force'
  },
  {
    element: 'Water',
    kanji: '水',
    angle: 60,
    color: '#0284c7',
    lightColor: '#38bdf8',
    gradient: 'from-sky-600 to-blue-700',
    statBonus: '+RES & Mana Recovery'
  },
  {
    element: 'Wind',
    kanji: '風',
    angle: 120,
    color: '#059669',
    lightColor: '#34d399',
    gradient: 'from-emerald-600 to-teal-700',
    statBonus: '+SPD & Action Turn Advancement'
  },
  {
    element: 'Earth',
    kanji: '地',
    angle: 180,
    color: '#d97706',
    lightColor: '#fbbf24',
    gradient: 'from-amber-600 to-yellow-700',
    statBonus: '+DEF & Physical Resilience'
  },
  {
    element: 'Light',
    kanji: '光',
    angle: 240,
    color: '#6366f1',
    lightColor: '#a5b4fc',
    gradient: 'from-indigo-600 to-sky-500',
    statBonus: '+MAG & Purifying Healing'
  },
  {
    element: 'Dark',
    kanji: '闇',
    angle: 300,
    color: '#9333ea',
    lightColor: '#c084fc',
    gradient: 'from-purple-700 to-fuchsia-800',
    statBonus: '+CRIT & Burst Charge Resonance'
  }
];

export function SynthesisWorkshop({
  onRecipeSynthesized,
  synthesizedRecipeIds,
  synthesisFrequency = {},
  onSynthesizeSample
}: SynthesisWorkshopProps) {
  const [workshopView, setWorkshopView] = useState<'cauldron' | 'progress' | 'analytics'>('cauldron');
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | 'All'>('All');
  const [activeRecipe, setActiveRecipe] = useState<AlchemyRecipe>(RECIPES[0]);
  const [showMaterialsView, setShowMaterialsView] = useState<boolean>(true);
  const [selectedIngredients, setSelectedIngredients] = useState<Record<number, Ingredient>>({});
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isWheelSpinning, setIsWheelSpinning] = useState(false);
  const [currentELevel, setCurrentELevel] = useState(50);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinSpeed, setSpinSpeed] = useState<'normal' | 'swift' | 'blitz'>('swift');
  
  // Timing Feedback state
  const [timingRating, setTimingRating] = useState<{
    grade: 'PERFECT' | 'GREAT' | 'GOOD' | 'VOLATILE';
    label: string;
    accuracyPct: number;
    successRatePct: number;
    color: string;
  } | null>(null);

  const [synthesisResult, setSynthesisResult] = useState<{
    recipe: AlchemyRecipe;
    eLevel: number;
    quality: number;
    bonusTraits: string[];
    isNewDerivative?: boolean;
    timingBonus?: string;
    isVolatileFail?: boolean;
  } | null>(null);

  const animationFrameRef = useRef<number | null>(null);
  const lastSoundTickRef = useRef<number>(0);

  // Initialize ingredients for active recipe
  useEffect(() => {
    const initialSlots: Record<number, Ingredient> = {};
    activeRecipe.requiredIngredients.forEach((req, index) => {
      const defaultMatch = INGREDIENTS.find(i => i.id === req.defaultIngredientId);
      if (defaultMatch) {
        initialSlots[index] = defaultMatch;
      } else {
        const categoryMatch = INGREDIENTS.find(i => req.allowedCategories.includes(i.category));
        if (categoryMatch) {
          initialSlots[index] = categoryMatch;
        }
      }
    });
    setSelectedIngredients(initialSlots);
    setCurrentELevel(activeRecipe.targetELevel);
    setSynthesisResult(null);
    setTimingRating(null);
  }, [activeRecipe]);

  // Check if chosen ingredients trigger a recipe derivation
  const checkDerivation = (): AlchemyRecipe => {
    if (!activeRecipe.derivatives) return activeRecipe;
    const ingList = Object.values(selectedIngredients) as Ingredient[];
    for (const deriv of activeRecipe.derivatives) {
      const hasTrigger = ingList.some(
        ing => ing.id === deriv.triggerIngredientId
      );
      if (hasTrigger) {
        const derivedRecipe = RECIPES.find(r => r.id === deriv.derivedRecipeId);
        if (derivedRecipe) return derivedRecipe;
      }
    }
    return activeRecipe;
  };

  // Find target sector for active recipe
  const targetSector = ELEMENT_SECTORS.find(s => s.element === activeRecipe.element) || ELEMENT_SECTORS[0];

  // Calculate current alignment with top reticle (0 degrees)
  const currentPointingAngle = (360 - (wheelAngle % 360)) % 360;
  
  // Calculate angular delta to target sector
  const getAngularDistance = (angle1: number, angle2: number) => {
    const diff = Math.abs((angle1 % 360) - (angle2 % 360));
    return Math.min(diff, 360 - diff);
  };

  const currentDeltaToTarget = getAngularDistance(currentPointingAngle, targetSector.angle);
  const liveResonancePct = Math.max(0, Math.min(100, Math.round(100 - (currentDeltaToTarget / 180) * 100)));

  // Determine current active sector under reticle
  const currentActiveSector = ELEMENT_SECTORS.reduce((closest, sec) => {
    const d = getAngularDistance(currentPointingAngle, sec.angle);
    const closestD = getAngularDistance(currentPointingAngle, closest.angle);
    return d < closestD ? sec : closest;
  }, ELEMENT_SECTORS[0]);

  // Wheel spinning animation loop with requestAnimationFrame
  useEffect(() => {
    if (isWheelSpinning) {
      const speedMultiplier = spinSpeed === 'normal' ? 6 : spinSpeed === 'swift' ? 11 : 17;

      const spin = (time: number) => {
        setWheelAngle(prev => {
          const next = (prev + speedMultiplier) % 360;
          return next;
        });

        // Trigger periodic click audio on sector pass
        if (time - lastSoundTickRef.current > (spinSpeed === 'normal' ? 120 : spinSpeed === 'swift' ? 80 : 50)) {
          lastSoundTickRef.current = time;
          sounds.playWheelClick(currentDeltaToTarget < 30 ? 800 : 480);
        }

        animationFrameRef.current = requestAnimationFrame(spin);
      };

      animationFrameRef.current = requestAnimationFrame(spin);
    } else if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isWheelSpinning, spinSpeed, currentDeltaToTarget]);

  const handleStartSpin = () => {
    sounds.playWheelClick(600);
    setIsWheelSpinning(true);
    setSynthesisResult(null);
    setTimingRating(null);
  };

  const handleStopSpin = () => {
    if (!isWheelSpinning) return;
    setIsWheelSpinning(false);

    // Calculate timing accuracy based on sweet spot distance
    const delta = currentDeltaToTarget;
    let grade: 'PERFECT' | 'GREAT' | 'GOOD' | 'VOLATILE';
    let label = '';
    let successRatePct = 100;
    let color = '#c5a059';
    let newELevel = currentELevel;

    if (delta <= 18) {
      // 100% Critical Resonance
      grade = 'PERFECT';
      label = '★ CRITICAL ELEMENTAL SYNERGY (100% MATCH!)';
      successRatePct = 100;
      color = '#f59e0b';
      newELevel = 100;
      sounds.playSynthesisSuccess(true);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else if (delta <= 42) {
      grade = 'GREAT';
      label = '✦ HIGH HARMONY ALIGNMENT';
      successRatePct = 96;
      color = '#38bdf8';
      newELevel = Math.min(95, Math.max(82, activeRecipe.targetELevel + 15));
      sounds.playWheelClick(850);
    } else if (delta <= 80) {
      grade = 'GOOD';
      label = '◆ STANDARD HARMONIC FLOW';
      successRatePct = 88;
      color = '#34d399';
      newELevel = Math.max(50, activeRecipe.targetELevel);
      sounds.playWheelClick(620);
    } else {
      grade = 'VOLATILE';
      label = '⚠ VOLATILE / OPPOSING ELEMENTAL SURGE';
      successRatePct = 68;
      color = '#f43f5e';
      newELevel = Math.max(15, activeRecipe.targetELevel - 35);
      sounds.playWheelClick(320);
    }

    setCurrentELevel(newELevel);
    setTimingRating({
      grade,
      label,
      accuracyPct: liveResonancePct,
      successRatePct,
      color
    });
  };

  const handleExecuteSynthesis = () => {
    sounds.playCauldronBubble();
    setIsSynthesizing(true);
    setSynthesisResult(null);

    const actualRecipe = checkDerivation();
    const isDerivative = actualRecipe.id !== activeRecipe.id;

    // Evaluate Success Chance based on timing rating
    const successThreshold = timingRating ? timingRating.successRatePct : 90;
    const roll = Math.random() * 100;
    const isSuccess = roll <= successThreshold;

    setTimeout(() => {
      setIsSynthesizing(false);

      if (!isSuccess) {
        // Volatile failure / salvage recovery event
        sounds.playWheelClick(280);
        setSynthesisResult({
          recipe: actualRecipe,
          eLevel: Math.max(10, currentELevel - 25),
          quality: 35,
          bonusTraits: ['⚠ Volatile Sputter: Impure Alchemical Residue'],
          isNewDerivative: false,
          timingBonus: 'Cauldron unstable due to opposing mana timing!',
          isVolatileFail: true
        });
        return;
      }

      // Calculate final E-Level and Quality based on ingredients and wheel
      let calculatedELevel = currentELevel;
      const ingList = Object.values(selectedIngredients) as Ingredient[];
      const ingredientAvgEther = ingList.reduce(
        (acc: number, ing: Ingredient) => acc + ing.baseEther, 0
      ) / (ingList.length || 1);

      calculatedELevel = Math.round((currentELevel * 0.6) + (ingredientAvgEther * 0.4));
      calculatedELevel = Math.max(10, Math.min(100, calculatedELevel));

      // Quality bonus from timing
      let qualityBonus = 0;
      let timingBonusText = 'Standard Resonance';
      if (timingRating?.grade === 'PERFECT') {
        qualityBonus = 30;
        timingBonusText = '★ Master Class Timing (+30 Quality)';
      } else if (timingRating?.grade === 'GREAT') {
        qualityBonus = 18;
        timingBonusText = '✦ High Harmony Timing (+18 Quality)';
      } else if (timingRating?.grade === 'GOOD') {
        qualityBonus = 8;
        timingBonusText = '◆ Standard Flow (+8 Quality)';
      }

      const finalQuality = Math.min(100, Math.round(actualRecipe.baseQuality + (calculatedELevel * 0.2) + qualityBonus));

      // Bonus traits
      const bonusTraits: string[] = [];
      if (calculatedELevel >= 98 || timingRating?.grade === 'PERFECT') {
        bonusTraits.push('★ Ether Resonance 100: Max Skill Potency');
        bonusTraits.push('★ Burst Charge Surge +30%');
        bonusTraits.push('★ Critical Mana Alignment');
      } else if (calculatedELevel >= 80) {
        bonusTraits.push('★ High Purity Matrix: SP Cost -20%');
      } else if (calculatedELevel <= 20) {
        bonusTraits.push('★ Chaotic Ether: Unpredictable Wild Surge');
      }

      if (isDerivative) {
        bonusTraits.push(`★ Recipe Derivation Discovery: ${actualRecipe.name}!`);
      }

      const isMax = calculatedELevel >= 95;
      sounds.playSynthesisSuccess(isMax);

      if (isMax) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      const result = {
        recipe: actualRecipe,
        eLevel: calculatedELevel,
        quality: finalQuality,
        bonusTraits,
        isNewDerivative: isDerivative,
        timingBonus: timingBonusText,
        isVolatileFail: false
      };

      setSynthesisResult(result);
      onRecipeSynthesized(actualRecipe, calculatedELevel);
    }, 1200);
  };

  const filteredRecipes = selectedCategory === 'All'
    ? RECIPES
    : RECIPES.filter(r => r.category === selectedCategory);

  const categories: (ItemCategory | 'All')[] = [
    'All',
    'Consumables',
    'Weapons',
    'Armor',
    'Accessories'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Introduction Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <FlaskConical className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Item Synthesis Workshop
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Ether Level 0-100
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Combine raw reagents, align elemental mana affinities, and spin the Ether Wheel.
            Hitting target E-Levels unlocks passive traits and expands your character nodes in the <strong className="text-[#f0d9b5]">Grow Book</strong>!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Workshop Mode Switcher */}
          <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944]">
            <button
              id="workshop-view-cauldron-btn"
              onClick={() => {
                sounds.playClick();
                setWorkshopView('cauldron');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                workshopView === 'cauldron'
                  ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Cauldron</span>
            </button>
            <button
              id="workshop-view-progress-btn"
              onClick={() => {
                sounds.playClick();
                setWorkshopView('progress');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                workshopView === 'progress'
                  ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>Progress Tracker</span>
            </button>
            <button
              id="workshop-view-analytics-btn"
              onClick={() => {
                sounds.playClick();
                setWorkshopView('analytics');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                workshopView === 'analytics'
                  ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Synthesis Analytics</span>
            </button>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#12121a] border border-[#c5a05944] text-xs">
            <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider block">Synthesized</span>{' '}
            <strong className="text-[#f0d9b5] font-mono text-sm font-bold">
              {synthesizedRecipeIds.size} / {RECIPES.length} Recipes
            </strong>
          </div>
        </div>
      </div>

      {/* Conditionally Render Synthesis Views */}
      {workshopView === 'progress' ? (
        <SynthesisProgressTracker
          synthesizedRecipeIds={synthesizedRecipeIds}
          onNavigateToRecipe={(recipeId) => {
            const r = RECIPES.find(rec => rec.id === recipeId);
            if (r) {
              setActiveRecipe(r);
              setWorkshopView('cauldron');
            }
          }}
        />
      ) : workshopView === 'analytics' ? (
        <SynthesisAnalytics
          synthesizedRecipeIds={synthesizedRecipeIds}
          synthesisFrequency={synthesisFrequency}
          onSynthesizeSample={onSynthesizeSample}
          onNavigateToCauldron={(recipeId) => {
            const r = RECIPES.find(rec => rec.id === recipeId);
            if (r) {
              setActiveRecipe(r);
              setWorkshopView('cauldron');
            }
          }}
        />
      ) : (
      /* Main Grid: Recipe Browser (Left) vs Cauldron & Ether Wheel (Right) */
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recipe Book */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#c5a05944] mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                  Alchemical Formulae
                </span>
                <span className="text-[10px] text-[#8b8ba0] font-mono">({filteredRecipes.length})</span>
              </div>

              {/* Toggle Required Materials View Button */}
              <button
                id="toggle-materials-view-btn"
                onClick={() => {
                  sounds.playClick();
                  setShowMaterialsView(prev => !prev);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 transition border ${
                  showMaterialsView
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                    : 'bg-[#12121a] text-[#8b8ba0] border-[#2c2c3e] hover:text-[#f0d9b5] hover:border-[#c5a05944]'
                }`}
                title={showMaterialsView ? 'Hide required materials summary on cards' : 'Show required materials summary on cards'}
              >
                {showMaterialsView ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-bold">Materials: Shown</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Materials: Hidden</span>
                  </>
                )}
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
              {categories.map(cat => (
                <button
                  key={cat}
                  id={`cat-filter-${cat.toLowerCase()}`}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-[0_0_10px_rgba(197,160,89,0.3)]'
                      : 'bg-[#12121a] text-[#8b8ba0] hover:text-[#f0d9b5] border border-[#c5a05922]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Recipe List */}
            <div className="space-y-2.5 mt-3 max-h-[580px] overflow-y-auto pr-1">
              {filteredRecipes.map(recipe => {
                const isSelected = activeRecipe.id === recipe.id;
                const isSynthesized = synthesizedRecipeIds.has(recipe.id);

                return (
                  <button
                    key={recipe.id}
                    id={`recipe-item-${recipe.id}`}
                    onClick={() => {
                      sounds.playClick();
                      setActiveRecipe(recipe);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all space-y-2 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#c5a05933] via-[#1e1e30] to-[#1a1a2e] border-l-4 border-[#c5a059] shadow-lg'
                        : 'bg-[#12121a]/90 border-[#2c2c3e] hover:border-[#c5a05944]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold font-serif flex-shrink-0 ${
                            recipe.element === 'Fire' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                            recipe.element === 'Water' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                            recipe.element === 'Wind' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                            recipe.element === 'Earth' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                            recipe.element === 'Light' ? 'bg-sky-950 text-sky-300 border border-sky-800' :
                            'bg-purple-950 text-purple-300 border border-purple-800'
                          }`}
                        >
                          {recipe.element.substring(0, 2)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-[#f0d9b5] uppercase tracking-wide">
                              {recipe.name}
                            </span>
                            {isSynthesized && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            )}
                          </div>
                          <span className="text-[10px] text-[#8b8ba0] uppercase tracking-wider block">
                            {recipe.category} &bull; Target E-Level: <span className="text-[#c5a059] font-bold font-mono">{recipe.targetELevel}</span>
                          </span>
                        </div>
                      </div>

                      <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-[#c5a059]' : 'text-[#8b8ba0]'}`} />
                    </div>

                    {/* Toggleable Required Materials Quick View */}
                    {showMaterialsView && (
                      <div className="pt-2 border-t border-[#2c2c3e]/80 space-y-1.5">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#8b8ba0] font-mono flex items-center gap-1 font-medium">
                            <Package className="w-3 h-3 text-[#c5a059]" />
                            <span>Required Materials ({recipe.requiredIngredients.length}):</span>
                          </span>
                          {recipe.derivatives && recipe.derivatives.length > 0 && (
                            <span className="text-amber-400 font-mono text-[9px] flex items-center gap-0.5 font-bold">
                              <Zap className="w-2.5 h-2.5" />
                              <span>{recipe.derivatives.length} Morph{recipe.derivatives.length > 1 ? 's' : ''}</span>
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {recipe.requiredIngredients.map((req, rIdx) => {
                            const defIngredient = req.defaultIngredientId
                              ? INGREDIENTS.find(i => i.id === req.defaultIngredientId)
                              : null;

                            return (
                              <div
                                key={rIdx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#181824] border border-[#c5a05922] text-[10px] font-mono text-[#f0d9b5]"
                                title={`Slot: ${req.slotName} | Allowed: ${req.allowedCategories.join(', ')}`}
                              >
                                {defIngredient ? (
                                  <>
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                        defIngredient.element === 'Fire' ? 'bg-rose-400' :
                                        defIngredient.element === 'Water' ? 'bg-blue-400' :
                                        defIngredient.element === 'Wind' ? 'bg-emerald-400' :
                                        defIngredient.element === 'Earth' ? 'bg-amber-400' :
                                        defIngredient.element === 'Light' ? 'bg-sky-300' :
                                        defIngredient.element === 'Dark' ? 'bg-purple-400' :
                                        'bg-slate-400'
                                      }`}
                                    />
                                    <span className="truncate max-w-[110px]">{defIngredient.name}</span>
                                  </>
                                ) : (
                                  <span className="text-[#c5a059] font-medium">[{req.slotName}]</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Synthesis Cauldron & Ether Wheel */}
        <div className="lg:col-span-7 space-y-5">
          {/* Active Recipe Header */}
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-4 relative overflow-hidden">
            {/* Background subtle workshop preview */}
            <div className="absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none overflow-hidden">
              <img
                src={workshopCauldronImg}
                alt="Workshop Cauldron"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover mask-radial-gradient"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#1a1a2e]/60 to-[#1a1a2e]" />
            </div>

            <div className="flex items-start justify-between gap-3 relative z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-[#12121a] text-[#8b8ba0] border border-[#c5a05933]">
                    {activeRecipe.category}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-[#c5a05922] text-[#c5a059] border border-[#c5a05944] font-bold">
                    Element: {activeRecipe.element}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-1.5">
                  {activeRecipe.name}
                </h3>
                <p className="text-xs text-[#8b8ba0] mt-0.5">
                  {activeRecipe.description}
                </p>
              </div>

              {activeRecipe.growBookLink && (
                <div className="text-right p-3 rounded-xl bg-[#12121a] border border-[#c5a05944] text-xs">
                  <span className="text-[#8b8ba0] block text-[10px] uppercase tracking-wider">Grow Book Node:</span>
                  <span className="text-[#c5a059] font-bold font-mono">{activeRecipe.growBookLink.statBoost}</span>
                  {activeRecipe.growBookLink.skillUnlocked && (
                    <span className="text-sky-300 block text-[10px]">
                      ★ Skill: {activeRecipe.growBookLink.skillUnlocked}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Ingredient Slots Selection */}
            <div className="space-y-2 pt-3 border-t border-[#c5a05933]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#c5a059] flex items-center gap-1.5 font-serif">
                <Sliders className="w-3.5 h-3.5" />
                <span>Reagent Slots ({activeRecipe.requiredIngredients.length})</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeRecipe.requiredIngredients.map((slot, idx) => {
                  const currentIngredient = selectedIngredients[idx];
                  const availableForSlot = INGREDIENTS.filter(i =>
                    slot.allowedCategories.includes(i.category)
                  );

                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] space-y-1.5"
                    >
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#8b8ba0] block">
                        Slot {idx + 1}: {slot.slotName}
                      </span>
                      <select
                        id={`slot-select-${idx}`}
                        value={currentIngredient?.id || ''}
                        onChange={(e) => {
                          sounds.playClick();
                          const found = INGREDIENTS.find(i => i.id === e.target.value);
                          if (found) {
                            setSelectedIngredients(prev => ({ ...prev, [idx]: found }));
                          }
                        }}
                        className="w-full bg-[#1a1a2e] border border-[#c5a05944] text-[#f0d9b5] text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#c5a059]"
                      >
                        {availableForSlot.map(ing => (
                          <option key={ing.id} value={ing.id}>
                            {ing.name} ({ing.element} &bull; Ether: {ing.baseEther})
                          </option>
                        ))}
                      </select>

                      {currentIngredient && (
                        <div className="flex items-center justify-between text-[10px] text-[#8b8ba0] pt-1">
                          <span>Location: {currentIngredient.location}</span>
                          <span className="text-[#c5a059] font-mono font-bold">Base E: {currentIngredient.baseEther}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Item Derivation Hint */}
            {activeRecipe.derivatives && activeRecipe.derivatives.length > 0 && (
              <div className="p-3 rounded-xl bg-[#2c2c3e] border border-[#c5a05944] flex items-start gap-2.5 text-xs text-[#f0d9b5]">
                <HelpCircle className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#c5a059] uppercase tracking-wider text-[11px]">Recipe Alteration Trigger:</span>
                  <p className="text-[11px] text-[#8b8ba0] mt-0.5">
                    Substituting catalyst ingredients will transmute this formula into{' '}
                    <strong className="text-[#f0d9b5]">{activeRecipe.derivatives.map(d => d.derivedName).join(', ')}</strong>!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Authentic Mana Khemia 2 Ether Wheel & Cauldron Timing Stage */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#1a1a2e] via-[#12121a] to-[#12121a] border-2 border-[#c5a059] shadow-2xl relative overflow-hidden text-center space-y-6">
            {/* Background Decorative Dual Alchemy Circles */}
            <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
              <div className="w-[450px] h-[450px] border-[10px] border-[#c5a059] rounded-full flex items-center justify-center animate-spin-slow">
                <div className="w-[350px] h-[350px] border-4 border-[#c5a059] rotate-45"></div>
                <div className="absolute w-[350px] h-[350px] border-4 border-[#c5a059] -rotate-12"></div>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center space-y-5">
              {/* Header Title and Speed Selector */}
              <div className="flex flex-col sm:flex-row items-center justify-between w-full border-b border-[#c5a05933] pb-3 gap-3">
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#c5a059] tracking-widest uppercase font-serif">
                      The Ether Wheel
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold border border-amber-400/40">
                      MK2 Timing Engine
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8b8ba0] uppercase font-mono tracking-wider">
                    Target Sweet Spot: <strong className="text-[#f0d9b5]">{activeRecipe.element} Mana ({targetSector.kanji})</strong>
                  </span>
                </div>

                {/* Spin Speed Controls */}
                <div className="flex items-center gap-1 bg-[#12121a] p-1 rounded-xl border border-[#2c2c3e]">
                  <span className="text-[9px] uppercase font-mono text-[#8b8ba0] px-2">Speed:</span>
                  {(['normal', 'swift', 'blitz'] as const).map((spd) => (
                    <button
                      key={spd}
                      id={`wheel-speed-${spd}-btn`}
                      onClick={() => {
                        sounds.playClick();
                        setSpinSpeed(spd);
                      }}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase transition ${
                        spinSpeed === spd
                          ? 'bg-[#c5a059] text-[#12121a] font-bold'
                          : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                      }`}
                    >
                      {spd === 'normal' ? '1.0x' : spd === 'swift' ? '1.5x' : '2.2x'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real-time Resonance Timing HUD */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                {/* Live Resonance Meter */}
                <div className="p-2.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] text-left space-y-1">
                  <div className="flex justify-between text-[10px] text-[#8b8ba0]">
                    <span>Elemental Resonance:</span>
                    <strong className={liveResonancePct >= 85 ? 'text-amber-400' : liveResonancePct >= 60 ? 'text-sky-400' : 'text-rose-400'}>
                      {liveResonancePct}% Sync
                    </strong>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#1a1a2e] overflow-hidden border border-[#c5a05922]">
                    <div
                      className={`h-full transition-all duration-75 ${
                        liveResonancePct >= 85 ? 'bg-gradient-to-r from-amber-500 to-yellow-300' :
                        liveResonancePct >= 60 ? 'bg-gradient-to-r from-sky-500 to-emerald-400' :
                        'bg-gradient-to-r from-rose-600 to-amber-600'
                      }`}
                      style={{ width: `${liveResonancePct}%` }}
                    />
                  </div>
                </div>

                {/* Reticle Alignment Status */}
                <div className="p-2.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] text-center flex flex-col justify-center">
                  <span className="text-[9px] uppercase text-[#8b8ba0]">Current Reticle Alignment</span>
                  <span className="text-xs font-bold text-[#f0d9b5] flex items-center justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentActiveSector.color }} />
                    <span>{currentActiveSector.element} ({currentActiveSector.kanji})</span>
                    {currentActiveSector.element === activeRecipe.element && (
                      <span className="text-[9px] px-1 rounded bg-amber-500/30 text-amber-300 font-mono font-bold animate-pulse">
                        SWEET SPOT!
                      </span>
                    )}
                  </span>
                </div>

                {/* Timing Success Odds Preview */}
                <div className="p-2.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] text-right flex flex-col justify-center">
                  <span className="text-[9px] uppercase text-[#8b8ba0]">Projected Success</span>
                  <span className="text-xs font-bold font-mono">
                    {liveResonancePct >= 85 ? (
                      <strong className="text-amber-300">100% Critical Rate</strong>
                    ) : liveResonancePct >= 60 ? (
                      <strong className="text-sky-300">92% High Rate</strong>
                    ) : (
                      <strong className="text-rose-400">68% Volatile Surge</strong>
                    )}
                  </span>
                </div>
              </div>

              {/* Graphical Circular Ether Wheel Matching Mana Khemia 2 Dial */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border-4 border-[#c5a059] shadow-[0_0_60px_rgba(197,160,89,0.3)] flex items-center justify-center bg-[#12121a] select-none">
                {/* Fixed Top Reticle Alignment Arrow & Laser Indicator */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
                  <div className="w-5 h-8 bg-gradient-to-b from-amber-300 to-[#c5a059] clip-arrow shadow-[0_0_15px_#f59e0b] border border-amber-200 rounded-sm" />
                  <div className="w-0.5 h-6 bg-amber-400/80 shadow-[0_0_8px_#f59e0b] animate-pulse" />
                </div>

                {/* Sweet Spot Target Arc Ring Marker */}
                <div
                  className="absolute inset-2 rounded-full border-4 border-dashed pointer-events-none transition-transform duration-75"
                  style={{
                    transform: `rotate(${wheelAngle + targetSector.angle}deg)`,
                    borderColor: `${targetSector.color}88`,
                    boxShadow: `0 0 25px ${targetSector.color}44`
                  }}
                />

                {/* Rotating Outer Brass Ring with Gear Notches */}
                <div
                  className="absolute inset-0 rounded-full border-[10px] border-[#c5a05933] transition-transform duration-75 pointer-events-none"
                  style={{ transform: `rotate(${wheelAngle}deg)` }}
                >
                  {/* 12 Runic Dial Tick Markers */}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#c5a05966] origin-bottom"
                      style={{ transformOrigin: '50% 140px', transform: `rotate(${i * 30}deg)` }}
                    />
                  ))}
                </div>

                {/* Rotating Elemental Wheel Sectors */}
                <div
                  className="absolute inset-3 rounded-full overflow-hidden transition-transform duration-75 pointer-events-none"
                  style={{ transform: `rotate(${wheelAngle}deg)` }}
                >
                  {/* Circular SVG Wheel Pie Slices */}
                  <svg className="w-full h-full" viewBox="-100 -100 200 200">
                    <defs>
                      {ELEMENT_SECTORS.map(sec => (
                        <radialGradient key={sec.element} id={`grad-${sec.element}`} cx="50%" cy="50%" r="50%">
                          <stop offset="60%" stopColor={sec.color} stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#12121a" stopOpacity="0.95" />
                        </radialGradient>
                      ))}
                    </defs>
                    {ELEMENT_SECTORS.map((sec) => {
                      const startAngle = (sec.angle - 30) * (Math.PI / 180);
                      const endAngle = (sec.angle + 30) * (Math.PI / 180);
                      const x1 = 95 * Math.sin(startAngle);
                      const y1 = -95 * Math.cos(startAngle);
                      const x2 = 95 * Math.sin(endAngle);
                      const y2 = -95 * Math.cos(endAngle);
                      const isTarget = sec.element === activeRecipe.element;

                      return (
                        <g key={sec.element}>
                          <path
                            d={`M 0 0 L ${x1} ${y1} A 95 95 0 0 1 ${x2} ${y2} Z`}
                            fill={`url(#grad-${sec.element})`}
                            stroke={isTarget ? '#f59e0b' : '#c5a05944'}
                            strokeWidth={isTarget ? 2.5 : 1}
                            opacity={isTarget ? 1 : 0.65}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Elemental Rune Nodes positioned around the perimeter */}
                  {ELEMENT_SECTORS.map((sec) => {
                    const rad = sec.angle * (Math.PI / 180);
                    const r = 110; // Distance from center in px
                    const x = r * Math.sin(rad);
                    const y = -r * Math.cos(rad);
                    const isTarget = sec.element === activeRecipe.element;

                    return (
                      <div
                        key={sec.element}
                        className={`absolute w-8 h-8 rounded-full flex flex-col items-center justify-center font-serif text-xs font-bold shadow-lg transition-transform ${
                          isTarget
                            ? 'bg-[#12121a] border-2 border-amber-300 text-amber-300 shadow-[0_0_15px_#f59e0b]'
                            : 'bg-[#12121a]/90 border border-[#c5a05944] text-[#f0d9b5]'
                        }`}
                        style={{
                          left: `calc(50% + ${x}px - 16px)`,
                          top: `calc(50% + ${y}px - 16px)`,
                          transform: `rotate(${-wheelAngle}deg)`
                        }}
                      >
                        <span className="text-[13px] leading-none">{sec.kanji}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Center Mana Core & Ether Level Display */}
                <div className="relative z-10 w-36 h-36 rounded-full bg-gradient-to-b from-[#1a1a2e] to-[#12121a] border-4 border-[#c5a059] shadow-2xl flex flex-col items-center justify-center p-2">
                  <span className="block text-[9px] text-[#8b8ba0] uppercase tracking-widest font-mono">
                    Ether Level
                  </span>
                  <span className={`text-4xl sm:text-5xl font-black font-serif transition-colors ${
                    currentELevel >= 95 ? 'text-amber-300 drop-shadow-[0_0_12px_#f59e0b]' :
                    currentELevel >= 80 ? 'text-[#f0d9b5]' :
                    currentELevel >= 50 ? 'text-[#c5a059]' : 'text-[#8b8ba0]'
                  }`}>
                    {currentELevel}
                  </span>
                  <span className="block text-[8px] text-[#8b8ba0] uppercase tracking-wider font-mono mt-0.5">
                    Target E: {activeRecipe.targetELevel}
                  </span>

                  {/* Mini Resonance Pulse */}
                  <div className="flex items-center gap-1 mt-1 text-[8px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                    <span className="text-amber-300">{liveResonancePct}% Sync</span>
                  </div>
                </div>
              </div>

              {/* Timing Result Banner if locked in */}
              {timingRating && (
                <div
                  className="w-full p-3 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono animate-in zoom-in-95 duration-200"
                  style={{
                    backgroundColor: `${timingRating.color}15`,
                    borderColor: timingRating.color,
                    boxShadow: `0 0 15px ${timingRating.color}33`
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" style={{ color: timingRating.color }} />
                    <strong style={{ color: timingRating.color }}>{timingRating.label}</strong>
                  </div>
                  <div className="text-[11px] text-[#f0d9b5]">
                    Locked E-Level: <strong className="text-amber-300 font-bold">{currentELevel}</strong> &bull; Success Rate: <strong style={{ color: timingRating.color }}>{timingRating.successRatePct}%</strong>
                  </div>
                </div>
              )}

              {/* Wheel Spin / Lock In Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {!isWheelSpinning ? (
                  <button
                    id="spin-wheel-btn"
                    onClick={handleStartSpin}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#2c2c3e] via-[#3a3a52] to-[#2c2c3e] hover:from-[#c5a059] hover:to-[#8d6e35] text-[#f0d9b5] hover:text-[#12121a] text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-[#c5a059] transition shadow-lg"
                  >
                    <RefreshCw className="w-4 h-4 text-amber-400" />
                    <span>Spin Ether Wheel</span>
                  </button>
                ) : (
                  <button
                    id="stop-wheel-btn"
                    onClick={handleStopSpin}
                    className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 hover:from-rose-500 hover:to-amber-400 text-white text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-[0_0_30px_rgba(244,63,94,0.6)] transition animate-pulse border-2 border-yellow-300"
                  >
                    <Target className="w-4 h-4" />
                    <span>LOCK IN ETHER NOW!</span>
                  </button>
                )}

                {/* Manual Fine Tuning Slider */}
                <div className="flex items-center gap-2 bg-[#12121a] px-3.5 py-2.5 rounded-xl border border-[#c5a05944] text-xs">
                  <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider font-mono">Manual:</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={currentELevel}
                    onChange={(e) => {
                      setCurrentELevel(Number(e.target.value));
                      setTimingRating(null);
                    }}
                    disabled={isWheelSpinning}
                    className="w-24 accent-[#c5a059] cursor-pointer"
                  />
                  <span className="text-amber-300 font-mono font-bold text-xs">{currentELevel}</span>
                </div>
              </div>

              {/* Synthesize Button with Gold Theme Gradient */}
              <div className="w-full max-w-sm pt-2">
                <button
                  id="synthesize-execute-btn"
                  onClick={handleExecuteSynthesis}
                  disabled={isSynthesizing || isWheelSpinning}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-b from-[#c5a059] via-[#b38f48] to-[#8d6e35] text-[#12121a] font-serif font-bold uppercase tracking-[0.2em] text-xs shadow-[0_0_25px_rgba(197,160,89,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition hover:brightness-110 flex items-center justify-center gap-2 border border-amber-300"
                >
                  <Flame className="w-4 h-4 text-rose-950" />
                  <span>
                    {isSynthesizing ? 'Transmuting in Cauldron...' : 'Begin Cauldron Synthesis'}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-950" />
                </button>
              </div>
            </div>

            {/* Synthesis Output Celebration Card */}
            {synthesisResult && (
              <div className={`p-4 sm:p-5 rounded-xl border-2 text-left space-y-3 animate-in fade-in duration-300 shadow-2xl ${
                synthesisResult.isVolatileFail
                  ? 'bg-rose-950/40 border-rose-500'
                  : 'bg-[#12121a] border-[#c5a059]'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {synthesisResult.isVolatileFail ? (
                      <AlertCircle className="w-5 h-5 text-rose-400" />
                    ) : (
                      <Award className="w-5 h-5 text-[#c5a059]" />
                    )}
                    <span className="font-serif font-bold text-[#f0d9b5] text-sm uppercase tracking-wider">
                      {synthesisResult.isVolatileFail ? 'Cauldron Volatility Event!' : `Synthesis Complete: ${synthesisResult.recipe.name}!`}
                    </span>
                  </div>
                  <span className={`text-xs px-2.5 py-0.5 rounded border font-mono font-bold ${
                    synthesisResult.isVolatileFail
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500'
                      : 'bg-[#c5a05922] text-[#c5a059] border-[#c5a059]'
                  }`}>
                    Quality: {synthesisResult.quality}/100
                  </span>
                </div>

                <p className="text-xs text-[#8b8ba0] font-serif">
                  {synthesisResult.isVolatileFail
                    ? 'The synthesis suffered elemental misalignment! A salvage potion was extracted from the cauldron froth.'
                    : synthesisResult.recipe.description}
                </p>

                {/* Timing Perk Badge */}
                {synthesisResult.timingBonus && (
                  <div className="p-2 rounded-lg bg-[#1a1a2e] border border-[#2c2c3e] text-xs font-mono text-amber-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>{synthesisResult.timingBonus}</span>
                  </div>
                )}

                {/* Unlocked Traits */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a059] block">
                    Synthesized Effects &amp; Traits:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {synthesisResult.recipe.effects.map((eff, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded bg-[#00000044] border border-[#c5a05922] text-xs"
                      >
                        <span className="block text-xs font-bold text-[#f0d9b5]">{eff}</span>
                      </div>
                    ))}
                    {synthesisResult.bonusTraits.map((trait, i) => (
                      <div
                        key={`b-${i}`}
                        className="p-2.5 rounded bg-[#c5a05922] border border-[#c5a05944] text-xs"
                      >
                        <span className="block text-xs font-bold text-[#c5a059]">{trait}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {synthesisResult.recipe.growBookLink && !synthesisResult.isVolatileFail && (
                  <div className="p-2.5 rounded-lg bg-[#1a1a2e] border border-[#c5a05944] text-xs text-[#f0d9b5] flex items-center justify-between">
                    <span>
                      Grow Book Node Unlocked for{' '}
                      <strong className="text-[#c5a059]">{synthesisResult.recipe.growBookLink.characterId.toUpperCase()}</strong>!
                    </span>
                    <span className="font-mono text-[#c5a059] font-bold">
                      {synthesisResult.recipe.growBookLink.statBoost}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
