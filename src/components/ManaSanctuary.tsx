import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Sparkles, Feather, Moon, Sun, Droplets, Wind, HelpCircle, CheckCircle2, RotateCcw, Building2, Cookie, Heart, Volume2, ShieldCheck, Swords, Star, MessageSquare } from 'lucide-react';
import { ManaSpirit } from '../types';
import { MANA_SPIRITS, MANA_QUIZ_QUESTIONS } from '../data/gameData';
import { sounds } from '../utils/soundEffects';
import nelkeUryuPortraitImg from '../assets/images/nelke_uryu_portrait_1786773377764.jpg';
import nelkeUryuEventCgImg from '../assets/images/nelke_uryu_event_cg_1786773393755.jpg';

export function ManaSanctuary() {
  const [selectedSpirit, setSelectedSpirit] = useState<ManaSpirit>(
    MANA_SPIRITS.find(s => s.id === 'uryu') || MANA_SPIRITS[0]
  );
  const [spiritViewMode, setSpiritViewMode] = useState<'mk2' | 'nelke'>('nelke');
  const [uryuHappiness, setUryuHappiness] = useState<number>(85);
  const [activeVoiceCry, setActiveVoiceCry] = useState<string | null>(null);
  const [lastFedSnack, setLastFedSnack] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResultSpirit, setQuizResultSpirit] = useState<ManaSpirit | null>(null);

  const handleFeedSnack = (snack: string) => {
    sounds.playSynthesisSuccess(true);
    setLastFedSnack(snack);
    setUryuHappiness(prev => Math.min(100, prev + 5));
    setActiveVoiceCry(`“Kyuu-kyuu~! Uryuu-u! ❤️ (Loved the ${snack}!)”`);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 }
    });
  };

  const handlePlayVoice = (cry: string) => {
    sounds.playLevelUp();
    setActiveVoiceCry(cry);
  };

  const handleSelectQuizOption = (questionId: number, spiritId: string) => {
    sounds.playClick();
    const updated = { ...quizAnswers, [questionId]: spiritId };
    setQuizAnswers(updated);

    // If all questions answered, calculate result
    if (Object.keys(updated).length === MANA_QUIZ_QUESTIONS.length) {
      // Find mode spirit
      const counts: Record<string, number> = {};
      (Object.values(updated) as string[]).forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
      });
      let highestId = Object.keys(counts)[0];
      let maxCount = 0;
      for (const [id, count] of Object.entries(counts)) {
        if (count > maxCount) {
          maxCount = count;
          highestId = id;
        }
      }
      const matched = MANA_SPIRITS.find(s => s.id === highestId) || MANA_SPIRITS[0];
      setQuizResultSpirit(matched);
      sounds.playSynthesisSuccess(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleResetQuiz = () => {
    sounds.playClick();
    setQuizAnswers({});
    setQuizResultSpirit(null);
  };

  const isUryu = selectedSpirit.id === 'uryu';
  const hasNelke = !!selectedSpirit.nelkeData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Sparkles className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Mana Spirits Sanctuary &bull; Crossover Archives
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Primal Alchemical Entities
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Explore the sacred elemental companions of Al-Revis, and delve into full crossover data, 3D artwork, voice archives, and sweet pastry interactions from <strong className="text-amber-300">Nelke &amp; the Legendary Alchemists</strong>!
          </p>
        </div>
      </div>

      {/* Grid: Spirits Compendium & Interactive Quiz */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Mana Compendium List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Known Mana Spirits of Al-Revis
            </h3>
            {hasNelke && (
              <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944]">
                <button
                  id="spirit-mode-mk2"
                  onClick={() => {
                    sounds.playClick();
                    setSpiritViewMode('mk2');
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                    spiritViewMode === 'mk2'
                      ? 'bg-[#c5a059] text-[#12121a] font-bold shadow'
                      : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                  }`}
                >
                  Mana Khemia 2
                </button>
                <button
                  id="spirit-mode-nelke"
                  onClick={() => {
                    sounds.playClick();
                    setSpiritViewMode('nelke');
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition flex items-center gap-1 ${
                    spiritViewMode === 'nelke'
                      ? 'bg-amber-500 text-[#12121a] font-bold shadow'
                      : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                  }`}
                >
                  <Building2 className="w-3 h-3" />
                  <span>Nelke Crossover</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MANA_SPIRITS.map(spirit => {
              const isSelected = selectedSpirit.id === spirit.id;
              return (
                <button
                  key={spirit.id}
                  id={`mana-spirit-card-${spirit.id}`}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedSpirit(spirit);
                    setActiveVoiceCry(null);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.3)]'
                      : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: spirit.color }}
                      />
                      <span className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider">
                        {spirit.name}
                      </span>
                    </div>
                    {spirit.nelkeData && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono font-bold">
                        Nelke Star
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-[#c5a059] font-mono block font-bold">
                    {spirit.title}
                  </span>
                  <span className="text-[11px] text-[#8b8ba0] block">
                    Contractor: <strong className="text-[#f0d9b5]">{spirit.contractor}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Spirit Detail & Nelke Dossier */}
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-4">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#c5a05933]">
              <div className="flex items-center gap-3">
                {isUryu ? (
                  <div className="w-16 h-16 rounded-xl border-2 border-amber-400 overflow-hidden bg-amber-950/40 flex-shrink-0 shadow-lg relative group">
                    <img src={nelkeUryuPortraitImg} alt="Uryu" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                    <span className="absolute bottom-0 inset-x-0 bg-amber-500 text-[#12121a] text-[7px] font-mono font-bold text-center uppercase">
                      3D Model
                    </span>
                  </div>
                ) : (
                  <div
                    className="w-12 h-12 rounded-xl border-2 border-[#c5a059] flex items-center justify-center font-serif font-bold text-xl text-[#f0d9b5] shadow-lg flex-shrink-0"
                    style={{ backgroundColor: `${selectedSpirit.color}22` }}
                  >
                    {selectedSpirit.name[0]}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                      {selectedSpirit.name} &bull; {selectedSpirit.title}
                    </h4>
                  </div>
                  <span className="text-xs text-[#8b8ba0] block">
                    Contractor: <strong className="text-[#f0d9b5]">{selectedSpirit.contractor}</strong> &bull; Element: <strong className="text-[#c5a059]">{selectedSpirit.element}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* IF NELKE MODE ACTIVE FOR SELECTED SPIRIT */}
            {spiritViewMode === 'nelke' && selectedSpirit.nelkeData ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                {/* Voice Cast & Mascot Role */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#12121a] to-[#1e1a2e] border border-amber-500/40 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-amber-300 font-bold">
                      Westwald Role: <strong className="text-[#f0d9b5]">{selectedSpirit.nelkeData.townRole}</strong>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 font-mono text-[10px] font-bold">
                      {selectedSpirit.nelkeData.mascotRank}
                    </span>
                  </div>
                  <p className="text-xs text-[#f0d9b5] font-serif">
                    Official Cast / Voice: <strong className="text-amber-300">{selectedSpirit.nelkeData.japaneseVoice}</strong>
                  </p>
                  <p className="text-xs text-[#8b8ba0] font-serif leading-relaxed">
                    {selectedSpirit.nelkeData.townEventLore}
                  </p>
                </div>

                {/* If Uryu: Interactive Westwald Snack Feeder & Happiness Meter */}
                {isUryu && (
                  <div className="p-4 rounded-xl bg-[#12121a] border-2 border-amber-500/40 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cookie className="w-4 h-4 text-amber-400" />
                        <span className="text-xs uppercase tracking-wider font-bold text-amber-300 font-serif">
                          Uryu’s Westwald Pastry Tasting Box
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono">
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                        <span className="text-[#f0d9b5] font-bold">Happiness: {uryuHappiness}%</span>
                      </div>
                    </div>

                    {/* Happiness Bar */}
                    <div className="w-full h-2 bg-[#2c2c3e] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-rose-400 transition-all duration-500"
                        style={{ width: `${uryuHappiness}%` }}
                      />
                    </div>

                    {/* Snack buttons */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold block">
                        Feed Uryu a freshly baked Westwald pastry:
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {selectedSpirit.nelkeData.favoriteWestwaldSnacks.map((snack, idx) => (
                          <button
                            key={idx}
                            id={`feed-uryu-snack-${idx}`}
                            onClick={() => handleFeedSnack(snack)}
                            className="p-2 rounded-lg bg-[#1a1a2e] border border-amber-500/30 hover:border-amber-400 text-left transition group"
                          >
                            <span className="text-xs text-[#f0d9b5] group-hover:text-amber-300 font-serif block truncate font-medium">
                              🍰 {snack}
                            </span>
                            <span className="text-[9px] text-[#8b8ba0] font-mono block">
                              +5% Joy &bull; Mana Spark
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Voice Cries Player */}
                    <div className="pt-2 border-t border-[#2c2c3e] space-y-1.5">
                      <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1">
                        <Volume2 className="w-3 h-3 text-amber-400" />
                        <span>Play Uryu Voice Lines &amp; Squeaks (CV: Aya Hirano):</span>
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {selectedSpirit.nelkeData.voiceCries.map((cry, idx) => (
                          <button
                            key={idx}
                            id={`play-uryu-voice-${idx}`}
                            onClick={() => handlePlayVoice(cry)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#1a1a2e] border border-[#2c2c3e] hover:border-amber-400 text-left text-xs font-serif text-amber-200 transition"
                          >
                            {cry}
                          </button>
                        ))}
                      </div>
                    </div>

                    {activeVoiceCry && (
                      <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/40 text-xs text-amber-300 font-serif italic text-center animate-pulse">
                        {activeVoiceCry}
                      </div>
                    )}
                  </div>
                )}

                {/* Nelke Support Passives */}
                <div className="space-y-2">
                  <h5 className="text-xs uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-amber-400" />
                    <span>Nelke &amp; the Legendary Alchemists Support Traits</span>
                  </h5>
                  <div className="space-y-2">
                    {selectedSpirit.nelkeData.nelkeSupportPassives.map((passive, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-[#12121a] border border-amber-500/20 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#f0d9b5] font-serif">{passive.name}</span>
                          <span className="text-[10px] text-amber-400 font-serif italic">{passive.japaneseName}</span>
                        </div>
                        <p className="text-[11px] text-[#8b8ba0] font-serif leading-relaxed">
                          {passive.effect}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cross-Series Interactions */}
                <div className="space-y-2">
                  <h5 className="text-xs uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>20th Anniversary Cross-Series Interactions</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedSpirit.nelkeData.crossSeriesInteractions.map((inter, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#f0d9b5] font-serif">{inter.characterName}</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-300 font-mono">
                            {inter.series}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8b8ba0] font-serif">
                          {inter.interactionSummary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* IF MANA KHEMIA 2 CANONICAL MODE */
              <div className="space-y-3 animate-in fade-in duration-300">
                <p className="text-xs text-[#e0e0e0] leading-relaxed bg-[#12121a] p-3.5 rounded-xl border border-[#c5a05922]">
                  {selectedSpirit.lore}
                </p>

                <div className="space-y-1 pt-1">
                  <span className="text-[10px] uppercase font-bold text-[#c5a059] font-serif tracking-wider">
                    Elemental Affinity Traits:
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {selectedSpirit.affinityTraits.map((trait, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2.5 py-0.5 rounded bg-[#12121a] text-[#f0d9b5] border border-[#c5a05933] font-mono"
                      >
                        ✦ {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Mana Resonance Quiz & Crossover Spotlight */}
        <div className="lg:col-span-5 space-y-4">
          {/* Crossover Event CG Spotlight Card */}
          <div className="p-4 rounded-2xl bg-[#1a1a2e] border border-amber-500/40 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-400 font-serif flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                <span>Nelke Event Cutscene Feature</span>
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 font-mono font-bold">
                Atelier 20th Anniv.
              </span>
            </div>

            <div className="rounded-xl overflow-hidden border border-amber-500/30 aspect-video relative group">
              <img
                src={nelkeUryuEventCgImg}
                alt="Westwald Tea Party"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-xs text-[#f0d9b5] font-serif font-bold">
                  Westwald Afternoon Tea: Uryu’s Grand Pastry Feast
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#8b8ba0] font-serif leading-relaxed">
              In Westwald, Rorona, Marie, and Meruru unite to bake special alchemical sweets for baby Mana Uryu. Uryu’s joyful response raises whole-town productivity by 20%!
            </p>
          </div>

          {/* Mana Resonance Quiz */}
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                  Al-Revis Entrance Ceremony
                </span>
                <h3 className="text-base font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-0.5">
                  Mana Resonance Aptitude Test
                </h3>
              </div>
              {quizResultSpirit && (
                <button
                  id="reset-quiz-btn"
                  onClick={handleResetQuiz}
                  className="px-2.5 py-1 rounded-lg bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 transition hover:border-[#c5a059]"
                >
                  <RotateCcw className="w-3 h-3 text-[#c5a059]" />
                  <span>Retake</span>
                </button>
              )}
            </div>

            {/* Quiz Questions List */}
            <div className="space-y-3">
              {MANA_QUIZ_QUESTIONS.map(q => (
                <div key={q.id} className="p-3.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
                  <span className="text-xs font-bold text-[#f0d9b5] block uppercase tracking-wide">
                    Question {q.id}: {q.question}
                  </span>

                  <div className="grid grid-cols-1 gap-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = quizAnswers[q.id] === opt.spiritId;
                      return (
                        <button
                          key={oIdx}
                          id={`quiz-q${q.id}-opt${oIdx}`}
                          onClick={() => handleSelectQuizOption(q.id, opt.spiritId)}
                          className={`w-full text-left p-2.5 rounded-lg text-xs transition border flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#c5a05933] border-[#c5a059] text-[#f0d9b5] font-bold'
                              : 'bg-[#1a1a2e] border-[#2c2c3e] text-[#8b8ba0] hover:border-[#c5a05944] hover:text-[#f0d9b5]'
                          }`}
                        >
                          <span>{opt.text}</span>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Result Display */}
            {quizResultSpirit && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl text-center space-y-2.5 animate-in fade-in duration-300">
                <span className="text-[10px] uppercase tracking-[0.2em] font-serif text-[#c5a059] font-bold">
                  Resonance Confirmed!
                </span>

                <div className="space-y-0.5">
                  <h4 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                    Your Partner is {quizResultSpirit.name}!
                  </h4>
                  <span className="text-xs text-[#c5a059] font-mono font-bold">
                    {quizResultSpirit.title} ({quizResultSpirit.element} Element)
                  </span>
                </div>

                <p className="text-xs text-[#e0e0e0] max-w-md mx-auto font-serif">
                  {quizResultSpirit.lore}
                </p>

                <div className="pt-1">
                  <span className="text-[11px] px-3 py-0.5 rounded-full bg-[#c5a05922] text-[#f0d9b5] border border-[#c5a059] font-mono font-bold">
                    Soul Harmonic Affinity: 100%
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
