import { useState } from 'react';
import { Header } from './components/Header';
import { SynthesisWorkshop } from './components/SynthesisWorkshop';
import { GrowBookMatrix } from './components/GrowBookMatrix';
import { DualProtagonists } from './components/DualProtagonists';
import { BurstBattleSimulator } from './components/BurstBattleSimulator';
import { ManaSanctuary } from './components/ManaSanctuary';
import { AcademyCurriculum } from './components/AcademyCurriculum';
import { GrimoireConsultant } from './components/GrimoireConsultant';
import { WorldDungeons } from './components/WorldDungeons';
import { BestiaryCompendium } from './components/BestiaryCompendium';
import { SoundtrackJukebox } from './components/SoundtrackJukebox';
import { VideoCinema } from './components/VideoCinema';
import { FacultyRoster } from './components/FacultyRoster';
import { ArtGallery } from './components/ArtGallery';
import { SynthesisProgressTracker } from './components/SynthesisProgressTracker';
import { FanFictionTheater } from './components/FanFictionTheater';
import { StoryRoute, AlchemyRecipe } from './types';
import { sounds } from './utils/soundEffects';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('synthesis');
  const [currentRoute, setCurrentRoute] = useState<StoryRoute>('Raze');
  const [synthesizedRecipeIds, setSynthesizedRecipeIds] = useState<Set<string>>(
    new Set(['healing_jar', 'uni_bag', 'flame_ring'])
  );
  const [synthesisFrequency, setSynthesisFrequency] = useState<Record<string, number>>({
    healing_jar: 6,
    uni_bag: 4,
    flame_ring: 2,
    tera_bomb: 1,
    alchemic_pie: 1
  });
  const [totalCole, setTotalCole] = useState<number>(1450);

  const handleRecipeSynthesized = (recipe: AlchemyRecipe, _eLevel: number) => {
    setSynthesizedRecipeIds(prev => {
      const next = new Set(prev);
      next.add(recipe.id);
      return next;
    });
    setSynthesisFrequency(prev => ({
      ...prev,
      [recipe.id]: (prev[recipe.id] || 0) + 1
    }));
    setTotalCole(prev => prev + 250);
  };

  const handleSampleSynthesize = (recipeId: string) => {
    setSynthesizedRecipeIds(prev => {
      const next = new Set(prev);
      next.add(recipeId);
      return next;
    });
    setSynthesisFrequency(prev => ({
      ...prev,
      [recipeId]: (prev[recipeId] || 0) + 1
    }));
    setTotalCole(prev => prev + 150);
  };

  const handleAssignmentReward = (rewardCole: number) => {
    setTotalCole(prev => prev + rewardCole);
  };

  const handleEarnCole = (amount: number) => {
    setTotalCole(prev => prev + amount);
  };

  const handleNavigateToRecipe = (_recipeId: string) => {
    setActiveTab('synthesis');
  };

  return (
    <div className="min-h-screen bg-[#12121a] text-[#e0e0e0] flex flex-col font-sans selection:bg-[#c5a059] selection:text-[#12121a] border-4 sm:border-8 border-[#2c2c3e]">
      {/* Header with Navigation and Route Switcher */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRoute={currentRoute}
        setCurrentRoute={setCurrentRoute}
        unlockedRecipesCount={synthesizedRecipeIds.size}
        totalCole={totalCole}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-8 bg-[#12121a] relative">
        {/* Background Subtle Alchemical Crest watermark */}
        <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[800px] h-[800px] border-[16px] border-[#c5a059] rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-[650px] h-[650px] border-4 border-[#c5a059] rotate-45"></div>
            <div className="absolute w-[650px] h-[650px] border-4 border-[#c5a059] -rotate-12"></div>
            <div className="absolute w-[500px] h-[500px] border-2 border-dashed border-[#c5a059]"></div>
          </div>
        </div>

        <div className="relative z-10">
          {activeTab === 'synthesis' && (
            <SynthesisWorkshop
              onRecipeSynthesized={handleRecipeSynthesized}
              synthesizedRecipeIds={synthesizedRecipeIds}
              synthesisFrequency={synthesisFrequency}
              onSynthesizeSample={handleSampleSynthesize}
            />
          )}

          {activeTab === 'tracker' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              <SynthesisProgressTracker
                synthesizedRecipeIds={synthesizedRecipeIds}
                onNavigateToRecipe={handleNavigateToRecipe}
              />
            </div>
          )}

          {activeTab === 'growbook' && (
            <GrowBookMatrix
              synthesizedRecipeIds={synthesizedRecipeIds}
              onNavigateToRecipe={handleNavigateToRecipe}
            />
          )}

          {activeTab === 'characters' && (
            <DualProtagonists
              currentRoute={currentRoute}
              setCurrentRoute={setCurrentRoute}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'fanfiction' && (
            <FanFictionTheater />
          )}

          {activeTab === 'gallery' && (
            <ArtGallery
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'battle' && (
            <BurstBattleSimulator />
          )}

          {activeTab === 'dungeons' && (
            <WorldDungeons
              onEarnCole={handleEarnCole}
            />
          )}

          {activeTab === 'bestiary' && (
            <BestiaryCompendium />
          )}

          {activeTab === 'soundtrack' && (
            <SoundtrackJukebox />
          )}

          {activeTab === 'videos' && (
            <VideoCinema />
          )}

          {activeTab === 'faculty' && (
            <FacultyRoster />
          )}

          {activeTab === 'mana' && (
            <ManaSanctuary />
          )}

          {activeTab === 'academy' && (
            <AcademyCurriculum
              onAssignmentCompleted={handleAssignmentReward}
            />
          )}

          {activeTab === 'grimoire' && (
            <GrimoireConsultant />
          )}
        </div>
      </main>

      {/* JRPG Classic Bottom Command Bar */}
      <div className="h-11 bg-[#2c2c3e] border-t-2 border-[#c5a059] flex items-center px-4 sm:px-8 gap-6 sm:gap-10 text-xs overflow-x-auto select-none">
        <button
          onClick={() => { sounds.playClick(); setActiveTab('synthesis'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            ✕
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">Synthesis</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveTab('growbook'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            ○
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">Grow Book</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveTab('soundtrack'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            ♫
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">OST Jukebox</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveTab('gallery'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            ◈
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">Art &amp; CGs</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveTab('videos'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            ▶
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">Video Vault</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveTab('battle'); }}
          className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0"
        >
          <div className="w-5 h-5 bg-[#c5a059] rounded-full text-[10px] font-black text-[#12121a] flex items-center justify-center font-mono shadow-sm">
            □
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f0d9b5]">Burst Arena</span>
        </button>

        <div className="ml-auto flex items-center gap-3 text-[10px] text-[#8b8ba0] font-mono flex-shrink-0">
          <span className="hidden sm:inline tracking-wider">GUST ARCHIVES</span>
          <span className="px-2 py-0.5 rounded bg-[#12121a] border border-[#c5a05933] text-[#c5a059] font-bold">
            v2.1.0-ALREVIS
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#c5a05933] bg-[#1a1a2e] py-4 text-center text-xs text-[#8b8ba0] space-y-1">
        <p className="font-serif tracking-wider text-[#f0d9b5]">
          Mana Khemia 2: Fall of Alchemy &bull; Al-Revis Academy Digital Companion
        </p>
        <p className="text-[10px] tracking-widest uppercase text-[#8b8ba0]">
          Atelier Heritage &bull; Complete Compendium with Interactive Ether Wheel, Bestiary, OST Synthesizer &amp; Video Cinema
        </p>
      </footer>
    </div>
  );
}
