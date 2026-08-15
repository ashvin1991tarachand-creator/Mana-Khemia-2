import { useState } from 'react';
import { Sparkles, Shield, Zap, Heart, Activity, CheckCircle2, Lock, ArrowUpRight, Flame } from 'lucide-react';
import { GrowBookNode, CharacterProfile } from '../types';
import { CHARACTERS, INITIAL_GROWBOOK_NODES, RECIPES } from '../data/gameData';
import { sounds } from '../utils/soundEffects';

interface GrowBookMatrixProps {
  synthesizedRecipeIds: Set<string>;
  onNavigateToRecipe?: (recipeId: string) => void;
}

export function GrowBookMatrix({
  synthesizedRecipeIds,
  onNavigateToRecipe
}: GrowBookMatrixProps) {
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>('raze');
  const [activeNode, setActiveNode] = useState<GrowBookNode | null>(null);

  const character = CHARACTERS.find(c => c.id === selectedCharacterId) || CHARACTERS[0];
  const nodes = INITIAL_GROWBOOK_NODES[selectedCharacterId] || INITIAL_GROWBOOK_NODES['raze'];

  // Calculate unlocked nodes
  const nodesWithStatus = nodes.map(node => {
    const isSynthesized = synthesizedRecipeIds.has(node.recipeId) || node.isUnlocked;
    return {
      ...node,
      isUnlocked: isSynthesized
    };
  });

  const unlockedCount = nodesWithStatus.filter(n => n.isUnlocked).length;
  const completionPercentage = Math.round((unlockedCount / nodesWithStatus.length) * 100);

  // Sum up stat bonuses
  const totalStatsGained = nodesWithStatus.reduce((acc, node) => {
    if (node.isUnlocked) {
      acc[node.statBonus.stat] = (acc[node.statBonus.stat] || 0) + node.statBonus.value;
    }
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Sparkles className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Grow Book Constellation Matrix
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Level-Free Growth
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Characters in Mana Khemia 2 do not gain standard RPG levels. Instead, crafting new items in the workshop unlocks slots in their individual <strong className="text-[#f0d9b5]">Grow Book</strong>, permanently boosting their parameters and unlocking signature battle arts!
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05944] text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#8b8ba0] block">Completion Matrix</span>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-24 h-2 bg-[#1a1a2e] rounded-full overflow-hidden border border-[#c5a05933]">
                <div
                  className="h-full bg-gradient-to-r from-[#c5a059] to-[#f0d9b5] transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <span className="text-sm font-bold font-mono text-[#c5a059]">
                {completionPercentage}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Character Tab Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {CHARACTERS.map(c => {
          const isSelected = selectedCharacterId === c.id;
          return (
            <button
              key={c.id}
              id={`growbook-char-${c.id}`}
              onClick={() => {
                sounds.playClick();
                setSelectedCharacterId(c.id);
                setActiveNode(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all border ${
                isSelected
                  ? 'bg-[#c5a059] border-[#c5a059] text-[#12121a] font-bold shadow-[0_0_12px_rgba(197,160,89,0.3)]'
                  : 'bg-[#1a1a2e] border-[#c5a05933] text-[#8b8ba0] hover:text-[#f0d9b5] hover:bg-[#2c2c3e]'
              }`}
            >
              <div className={`w-2.5 h-2.5 rounded-full ${c.route === 'Raze' ? 'bg-sky-400' : 'bg-amber-400'}`} />
              <span>{c.fullName}</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                isSelected ? 'bg-[#12121a] text-[#c5a059]' : 'bg-[#12121a] text-[#8b8ba0]'
              }`}>
                {c.route}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Layout: Interactive Grow Book Constellation Map & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Node Grid Canvas */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl relative min-h-[480px] flex flex-col justify-between overflow-hidden">
          {/* Constellation Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#c5a05922_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

          {/* Character Header Info */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full border-2 border-[#c5a059] bg-[#c5a05922] p-0.5 flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.3)]">
                <span className="font-serif font-bold text-[#c5a059] text-base">
                  {character.name[0]}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                  {character.fullName}
                </h3>
                <span className="text-xs text-[#c5a059] font-mono">
                  Partner: {character.manaPartner} &bull; {character.weapon}
                </span>
              </div>
            </div>

            {/* Quick Stat Summary Pills */}
            <div className="hidden sm:flex items-center gap-2">
              {Object.entries(totalStatsGained).map(([stat, val]) => (
                <span
                  key={stat}
                  className="px-2.5 py-1 rounded bg-[#12121a] border border-[#c5a05944] text-[10px] font-mono font-bold text-[#f0d9b5]"
                >
                  +{val} {stat}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Node Matrix Display */}
          <div className="relative z-10 py-8 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-5 max-w-lg w-full">
              {nodesWithStatus.map((node) => {
                const isSelected = activeNode?.id === node.id;
                return (
                  <button
                    key={node.id}
                    id={`growbook-node-${node.id}`}
                    onClick={() => {
                      sounds.playClick();
                      setActiveNode(node);
                    }}
                    className={`relative p-4 rounded-xl border transition-all transform hover:scale-105 flex flex-col items-center justify-center text-center space-y-2 group ${
                      node.isUnlocked
                        ? isSelected
                          ? 'bg-[#c5a05933] border-2 border-[#c5a059] shadow-[0_0_20px_rgba(197,160,89,0.4)]'
                          : 'bg-[#12121a] border border-[#c5a059] hover:border-[#f0d9b5]'
                        : 'bg-[#12121a]/60 border border-[#2c2c3e] opacity-50 hover:opacity-80'
                    }`}
                  >
                    {/* Element & Status Badge */}
                    <div className="flex items-center justify-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-md border ${
                          node.isUnlocked
                            ? 'bg-[#c5a059] border-[#f0d9b5] text-[#12121a]'
                            : 'bg-[#2c2c3e] border-[#c5a05933] text-[#8b8ba0]'
                        }`}
                      >
                        {node.isUnlocked ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-[#f0d9b5] block truncate max-w-[120px] uppercase tracking-wide">
                        {node.recipeName}
                      </span>
                      <span className="text-[10px] font-mono text-[#c5a059] block font-bold mt-0.5">
                        +{node.statBonus.value} {node.statBonus.stat}
                      </span>
                    </div>

                    {node.skillName && (
                      <span className="text-[9px] px-2 py-0.5 rounded bg-[#00000066] border border-[#c5a05944] text-[#f0d9b5] truncate max-w-[110px] uppercase font-mono">
                        ★ {node.skillName}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 text-xs text-[#8b8ba0] text-center font-serif">
            Select any node on the constellation to inspect recipe links and combat arts.
          </div>
        </div>

        {/* Right: Selected Node Details Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Node Details &amp; Requirements
            </h4>

            {activeNode ? (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-mono font-bold ${
                      activeNode.isUnlocked
                        ? 'bg-[#c5a05922] text-[#c5a059] border border-[#c5a059]'
                        : 'bg-rose-950/60 text-rose-300 border border-rose-800'
                    }`}>
                      {activeNode.isUnlocked ? 'Unlocked & Active' : 'Locked (Requires Synthesis)'}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#12121a] text-[#8b8ba0] border border-[#c5a05933] font-mono">
                      {activeNode.element}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-2">
                    {activeNode.recipeName}
                  </h3>
                </div>

                {/* Stat Boost */}
                <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#8b8ba0] block">Parameter Bonus</span>
                  <div className="text-base font-bold font-mono text-[#c5a059] flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#c5a059]" />
                    <span>+{activeNode.statBonus.value} {activeNode.statBonus.stat} to {character.name}</span>
                  </div>
                </div>

                {/* Skill Unlock if applicable */}
                {activeNode.skillName && (
                  <div className="p-3.5 rounded-xl bg-[#2c2c3e] border border-[#c5a05944] space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#c5a059] uppercase tracking-wider text-[11px]">
                        {activeNode.skillType} Battle Art: {activeNode.skillName}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8b8ba0] mt-1">
                      {activeNode.skillDescription}
                    </p>
                  </div>
                )}

                {/* Action Button */}
                {!activeNode.isUnlocked && onNavigateToRecipe && (
                  <button
                    id="goto-workshop-synth-btn"
                    onClick={() => {
                      sounds.playClick();
                      onNavigateToRecipe(activeNode.recipeId);
                    }}
                    className="w-full py-3 px-4 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition hover:brightness-110"
                  >
                    <span>Synthesize in Workshop</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-[#8b8ba0] space-y-2">
                <Sparkles className="w-8 h-8 mx-auto text-[#c5a059]" />
                <p className="text-xs font-serif">Select any node on the constellation to inspect its full attributes.</p>
              </div>
            )}
          </div>

          {/* Grow Book Lore Box */}
          <div className="p-4 rounded-2xl bg-[#12121a] border border-[#c5a05944] text-xs text-[#8b8ba0] space-y-2">
            <h5 className="font-serif font-bold text-[#c5a059] uppercase tracking-wider text-[11px]">
              Al-Revis Academy Principle:
            </h5>
            <p className="text-[11px] leading-relaxed italic text-[#8b8ba0]">
              &quot;An alchemist&apos;s physical prowess and magical depth grow in lockstep with the artifacts they create. By understanding the composition of matter, one expands the spirit.&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
