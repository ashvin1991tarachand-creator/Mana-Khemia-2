import { useState } from 'react';
import { ShieldCheck, Sparkles, Swords, Zap, Heart, Shield, Star, BookOpen, Quote, Image as ImageIcon, Building2, MessageSquare, Compass, Award, ExternalLink } from 'lucide-react';
import { CharacterProfile, StoryRoute } from '../types';
import { CHARACTERS } from '../data/gameData';
import { sounds } from '../utils/soundEffects';
import razeArtImg from '../assets/images/mk2_raze_art_1786772722147.jpg';
import ulrikaArtImg from '../assets/images/mk2_ulrika_art_1786772734274.jpg';
import nelkeRazePortraitImg from '../assets/images/nelke_raze_portrait_1786773165715.jpg';
import nelkeUlrikaPortraitImg from '../assets/images/nelke_ulrika_portrait_1786773152540.jpg';

interface DualProtagonistsProps {
  currentRoute: StoryRoute;
  setCurrentRoute: (route: StoryRoute) => void;
  onNavigateTab?: (tab: string) => void;
}

export function DualProtagonists({
  currentRoute,
  setCurrentRoute,
  onNavigateTab
}: DualProtagonistsProps) {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterProfile>(
    CHARACTERS.find(c => c.route === currentRoute) || CHARACTERS[0]
  );
  const [dossierMode, setDossierMode] = useState<'al-revis' | 'nelke'>('al-revis');
  const [selectedEventIndex, setSelectedEventIndex] = useState<number>(0);

  const filteredCharacters = CHARACTERS.filter(c => c.route === currentRoute);

  const handleRouteToggle = (route: StoryRoute) => {
    sounds.playClick();
    setCurrentRoute(route);
    const newDefault = CHARACTERS.find(c => c.route === route);
    if (newDefault) setSelectedCharacter(newDefault);
  };

  const isRaze = selectedCharacter.id === 'raze';
  const isUlrika = selectedCharacter.id === 'ulrika';
  const hasNelkeProfile = !!selectedCharacter.nelkeProfile;

  const currentPortrait = dossierMode === 'nelke' && (isRaze || isUlrika)
    ? (isRaze ? nelkeRazePortraitImg : nelkeUlrikaPortraitImg)
    : (isRaze ? razeArtImg : isUlrika ? ulrikaArtImg : null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Route Selector Hero Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                Al-Revis Dual Chronicle Selection
              </span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-1">
              Dual Protagonist Narrative Matrix
            </h2>
            <p className="text-xs text-[#8b8ba0] max-w-2xl mt-1 font-serif">
              Experience the Fall of Alchemy through two contrasting perspectives at Al-Revis Academy: the martial, council-oriented <strong className="text-[#f0d9b5]">Raze Route</strong> or the whimsical, atelier-centric <strong className="text-[#f0d9b5]">Ulrika Route</strong>, plus crossover dossiers from <strong className="text-amber-400">Nelke &amp; the Legendary Alchemists</strong>.
            </p>
          </div>

          <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944] self-start sm:self-auto">
            <button
              id="dual-route-raze"
              onClick={() => handleRouteToggle('Raze')}
              className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-bold transition flex items-center gap-2 ${
                currentRoute === 'Raze'
                  ? 'bg-[#c5a059] text-[#12121a] shadow-md shadow-[#c5a059]/20'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Raze's Path</span>
            </button>
            <button
              id="dual-route-ulrika"
              onClick={() => handleRouteToggle('Ulrika')}
              className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-bold transition flex items-center gap-2 ${
                currentRoute === 'Ulrika'
                  ? 'bg-[#c5a059] text-[#12121a] shadow-md shadow-[#c5a059]/20'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Ulrika's Path</span>
            </button>
          </div>
        </div>

        {/* Route Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#c5a05933]">
          <div className={`p-4 rounded-xl border transition ${
            currentRoute === 'Raze' ? 'bg-[#c5a05915] border-[#c5a059]' : 'bg-[#12121a]/60 border-[#2c2c3e] opacity-60'
          }`}>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#c5a059] flex items-center gap-2 font-serif">
              <ShieldCheck className="w-4 h-4" />
              <span>Razeluxe's Route: Student Council &amp; Martial Alchemy</span>
            </h4>
            <p className="text-xs text-[#8b8ba0] mt-1">
              Focuses on discipline, Dion's ancient Light Mana mystery, martial fencers, claw fighters, and protecting the Academy from internal corruption.
            </p>
          </div>

          <div className={`p-4 rounded-xl border transition ${
            currentRoute === 'Ulrika' ? 'bg-[#c5a05915] border-[#c5a059]' : 'bg-[#12121a]/60 border-[#2c2c3e] opacity-60'
          }`}>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#c5a059] flex items-center gap-2 font-serif">
              <Sparkles className="w-4 h-4" />
              <span>Ulrika's Route: Atelier Workshop &amp; The Mana of Life</span>
            </h4>
            <p className="text-xs text-[#8b8ba0] mt-1">
              Focuses on heartwarming atelier camaraderie, raising baby Mana Uryu, dark witchcraft study with Chloe, and gourmet culinary fairy alchemy with Pepperoni.
            </p>
          </div>
        </div>
      </div>

      {/* Main Party Grid & Character Inspection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Party Member Selector Cards */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
            {currentRoute} Route Party Roster
          </h3>

          <div className="space-y-2.5">
            {filteredCharacters.map(char => {
              const isSelected = selectedCharacter.id === char.id;
              const charImg = char.id === 'raze' ? razeArtImg : char.id === 'ulrika' ? ulrikaArtImg : null;
              return (
                <button
                  key={char.id}
                  id={`char-card-${char.id}`}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCharacter(char);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-[1.02]'
                      : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full border-2 border-[#c5a059] overflow-hidden bg-[#c5a05922] flex items-center justify-center text-[#c5a059] font-serif font-bold text-lg shadow-md flex-shrink-0">
                    {charImg ? (
                      <img src={charImg} alt={char.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    ) : (
                      char.name[0]
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#f0d9b5] truncate uppercase tracking-wide">
                        {char.fullName}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933] font-mono">
                        {char.role.split('/')[0]}
                      </span>
                    </div>
                    <span className="text-xs text-[#8b8ba0] block truncate">
                      {char.title}
                    </span>
                    <span className="text-[10px] text-[#c5a059] font-mono block mt-0.5 font-bold">
                      Partner: {char.manaPartner}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Character Detailed Dossier Panel */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-6">
            {/* Header info & Dossier Mode Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#c5a05933]">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl border-2 border-[#c5a059] overflow-hidden bg-[#c5a05922] flex items-center justify-center text-[#c5a059] font-serif font-bold text-2xl shadow-xl flex-shrink-0 relative group">
                  {currentPortrait ? (
                    <img src={currentPortrait} alt={selectedCharacter.name} referrerPolicy="no-referrer" className="w-full h-full object-cover transition duration-300 group-hover:scale-105" />
                  ) : (
                    selectedCharacter.name[0]
                  )}
                  {dossierMode === 'nelke' && (
                    <span className="absolute bottom-0 inset-x-0 bg-amber-500/90 text-[#12121a] text-[8px] font-mono font-bold text-center py-0.5 uppercase">
                      Nelke 3D
                    </span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                      {selectedCharacter.fullName}
                    </h3>
                    {hasNelkeProfile && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-amber-500/20 border border-amber-400/50 text-amber-300 font-bold">
                        Nelke Guest
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#c5a059] font-mono font-bold">
                    {dossierMode === 'nelke' && selectedCharacter.nelkeProfile
                      ? selectedCharacter.nelkeProfile.townTitle
                      : selectedCharacter.title}
                  </p>
                  <span className="text-xs text-[#8b8ba0] mt-0.5 block">
                    Weapon: <strong className="text-[#f0d9b5]">{selectedCharacter.weapon}</strong> &bull; Partner: <strong className="text-[#c5a059]">{selectedCharacter.manaPartner}</strong>
                  </span>
                </div>
              </div>

              {/* Toggle: Al-Revis vs Nelke Crossover Dossier */}
              {hasNelkeProfile && (
                <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944] self-start sm:self-auto">
                  <button
                    id="dossier-mode-mk2"
                    onClick={() => {
                      sounds.playClick();
                      setDossierMode('al-revis');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition ${
                      dossierMode === 'al-revis'
                        ? 'bg-[#c5a059] text-[#12121a] font-bold shadow'
                        : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                    }`}
                  >
                    Mana Khemia 2
                  </button>
                  <button
                    id="dossier-mode-nelke"
                    onClick={() => {
                      sounds.playClick();
                      setDossierMode('nelke');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition flex items-center gap-1.5 ${
                      dossierMode === 'nelke'
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-[#12121a] font-bold shadow'
                        : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Nelke Crossover</span>
                  </button>
                </div>
              )}
            </div>

            {/* IF DOSSIER MODE: NELKE CROSSOVER */}
            {dossierMode === 'nelke' && selectedCharacter.nelkeProfile ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Nelke Overview Card */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-[#12121a] to-[#1c1c2e] border-2 border-amber-500/40 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-2.5">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-amber-400" />
                      <span className="text-xs uppercase tracking-wider font-bold text-amber-300 font-serif">
                        Nelke &amp; the Legendary Alchemists &bull; Westwald Dossier
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[#f0d9b5]">
                      CV: <strong className="text-amber-300">{selectedCharacter.nelkeProfile.japaneseVA}</strong>
                    </span>
                  </div>

                  <p className="text-xs text-[#e0e0e0] font-serif leading-relaxed">
                    {selectedCharacter.nelkeProfile.crossoverLore}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-2.5 rounded-lg bg-[#00000044] border border-amber-500/20 text-xs">
                      <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block">
                        Town Development Specialty:
                      </span>
                      <span className="text-[#f0d9b5] font-serif mt-0.5 block">
                        {selectedCharacter.nelkeProfile.westwaldSpecialty}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#00000044] border border-amber-500/20 text-xs">
                      <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block">
                        Frontier Expedition Role:
                      </span>
                      <span className="text-[#f0d9b5] font-serif mt-0.5 block">
                        {selectedCharacter.nelkeProfile.investigationRole}
                      </span>
                    </div>
                  </div>

                  {/* Assigned Westwald Facilities */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold">
                      Westwald Recommended Facility Assignments:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCharacter.nelkeProfile.assignedFacilities.map((fac, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono">
                          🏛️ {fac}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Nelke In-Game Battle Skills */}
                <div className="space-y-2.5">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-amber-400" />
                    <span>Nelke &amp; the Legendary Alchemists Battle Skills</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedCharacter.nelkeProfile.nelkeBattleSkills.map((bskill, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#12121a] border border-amber-500/30 space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#f0d9b5] font-serif">{bskill.name}</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                            {bskill.type}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#8b8ba0] font-serif italic">
                          {bskill.japaneseName}
                        </div>
                        <p className="text-[11px] text-[#c0c0d0] font-serif pt-1">
                          {bskill.effect}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cross-Series Relationship Matrix */}
                <div className="space-y-2.5">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Cross-Series Interaction Archive (Atelier 20th Anniversary)</span>
                  </h4>
                  <div className="space-y-2">
                    {selectedCharacter.nelkeProfile.crossSeriesInteractions.map((inter, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#12121a] border border-[#2c2c3e] hover:border-amber-500/40 transition text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#f0d9b5] font-serif text-sm">
                            {inter.characterName}
                          </span>
                          <span className="text-[10px] font-mono text-amber-300 bg-[#00000066] px-2 py-0.5 rounded border border-amber-500/20">
                            {inter.series}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8b8ba0] font-serif leading-relaxed">
                          {inter.interactionSummary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Westwald Event Dialogue Viewer */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                      <span>Westwald Town Event Scripts &amp; Cutscenes</span>
                    </h4>
                    <div className="flex items-center gap-1">
                      {selectedCharacter.nelkeProfile.westwaldEventDialogues.map((evt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            sounds.playClick();
                            setSelectedEventIndex(idx);
                          }}
                          className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                            selectedEventIndex === idx
                              ? 'bg-amber-500 text-[#12121a] font-bold'
                              : 'bg-[#12121a] text-[#8b8ba0] hover:text-[#f0d9b5]'
                          }`}
                        >
                          Event {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedCharacter.nelkeProfile.westwaldEventDialogues[selectedEventIndex] && (
                    <div className="p-4 rounded-xl bg-[#12121a] border border-amber-500/30 space-y-3">
                      <div>
                        <h5 className="font-bold text-sm text-[#f0d9b5] font-serif">
                          {selectedCharacter.nelkeProfile.westwaldEventDialogues[selectedEventIndex].title}
                        </h5>
                        <p className="text-[10px] text-amber-300 font-mono italic mt-0.5">
                          Scene: {selectedCharacter.nelkeProfile.westwaldEventDialogues[selectedEventIndex].sceneContext}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-[#2c2c3e]">
                        {selectedCharacter.nelkeProfile.westwaldEventDialogues[selectedEventIndex].lines.map((line, idx) => (
                          <div key={idx} className="text-xs font-serif leading-relaxed flex items-start gap-2">
                            <span className={`font-bold font-mono text-[11px] whitespace-nowrap min-w-[70px] ${
                              line.speaker === selectedCharacter.name
                                ? 'text-amber-400'
                                : 'text-blue-300'
                            }`}>
                              {line.speaker}:
                            </span>
                            <span className="text-[#e0e0e0]">&ldquo;{line.text}&rdquo;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* IF DOSSIER MODE: ORIGINAL MANA KHEMIA 2 */
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Base Combat Parameters */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                    Al-Revis Base Battle Ratings
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] text-xs">
                      <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider block">Health (HP)</span>
                      <span className="text-base font-bold font-mono text-[#f0d9b5]">{selectedCharacter.stats.hp}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] text-xs">
                      <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider block">Mana (SP)</span>
                      <span className="text-base font-bold font-mono text-sky-400">{selectedCharacter.stats.sp}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] text-xs">
                      <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider block">Physical ATK</span>
                      <span className="text-base font-bold font-mono text-[#c5a059]">{selectedCharacter.stats.atk}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05933] text-xs">
                      <span className="text-[#8b8ba0] uppercase text-[10px] tracking-wider block">Magic Power</span>
                      <span className="text-base font-bold font-mono text-purple-300">{selectedCharacter.stats.mag}</span>
                    </div>
                  </div>
                </div>

                {/* Biography & Combat Style */}
                <div className="space-y-2 text-xs text-[#8b8ba0]">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                    Student Background &amp; Lore
                  </h4>
                  <p className="leading-relaxed bg-[#12121a] p-4 rounded-xl border border-[#c5a05922] text-[#e0e0e0]">
                    {selectedCharacter.description}
                  </p>
                  <p className="text-[#8b8ba0] italic">
                    <strong className="text-[#f0d9b5]">Combat Style:</strong> {selectedCharacter.combatStyle}
                  </p>
                </div>

                {/* Signature Quotes */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5" />
                    <span>Memorable Voice Lines</span>
                  </h4>
                  <div className="space-y-1.5">
                    {selectedCharacter.quotes.map((quote, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-[#12121a] border border-[#c5a05933] text-xs text-[#f0d9b5] font-serif italic">
                        &ldquo;{quote}&rdquo;
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fan Fiction & Side Episode Banner */}
                {onNavigateTab && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-[#12121a] via-[#211a2f] to-[#12121a] border-2 border-[#c5a05944] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-amber-400" />
                        <span className="font-serif font-bold text-xs text-[#f0d9b5] uppercase tracking-wider">
                          {selectedCharacter.name}&apos;s Fanfiction Episodes &amp; Story Theater
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8b8ba0] font-serif">
                        Read community-authored romantic side stories, late-night workshop chaos, and post-graduation epilogues.
                      </p>
                    </div>
                    <button
                      id="view-char-fanfic-btn"
                      onClick={() => {
                        sounds.playClick();
                        onNavigateTab('fanfiction');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#c5a059] hover:bg-[#d6b16a] text-[#12121a] font-mono text-xs font-bold uppercase tracking-wider transition whitespace-nowrap self-start sm:self-auto shadow"
                    >
                      Open Story Theater &rarr;
                    </button>
                  </div>
                )}

                {/* Combat Skill Showcase */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                    Combat Skill Arsenal &amp; Intimate Burst Finishers
                  </h4>
                  <div className="space-y-2">
                    {selectedCharacter.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                          skill.type === 'Finisher'
                            ? 'bg-[#c5a05922] border-[#c5a059] text-[#f0d9b5]'
                            : 'bg-[#12121a] border-[#2c2c3e] text-[#e0e0e0]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#f0d9b5]">
                              {skill.name}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#00000066] border border-[#c5a05933] font-mono text-[#c5a059]">
                              {skill.type}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#00000066] border border-[#c5a05933] font-mono text-[#8b8ba0]">
                              {skill.element}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#8b8ba0] mt-1">
                            {skill.description}
                          </p>
                        </div>

                        {skill.spCost > 0 && (
                          <span className="text-xs font-mono font-bold text-sky-400 whitespace-nowrap self-start sm:self-auto">
                            {skill.spCost} SP
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
