import { useState } from 'react';
import { BESTIARY } from '../data/gameData';
import { BestiaryEntry, ElementType } from '../types';
import { sounds } from '../utils/soundEffects';
import {
  Skull,
  Search,
  Shield,
  Zap,
  Flame,
  Droplets,
  Wind,
  Sun,
  Moon,
  Sparkles,
  Swords,
  Target
} from 'lucide-react';

export function BestiaryCompendium() {
  const [selectedMonster, setSelectedMonster] = useState<BestiaryEntry>(BESTIARY[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Puni', 'Beast', 'Dragon', 'Machine', 'Boss'];

  const filteredMonsters = BESTIARY.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.japaneseName.includes(searchQuery) ||
      m.locations.some(loc => loc.toLowerCase().includes(searchQuery.toLowerCase())) ||
      m.dropItems.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getElementBadgeColor = (el: ElementType) => {
    switch (el) {
      case 'Fire': return 'bg-red-950 text-red-300 border-red-800';
      case 'Water': return 'bg-blue-950 text-blue-300 border-blue-800';
      case 'Wind': return 'bg-emerald-950 text-emerald-300 border-emerald-800';
      case 'Earth': return 'bg-amber-950 text-amber-300 border-amber-800';
      case 'Lightning': return 'bg-yellow-950 text-yellow-300 border-yellow-800';
      case 'Light': return 'bg-yellow-900/50 text-yellow-200 border-yellow-500';
      case 'Dark': return 'bg-purple-950 text-purple-300 border-purple-800';
      default: return 'bg-slate-900 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Skull className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Al-Revis Bestiary &amp; Monster Compendium
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Field Taxonomy
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Examine elemental vulnerabilities, drop tables, and combat tactics for wild creatures and boss guardians roaming Al-Revis territories.
          </p>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8b8ba0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="bestiary-search-input"
            type="text"
            placeholder="Search monsters, drops, or habitats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1a1a2e] border border-[#2c2c3e] text-xs text-[#f0d9b5] rounded-xl focus:border-[#c5a059] focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`bestiary-cat-${cat.toLowerCase()}`}
              onClick={() => {
                sounds.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider whitespace-nowrap transition border ${
                selectedCategory === cat
                  ? 'bg-[#c5a059] text-[#12121a] border-[#c5a059] font-bold shadow-md'
                  : 'bg-[#1a1a2e] border-[#2c2c3e] text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Monster List (Left) vs Dossier (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: List */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
          {filteredMonsters.map((monster) => {
            const isSelected = selectedMonster.id === monster.id;
            return (
              <button
                key={monster.id}
                id={`monster-entry-${monster.id}`}
                onClick={() => {
                  sounds.playClick();
                  setSelectedMonster(monster);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all space-y-2 ${
                  isSelected
                    ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)]'
                    : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider">
                      {monster.name}
                    </span>
                    <span className="text-[10px] text-[#8b8ba0] font-serif italic">
                      ({monster.japaneseName})
                    </span>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${getElementBadgeColor(monster.element)}`}>
                    {monster.element}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#8b8ba0]">
                  <span>Category: <strong className="text-[#f0d9b5]">{monster.category}</strong></span>
                  <span className="font-mono text-red-400">HP: {monster.hp.toLocaleString()}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Monster Dossier */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a05944] shadow-2xl space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#c5a05933]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                  {selectedMonster.category} Class &bull; {selectedMonster.japaneseName}
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-0.5">
                  {selectedMonster.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded bg-red-950/80 text-red-300 border border-red-800 font-mono font-bold">
                  Max HP: {selectedMonster.hp.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-[#e0e0e0] leading-relaxed font-serif bg-[#12121a] p-4 rounded-xl border border-[#c5a05922]">
              {selectedMonster.description}
            </p>

            {/* Elemental Affinities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Weaknesses */}
              <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-red-400 font-serif flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-red-400" />
                  <span>Elemental Weaknesses:</span>
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedMonster.weakness.map((elem, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] px-2.5 py-0.5 rounded border font-mono ${getElementBadgeColor(elem)}`}
                    >
                      ✦ {elem} (150% DMG)
                    </span>
                  ))}
                </div>
              </div>

              {/* Resistances */}
              <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 font-serif flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-blue-400" />
                  <span>Elemental Resistances:</span>
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedMonster.resistance.map((elem, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2.5 py-0.5 rounded bg-[#1a1a2e] text-[#8b8ba0] border border-[#2c2c3e] font-mono"
                    >
                      🛡 {elem} (Resist)
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Harvest & Drops */}
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Spoils of Victory &amp; Steal Items:</span>
              </span>
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
                <div className="text-[#8b8ba0]">
                  <strong>Defeat Drops:</strong>{' '}
                  <span className="text-[#f0d9b5]">{selectedMonster.dropItems.join(', ')}</span>
                </div>
                <div className="text-[#8b8ba0] w-full">
                  <strong>Steal Target:</strong>{' '}
                  <span className="text-[#c5a059]">{selectedMonster.stealItem}</span>
                </div>
                <div className="text-[#8b8ba0] w-full">
                  <strong>Habitats:</strong>{' '}
                  <span className="text-[#e0e0e0]">{selectedMonster.locations.join(' &bull; ')}</span>
                </div>
              </div>
            </div>

            {/* Tactical Advice */}
            <div className="p-4 rounded-xl bg-[#c5a05915] border border-[#c5a05944] space-y-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Al-Revis Tactical Advisory:</span>
              </span>
              <p className="text-xs text-[#f0d9b5] font-serif leading-relaxed">
                {selectedMonster.tactics}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
