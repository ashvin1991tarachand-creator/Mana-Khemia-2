import { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Trophy,
  Award,
  Flame,
  CheckCircle2,
  Lock,
  ChevronRight,
  TrendingUp,
  FlaskConical,
  Zap,
  Star
} from 'lucide-react';
import { RECIPES } from '../data/gameData';
import { sounds } from '../utils/soundEffects';

interface SynthesisProgressTrackerProps {
  synthesizedRecipeIds: Set<string>;
  onNavigateToRecipe?: (recipeId: string) => void;
}

interface Milestone {
  percentage: number;
  label: string;
  rankTitle: string;
  badge: string;
  color: string;
  glowColor: string;
  description: string;
  rewardBonus: string;
}

const MILESTONES: Milestone[] = [
  {
    percentage: 25,
    label: '25% Mastery',
    rankTitle: 'Apprentice Synthesist',
    badge: '銅 (Bronze)',
    color: '#cd7f32',
    glowColor: 'rgba(205, 127, 50, 0.4)',
    description: 'Mastered basic herbal brews and standard explosive compounds.',
    rewardBonus: '+10% Cauldron Ether Recovery'
  },
  {
    percentage: 50,
    label: '50% Mastery',
    rankTitle: 'Journeyman Alchemist',
    badge: '銀 (Silver)',
    color: '#94a3b8',
    glowColor: 'rgba(148, 163, 184, 0.4)',
    description: 'Forged advanced weaponry, defensive armor, and recipe derivatives.',
    rewardBonus: '+20% Ether Wheel Speed Tuning'
  },
  {
    percentage: 75,
    label: '75% Mastery',
    rankTitle: 'Senior Workshop Scholar',
    badge: '金 (Gold)',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    description: 'Synthesized high-tier catalysts, Tera-grade explosives, and Mana accessories.',
    rewardBonus: '+30% Cole Payout from Assignments'
  },
  {
    percentage: 100,
    label: '100% Mastery',
    rankTitle: 'Grand Alchemist of the Fallen Era',
    badge: '虹 (Prismatic)',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.4)',
    description: 'Completed the entire Al-Revis recipe compendium. Absolute alchemical mastery achieved!',
    rewardBonus: 'Infinite Mana Resonance & Ultimate Title'
  }
];

export function SynthesisProgressTracker({
  synthesizedRecipeIds,
  onNavigateToRecipe
}: SynthesisProgressTrackerProps) {
  const totalRecipes = RECIPES.length;
  const synthesizedCount = synthesizedRecipeIds.size;
  const progressPercentage = Math.min(
    100,
    totalRecipes > 0 ? Math.round((synthesizedCount / totalRecipes) * 100) : 0
  );

  // Milestone Level-Up celebration state
  const [activeCelebration, setActiveCelebration] = useState<Milestone | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const celebratedMilestonesRef = useRef<Set<number>>(new Set());

  // Check if a milestone was crossed
  useEffect(() => {
    MILESTONES.forEach(m => {
      if (progressPercentage >= m.percentage && !celebratedMilestonesRef.current.has(m.percentage)) {
        celebratedMilestonesRef.current.add(m.percentage);
        
        // Trigger Level-Up Animation & Sounds
        setActiveCelebration(m);
        setShowConfetti(true);
        sounds.playVictoryFanfare();

        const timer = setTimeout(() => {
          setShowConfetti(false);
        }, 5000);

        return () => clearTimeout(timer);
      }
    });
  }, [progressPercentage]);

  // Current rank based on percentage
  const currentMilestone = [...MILESTONES]
    .reverse()
    .find(m => progressPercentage >= m.percentage);

  const nextMilestone = MILESTONES.find(m => progressPercentage < m.percentage);

  // Missing recipes list for quick guidance
  const uncraftedRecipes = RECIPES.filter(r => !synthesizedRecipeIds.has(r.id));

  return (
    <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#1a1a2e] via-[#1f1f33] to-[#12121a] border-2 border-[#c5a059] shadow-2xl space-y-6 overflow-hidden">
      {/* Background Decorative Alchemical Rings */}
      <div className="absolute -right-12 -bottom-12 w-64 h-64 border-8 border-[#c5a05910] rounded-full pointer-events-none" />
      <div className="absolute -right-6 -bottom-6 w-48 h-48 border-4 border-dashed border-[#c5a05915] rounded-full pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#c5a05944]">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-md">
              <Trophy className="w-4 h-4 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider flex items-center gap-2">
                <span>Alchemical Compendium Progress Tracker</span>
              </h3>
              <span className="text-[10px] text-[#8b8ba0] uppercase tracking-[0.2em] font-mono font-semibold">
                Al-Revis Academy &bull; Recipe Completion Matrix
              </span>
            </div>
          </div>
        </div>

        {/* Current Alchemist Rank Badge */}
        <div className="flex items-center gap-2 bg-[#12121a] px-3.5 py-1.5 rounded-xl border border-[#c5a05955] self-start sm:self-auto shadow-inner">
          <Award className="w-4 h-4 text-[#c5a059]" />
          <div className="text-right">
            <span className="text-[9px] uppercase font-mono text-[#8b8ba0] block">Current Rank</span>
            <strong className="text-xs font-serif text-[#f0d9b5] font-bold">
              {currentMilestone ? currentMilestone.rankTitle : 'Initiate Alchemist'}
            </strong>
          </div>
        </div>
      </div>

      {/* Main Progress Bar & Gauge */}
      <div className="space-y-3 p-4 rounded-xl bg-[#12121a]/90 border border-[#2c2c3e] relative">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-amber-400" />
              <span>Overall Formula Discovery</span>
            </span>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-[#f0d9b5] flex items-baseline gap-2 mt-0.5">
              <span className="text-[#c5a059]">{progressPercentage}%</span>
              <span className="text-xs sm:text-sm text-[#8b8ba0] font-mono font-normal">
                ({synthesizedCount} of {totalRecipes} formulas synthesized)
              </span>
            </div>
          </div>

          {nextMilestone && (
            <div className="text-right">
              <span className="text-[10px] text-[#8b8ba0] font-mono block">Next Milestone</span>
              <span className="text-xs font-serif font-bold text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{nextMilestone.percentage}% &mdash; {nextMilestone.rankTitle}</span>
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Progress Bar with Milestone Markers */}
        <div className="relative w-full h-5 bg-[#1a1a2e] rounded-full overflow-hidden border border-[#c5a05944] p-0.5 shadow-inner">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-amber-600 via-[#c5a059] to-amber-300 relative shadow-[0_0_15px_rgba(197,160,89,0.5)]"
            style={{ width: `${progressPercentage}%` }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>

          {/* Milestone markers overlay */}
          {[25, 50, 75].map(pct => {
            const isPassed = progressPercentage >= pct;
            return (
              <div
                key={pct}
                className="absolute top-0 bottom-0 flex flex-col items-center justify-center pointer-events-none"
                style={{ left: `${pct}%` }}
              >
                <div
                  className={`w-0.5 h-full ${
                    isPassed ? 'bg-amber-300 shadow-[0_0_6px_#f59e0b]' : 'bg-[#2c2c3e]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Milestone Marker Labels */}
        <div className="relative w-full flex justify-between text-[10px] font-mono text-[#8b8ba0] pt-1">
          <span className="text-[#8b8ba0]">0% (Start)</span>
          <span className={`${progressPercentage >= 25 ? 'text-amber-400 font-bold' : ''}`}>25%</span>
          <span className={`${progressPercentage >= 50 ? 'text-amber-400 font-bold' : ''}`}>50%</span>
          <span className={`${progressPercentage >= 75 ? 'text-amber-400 font-bold' : ''}`}>75%</span>
          <span className={`${progressPercentage >= 100 ? 'text-pink-400 font-bold' : ''}`}>100% (Master)</span>
        </div>
      </div>

      {/* Milestone Cards Grid (25%, 50%, 75%, 100%) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {MILESTONES.map((milestone) => {
          const isUnlocked = progressPercentage >= milestone.percentage;
          const isNext = !isUnlocked && nextMilestone?.percentage === milestone.percentage;

          return (
            <div
              key={milestone.percentage}
              className={`p-4 rounded-xl border transition-all relative overflow-hidden space-y-2.5 ${
                isUnlocked
                  ? 'bg-[#12121a] border-2 shadow-lg'
                  : isNext
                  ? 'bg-[#12121a]/60 border border-amber-500/40 shadow-sm'
                  : 'bg-[#12121a]/40 border-[#2c2c3e] opacity-75'
              }`}
              style={{
                borderColor: isUnlocked ? milestone.color : undefined,
                boxShadow: isUnlocked ? `0 0 16px ${milestone.glowColor}` : undefined
              }}
            >
              {/* Milestone Level Indicator */}
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isUnlocked ? `${milestone.color}22` : '#2c2c3e44',
                    color: isUnlocked ? milestone.color : '#8b8ba0',
                    border: `1px solid ${isUnlocked ? milestone.color : '#2c2c3e'}`
                  }}
                >
                  {milestone.label}
                </span>

                {isUnlocked ? (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Unlocked</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-[#8b8ba0]">
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </span>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold font-serif text-[#f0d9b5]">{milestone.rankTitle}</h4>
                <p className="text-[10px] text-[#8b8ba0] font-serif leading-relaxed mt-0.5">
                  {milestone.description}
                </p>
              </div>

              {/* Bonus Perk */}
              <div className="pt-2 border-t border-[#2c2c3e] text-[10px] font-mono flex items-center gap-1.5">
                <Zap className={`w-3 h-3 ${isUnlocked ? 'text-amber-400' : 'text-[#8b8ba0]'}`} />
                <span className={isUnlocked ? 'text-amber-300 font-bold' : 'text-[#8b8ba0]'}>
                  {milestone.rewardBonus}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Uncrafted Recipes Quick Guidance */}
      {uncraftedRecipes.length > 0 && (
        <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono text-[#c5a059] font-bold flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Formulas Awaiting Synthesis ({uncraftedRecipes.length} remaining)</span>
            </span>
            <span className="text-[9px] text-[#8b8ba0] font-mono">Synthesize in Cauldron to Advance</span>
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
            {uncraftedRecipes.slice(0, 12).map((recipe) => (
              <button
                key={recipe.id}
                id={`progress-recipe-btn-${recipe.id}`}
                onClick={() => {
                  sounds.playClick();
                  if (onNavigateToRecipe) {
                    onNavigateToRecipe(recipe.id);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1a1a2e] hover:bg-[#c5a05922] border border-[#2c2c3e] hover:border-[#c5a059] text-xs font-serif text-[#f0d9b5] transition group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="group-hover:text-[#c5a059]">{recipe.name}</span>
                <span className="text-[9px] text-[#8b8ba0] font-mono">E-{recipe.targetELevel}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* LEVEL-UP MILESTONE CELEBRATION MODAL / POPUP OVERLAY */}
      {showConfetti && activeCelebration && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative max-w-md w-full p-6 rounded-2xl bg-gradient-to-b from-[#1e1e33] to-[#12121a] border-2 border-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.5)] text-center space-y-4 animate-bounce-short">
            {/* Shimmering Halo */}
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 p-1 shadow-[0_0_30px_rgba(245,158,11,0.8)] flex items-center justify-center animate-pulse">
              <div className="w-full h-full rounded-full bg-[#12121a] flex items-center justify-center">
                <Trophy className="w-10 h-10 text-amber-400 animate-spin-slow" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 font-mono text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Alchemical Milestone Reached!</span>
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#f0d9b5] uppercase tracking-wider">
                {activeCelebration.percentage}% Compendium Mastery
              </h2>
              <p className="text-amber-400 font-serif font-bold text-sm">
                Rank Promoted: {activeCelebration.rankTitle}
              </p>
            </div>

            <p className="text-xs text-[#e0e0e0] font-serif leading-relaxed px-4">
              {activeCelebration.description}
            </p>

            <div className="p-3 rounded-xl bg-[#12121a] border border-amber-400/50 space-y-1">
              <span className="text-[10px] uppercase font-mono text-amber-400 font-bold">Unlocked Perk</span>
              <div className="text-xs font-mono font-bold text-amber-200">
                {activeCelebration.rewardBonus}
              </div>
            </div>

            <button
              id="close-milestone-modal-btn"
              onClick={() => {
                sounds.playClick();
                setShowConfetti(false);
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-[#c5a059] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#12121a] font-serif font-bold text-xs uppercase tracking-wider shadow-lg transition"
            >
              Continue Alchemical Research
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
