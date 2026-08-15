import { useState, useEffect, useRef, MouseEvent } from 'react';
import {
  BookOpen,
  Sparkles,
  Heart,
  Flame,
  Moon,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  CheckCircle2,
  Bookmark,
  Award,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Wand2,
  Layers,
  History,
  Star,
  Users,
  Compass,
  Smile,
  AlertCircle
} from 'lucide-react';
import { FanFictionStory, FanFictionScene, FanFictionDialogueLine, FanFictionChoice } from '../types';
import { FAN_FICTION_STORIES } from '../data/fanFictionData';
import { sounds } from '../utils/soundEffects';
import razeArtImg from '../assets/images/mk2_raze_art_1786772722147.jpg';
import ulrikaArtImg from '../assets/images/mk2_ulrika_art_1786772734274.jpg';

const EMOTION_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  happy: { bg: 'bg-amber-500/20', text: 'text-amber-300', border: 'border-amber-400/40' },
  flustered: { bg: 'bg-rose-500/20', text: 'text-rose-300', border: 'border-rose-400/40' },
  angry: { bg: 'bg-red-600/20', text: 'text-red-300', border: 'border-red-500/40' },
  smug: { bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-400/40' },
  mysterious: { bg: 'bg-indigo-500/20', text: 'text-indigo-300', border: 'border-indigo-400/40' },
  determined: { bg: 'bg-sky-500/20', text: 'text-sky-300', border: 'border-sky-400/40' },
  neutral: { bg: 'bg-slate-500/20', text: 'text-slate-300', border: 'border-slate-400/40' }
};

const SPEAKER_AVATAR_INFO: Record<string, { color: string; initial: string; portrait?: string }> = {
  'Razeluxe Meitzen': { color: '#38bdf8', initial: 'R', portrait: razeArtImg },
  'Raze': { color: '#38bdf8', initial: 'R', portrait: razeArtImg },
  'Ulrika Mulberry': { color: '#fbbf24', initial: 'U', portrait: ulrikaArtImg },
  'Ulrika': { color: '#fbbf24', initial: 'U', portrait: ulrikaArtImg },
  'Lily Levin': { color: '#60a5fa', initial: 'L' },
  'Lily': { color: '#60a5fa', initial: 'L' },
  'Chloe Hartogh': { color: '#c084fc', initial: 'C' },
  'Chloe': { color: '#c084fc', initial: 'C' },
  'Pepperoni': { color: '#34d399', initial: 'P' },
  'Etward': { color: '#fb923c', initial: 'E' },
  'Yun': { color: '#facc15', initial: 'Y' },
  'Puniyo': { color: '#38bdf8', initial: 'P' },
  'Whim': { color: '#06b6d4', initial: 'W' },
  'Dion': { color: '#93c5fd', initial: 'D' },
  'Uryu': { color: '#fde047', initial: 'U' },
  'Tony': { color: '#f87171', initial: 'T' },
  'Vayne': { color: '#a78bfa', initial: 'V' },
  'Marie': { color: '#f472b6', initial: 'M' },
  'Sophie': { color: '#34d399', initial: 'S' },
  'Nelke': { color: '#fbbf24', initial: 'N' },
  'All Alchemists': { color: '#e879f9', initial: '★' },
  'Uryu & Dion': { color: '#facc15', initial: '✨' }
};

export function FanFictionTheater() {
  const [selectedStory, setSelectedStory] = useState<FanFictionStory>(FAN_FICTION_STORIES[0]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingMode, setReadingMode] = useState<'theater' | 'prose' | 'generator'>('theater');
  const [themeMode, setThemeMode] = useState<'midnight' | 'parchment' | 'atelier'>('midnight');
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('normal');

  // VN Theater state
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<FanFictionChoice | null>(null);
  const [choiceReactionIndex, setChoiceReactionIndex] = useState<number>(0);
  const [isShowingReaction, setIsShowingReaction] = useState<boolean>(false);
  const [completedStories, setCompletedStories] = useState<Set<string>>(new Set());
  const [favoritedStories, setFavoritedStories] = useState<Set<string>>(new Set(['ff-raze-ulrika-cauldron']));
  const [showBacklog, setShowBacklog] = useState<boolean>(false);

  // Custom Generator state
  const [customProtagonist, setCustomProtagonist] = useState<string>('Raze & Ulrika');
  const [customCompanion, setCustomCompanion] = useState<string>('Pepperoni & Chloe');
  const [customTheme, setCustomTheme] = useState<string>('Late-Night Atelier Romance');
  const [customSetting, setCustomSetting] = useState<string>('Clock Tower Under Moonlight');
  const [generatedStory, setGeneratedStory] = useState<FanFictionStory | null>(null);

  const categories = [
    'All',
    'Romance & Rivalry',
    'Comedy & Campus Life',
    'Gothic & Mystery',
    'Post-Graduation & Rebirth',
    'Crossover Legends'
  ];

  const currentScene: FanFictionScene = selectedStory.scenes[currentSceneIndex] || selectedStory.scenes[0];
  const activeDialogues = currentScene.dialogue || [];
  const currentLine: FanFictionDialogueLine | undefined = isShowingReaction
    ? selectedChoice?.reactionDialogue[choiceReactionIndex]
    : activeDialogues[currentLineIndex];

  // Play sound cue if present
  useEffect(() => {
    if (currentLine?.soundCue === 'wheel') {
      sounds.playWheelClick(650);
    } else if (currentLine?.soundCue === 'success') {
      sounds.playSynthesisSuccess(false);
    } else if (currentLine?.soundCue === 'click') {
      sounds.playClick();
    }
  }, [currentLineIndex, choiceReactionIndex, isShowingReaction, currentLine]);

  // Reset theater state when story changes
  const handleSelectStory = (story: FanFictionStory) => {
    sounds.playClick();
    setSelectedStory(story);
    setCurrentSceneIndex(0);
    setCurrentLineIndex(0);
    setSelectedChoice(null);
    setIsShowingReaction(false);
    setChoiceReactionIndex(0);
  };

  const handleNextLine = () => {
    sounds.playClick();
    if (isShowingReaction) {
      if (selectedChoice && choiceReactionIndex < selectedChoice.reactionDialogue.length - 1) {
        setChoiceReactionIndex(prev => prev + 1);
      } else {
        // End of choice reaction, move to next scene if available
        if (currentSceneIndex < selectedStory.scenes.length - 1) {
          setCurrentSceneIndex(prev => prev + 1);
          setCurrentLineIndex(0);
          setSelectedChoice(null);
          setIsShowingReaction(false);
          setChoiceReactionIndex(0);
        } else {
          // Finished story
          setCompletedStories(prev => new Set(prev).add(selectedStory.id));
          sounds.playSynthesisSuccess(true);
        }
      }
      return;
    }

    if (currentLineIndex < activeDialogues.length - 1) {
      setCurrentLineIndex(prev => prev + 1);
    } else if (currentScene.choice && !selectedChoice) {
      // Waiting for user to pick a choice
      return;
    } else if (currentSceneIndex < selectedStory.scenes.length - 1) {
      setCurrentSceneIndex(prev => prev + 1);
      setCurrentLineIndex(0);
      setSelectedChoice(null);
      setIsShowingReaction(false);
      setChoiceReactionIndex(0);
    } else {
      // Completed story
      setCompletedStories(prev => new Set(prev).add(selectedStory.id));
      sounds.playSynthesisSuccess(true);
    }
  };

  const handlePrevLine = () => {
    sounds.playClick();
    if (isShowingReaction) {
      if (choiceReactionIndex > 0) {
        setChoiceReactionIndex(prev => prev - 1);
      } else {
        setIsShowingReaction(false);
        setSelectedChoice(null);
      }
      return;
    }
    if (currentLineIndex > 0) {
      setCurrentLineIndex(prev => prev - 1);
    } else if (currentSceneIndex > 0) {
      const prevScene = selectedStory.scenes[currentSceneIndex - 1];
      setCurrentSceneIndex(prev => prev - 1);
      setCurrentLineIndex(prevScene.dialogue.length - 1);
      setSelectedChoice(null);
      setIsShowingReaction(false);
    }
  };

  const handleChooseOption = (choice: FanFictionChoice) => {
    sounds.playWheelClick(750);
    setSelectedChoice(choice);
    setIsShowingReaction(true);
    setChoiceReactionIndex(0);
  };

  const handleToggleFavorite = (storyId: string, e: MouseEvent) => {
    e.stopPropagation();
    sounds.playClick();
    setFavoritedStories(prev => {
      const next = new Set(prev);
      if (next.has(storyId)) {
        next.delete(storyId);
      } else {
        next.add(storyId);
      }
      return next;
    });
  };

  // Filtered stories
  const filteredStories = FAN_FICTION_STORIES.filter(story => {
    const matchesCat = activeCategory === 'All' || story.category === activeCategory;
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.pairingOrCast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
      story.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  // Custom Scenario Synthesizer
  const handleGenerateScenario = () => {
    sounds.playSynthesisSuccess(true);
    const customStory: FanFictionStory = {
      id: `custom-${Date.now()}`,
      title: `The Alchemy of Hearts: ${customTheme}`,
      japaneseTitle: '錬金術士たちの気ままな放課後物語',
      authorNote: `Generated Scenario featuring ${customProtagonist} and ${customCompanion} at ${customSetting}.`,
      category: 'Romance & Rivalry',
      pairingOrCast: [customProtagonist, customCompanion],
      readTime: '4 min read',
      tags: ['Custom Scenario', 'Atelier Tales', 'Interactive', customTheme],
      summary: `A spontaneous adventure unfolds at ${customSetting} when ${customProtagonist} and ${customCompanion} experiment with a forgotten alchemical formula.`,
      scenes: [
        {
          id: 'custom-scene-1',
          title: `Act I: An Encounter at ${customSetting}`,
          location: customSetting,
          bgAtmosphere: 'from-[#1a1429] via-[#281c3d] to-[#12121a]',
          narration: `The evening stars shimmered brightly over ${customSetting}. A faint aroma of simmering herbs and sparkling ether crystals filled the cool air.`,
          dialogue: [
            {
              speaker: customProtagonist.includes('Raze') ? 'Raze' : 'Ulrika',
              emotion: 'determined',
              text: `We only have until sunrise to finish this synthesis. Are all the catalyst ingredients stabilized?`,
              soundCue: 'click'
            },
            {
              speaker: customCompanion.includes('Chloe') ? 'Chloe' : customCompanion.includes('Pepperoni') ? 'Pepperoni' : 'Lily',
              emotion: 'happy',
              text: `Everything is in position! The cauldron flame is resonating with the cosmic leylines!`,
              soundCue: 'wheel'
            },
            {
              speaker: customProtagonist.includes('Ulrika') ? 'Ulrika' : 'Raze',
              emotion: 'happy',
              text: `Then let\'s give it our all! No matter what happens, we do this together!`
            }
          ],
          choice: {
            prompt: 'How do you resolve the climactic alchemical test?',
            options: [
              {
                text: 'Channel dual mana into a concentrated burst of purifying light.',
                outcomeSummary: 'A radiant pillar of harmony illuminates the campus, creating a master-grade alchemical gem.',
                reactionDialogue: [
                  {
                    speaker: 'All Alchemists',
                    emotion: 'happy',
                    text: '★ SYNTHESIS SUCCESS: The ether resonance locked at 100%! ★',
                    soundCue: 'success'
                  },
                  {
                    speaker: customProtagonist.includes('Raze') ? 'Raze' : 'Ulrika',
                    emotion: 'happy',
                    text: 'We did it. Another miracle born from Al-Revis friendship!'
                  }
                ]
              },
              {
                text: 'Add a surprise pinch of explosive Uni powder for extra flavor!',
                outcomeSummary: 'The pot erupts in colorful candy confetti, filling the room with laughter.',
                reactionDialogue: [
                  {
                    speaker: customCompanion.includes('Pepperoni') ? 'Pepperoni' : 'Chloe',
                    emotion: 'happy',
                    text: 'Ohoho! A magnificent explosion of joyful flavors!',
                    soundCue: 'success'
                  }
                ]
              }
            ]
          }
        }
      ]
    };

    setGeneratedStory(customStory);
    setSelectedStory(customStory);
    setReadingMode('theater');
    setCurrentSceneIndex(0);
    setCurrentLineIndex(0);
    setSelectedChoice(null);
    setIsShowingReaction(false);
  };

  const getSpeakerAvatar = (speakerName: string) => {
    const info = SPEAKER_AVATAR_INFO[speakerName] || {
      color: '#c5a059',
      initial: speakerName[0] || '?'
    };
    return info;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Al-Revis Community Fanfiction &amp; Story Theater</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[9px] font-mono font-bold">
                8 Master Stories
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-1">
              Campus Fan Chronicles &amp; Story Theatre
            </h2>
            <p className="text-xs text-[#8b8ba0] max-w-3xl mt-1 font-serif">
              Immerse yourself in original fanmade fiction, romantic side episodes, comedic atelier shenanigans, midnight clock tower duels, and post-graduation epilogues featuring <strong className="text-[#f0d9b5]">Raze, Ulrika, Lily, Chloe, Pepperoni, Etward, Yun, Puniyo, Whim, Vayne</strong>, and legendary crossover guests.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944] self-start sm:self-auto">
            <button
              id="mode-theater-btn"
              onClick={() => {
                sounds.playClick();
                setReadingMode('theater');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1.5 ${
                readingMode === 'theater'
                  ? 'bg-[#c5a059] text-[#12121a] shadow'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>VN Theater</span>
            </button>
            <button
              id="mode-prose-btn"
              onClick={() => {
                sounds.playClick();
                setReadingMode('prose');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1.5 ${
                readingMode === 'prose'
                  ? 'bg-[#c5a059] text-[#12121a] shadow'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Novel Reader</span>
            </button>
            <button
              id="mode-generator-btn"
              onClick={() => {
                sounds.playClick();
                setReadingMode('generator');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1.5 ${
                readingMode === 'generator'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-[#12121a] shadow'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Scenario Forge</span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#c5a05933]">
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  sounds.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-serif transition ${
                  activeCategory === cat
                    ? 'bg-[#c5a059] text-[#12121a] font-bold shadow'
                    : 'bg-[#12121a] text-[#8b8ba0] hover:text-[#f0d9b5] border border-[#2c2c3e]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-[#8b8ba0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stories, pairings..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1 bg-[#12121a] border border-[#c5a05944] rounded-lg text-xs text-[#f0d9b5] placeholder-[#8b8ba0]/50 focus:outline-none focus:border-[#c5a059]"
            />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA BY READING MODE */}
      {readingMode === 'theater' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Story Selector Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
                Fanfiction Archive ({filteredStories.length})
              </h3>
              <span className="text-[10px] text-[#8b8ba0] font-mono">
                {completedStories.size}/{FAN_FICTION_STORIES.length} Read
              </span>
            </div>

            <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
              {filteredStories.map(story => {
                const isSelected = selectedStory.id === story.id;
                const isCompleted = completedStories.has(story.id);
                const isFavorite = favoritedStories.has(story.id);

                return (
                  <div
                    key={story.id}
                    id={`story-card-${story.id}`}
                    onClick={() => handleSelectStory(story)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left space-y-2 relative group ${
                      isSelected
                        ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)] scale-[1.01]'
                        : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[9px] font-mono uppercase text-[#c5a059] px-1.5 py-0.5 rounded bg-[#12121a] border border-[#c5a05933]">
                          {story.category}
                        </span>
                        <h4 className="font-bold text-sm text-[#f0d9b5] font-serif mt-1 group-hover:text-amber-300 transition">
                          {story.title}
                        </h4>
                        {story.japaneseTitle && (
                          <span className="text-[10px] text-[#8b8ba0] font-serif block italic">
                            {story.japaneseTitle}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={e => handleToggleFavorite(story.id, e)}
                        className={`p-1 rounded hover:bg-[#12121a] transition ${
                          isFavorite ? 'text-rose-400' : 'text-[#8b8ba0] hover:text-rose-300'
                        }`}
                        title="Favorite Story"
                      >
                        <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <p className="text-xs text-[#8b8ba0] line-clamp-2 font-serif leading-relaxed">
                      {story.summary}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#2c2c3e] text-[10px] font-mono text-[#8b8ba0]">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-[#c5a059]" />
                        <span className="text-[#f0d9b5] truncate max-w-[150px]">
                          {story.pairingOrCast.slice(0, 2).join(', ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{story.readTime}</span>
                        {isCompleted && (
                          <span className="text-emerald-400 flex items-center gap-0.5 font-bold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Read</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* VN Story Theater Interactive Stage */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border-2 border-[#c5a059] shadow-2xl overflow-hidden bg-[#12121a] flex flex-col relative min-h-[580px]">
              {/* Theater Top Stage Banner */}
              <div className="p-4 bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-b border-[#c5a05944] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase bg-[#c5a05922] px-2 py-0.5 rounded text-[#c5a059] font-bold border border-[#c5a05944]">
                      {currentScene.location}
                    </span>
                    <span className="text-xs font-serif text-[#f0d9b5] font-bold">
                      {currentScene.title}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-serif text-[#f0d9b5] tracking-wide mt-0.5">
                    {selectedStory.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowBacklog(!showBacklog)}
                    className={`px-2.5 py-1 rounded text-xs font-mono border transition flex items-center gap-1 ${
                      showBacklog
                        ? 'bg-[#c5a059] text-[#12121a] font-bold border-[#c5a059]'
                        : 'bg-[#12121a] text-[#8b8ba0] hover:text-[#f0d9b5] border-[#2c2c3e]'
                    }`}
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Backlog</span>
                  </button>

                  <button
                    onClick={() => {
                      sounds.playClick();
                      setCurrentSceneIndex(0);
                      setCurrentLineIndex(0);
                      setSelectedChoice(null);
                      setIsShowingReaction(false);
                      setChoiceReactionIndex(0);
                    }}
                    className="p-1.5 rounded bg-[#12121a] text-[#8b8ba0] hover:text-[#f0d9b5] border border-[#2c2c3e] transition"
                    title="Restart Episode"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Theater Visual Arena & Character Focus */}
              <div className={`flex-1 p-6 relative flex flex-col justify-between bg-gradient-to-b ${currentScene.bgAtmosphere} transition-colors duration-500`}>
                {/* Background Alchemical Glyphs */}
                <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                  <div className="w-96 h-96 border-4 border-[#c5a059] rounded-full rotate-12 animate-spin-slow"></div>
                </div>

                {/* Narration Backdrop if present */}
                {currentScene.narration && currentLineIndex === 0 && !isShowingReaction && (
                  <div className="p-3.5 rounded-xl bg-[#00000088] border border-[#c5a05933] text-xs text-[#e0e0e0] font-serif leading-relaxed italic animate-in fade-in duration-300 max-w-2xl mx-auto text-center mb-4 backdrop-blur-sm">
                    {currentScene.narration}
                  </div>
                )}

                {/* Character Avatar / Stage Centerpiece */}
                <div className="relative z-10 flex items-center justify-center my-auto py-4">
                  {currentLine && (
                    <div className="flex flex-col items-center text-center space-y-2 animate-in zoom-in-95 duration-200">
                      {/* Character Avatar Frame */}
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-[#c5a059] overflow-hidden bg-[#12121a] flex items-center justify-center shadow-[0_0_30px_rgba(197,160,89,0.3)] relative">
                        {getSpeakerAvatar(currentLine.speaker).portrait ? (
                          <img
                            src={getSpeakerAvatar(currentLine.speaker).portrait}
                            alt={currentLine.speaker}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span
                            className="font-serif font-bold text-3xl"
                            style={{ color: getSpeakerAvatar(currentLine.speaker).color }}
                          >
                            {getSpeakerAvatar(currentLine.speaker).initial}
                          </span>
                        )}

                        {/* Emotion Badge */}
                        {currentLine.emotion && (
                          <span
                            className={`absolute bottom-1 right-1 px-1.5 py-0.2 text-[8px] font-mono uppercase font-bold rounded border ${
                              EMOTION_COLORS[currentLine.emotion]?.bg || 'bg-slate-500/20'
                            } ${EMOTION_COLORS[currentLine.emotion]?.text || 'text-slate-300'} ${
                              EMOTION_COLORS[currentLine.emotion]?.border || 'border-slate-400/40'
                            }`}
                          >
                            {currentLine.emotion}
                          </span>
                        )}
                      </div>

                      <span className="font-serif font-bold text-sm text-[#f0d9b5] tracking-wider">
                        {currentLine.speaker}
                      </span>
                    </div>
                  )}
                </div>

                {/* Interactive Choice Modal if at choice point */}
                {currentScene.choice && currentLineIndex >= activeDialogues.length - 1 && !isShowingReaction && (
                  <div className="my-3 p-4 rounded-xl bg-[#12121a]/95 border-2 border-[#c5a059] shadow-2xl backdrop-blur-md space-y-3 animate-in fade-in duration-300 z-20">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h4 className="text-xs uppercase tracking-wider font-bold text-amber-300 font-mono">
                        {currentScene.choice.prompt}
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {currentScene.choice.options.map((opt, idx) => (
                        <button
                          key={idx}
                          id={`choice-opt-${idx}`}
                          onClick={() => handleChooseOption(opt)}
                          className="w-full text-left p-3 rounded-xl bg-[#1a1a2e] hover:bg-[#c5a05922] border border-[#c5a05944] hover:border-[#c5a059] text-xs text-[#f0d9b5] transition flex items-start gap-2.5 font-serif group"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#c5a059] text-[#12121a] font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <span className="font-bold group-hover:text-amber-300 transition block">
                              {opt.text}
                            </span>
                            <span className="text-[10px] text-[#8b8ba0] block mt-0.5 italic">
                              Outcome: {opt.outcomeSummary}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* VN Dialogue Box */}
                {currentLine && (
                  <div
                    onClick={handleNextLine}
                    className="relative z-10 p-5 rounded-2xl bg-[#12121a]/95 border-2 border-[#c5a059] shadow-[0_0_25px_rgba(0,0,0,0.8)] backdrop-blur-md cursor-pointer transition hover:border-amber-400 space-y-2 select-none group"
                  >
                    {/* Speaker Tag */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="px-3 py-1 rounded-md text-xs font-serif font-bold tracking-wider uppercase border"
                          style={{
                            backgroundColor: `${getSpeakerAvatar(currentLine.speaker).color}22`,
                            color: getSpeakerAvatar(currentLine.speaker).color,
                            borderColor: `${getSpeakerAvatar(currentLine.speaker).color}66`
                          }}
                        >
                          {currentLine.speaker}
                        </span>

                        {isShowingReaction && (
                          <span className="text-[9px] font-mono text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40">
                            Choice Consequence
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] font-mono text-[#8b8ba0]">
                        Scene {currentSceneIndex + 1}/{selectedStory.scenes.length}
                      </span>
                    </div>

                    {/* Spoken Text */}
                    <p className="text-sm sm:text-base font-serif text-[#f0d9b5] leading-relaxed pt-1 min-h-[50px]">
                      &ldquo;{currentLine.text}&rdquo;
                    </p>

                    {/* Advance Indicator */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#c5a05922] text-[10px] font-mono text-[#8b8ba0]">
                      <span>Click box or Next button to advance</span>
                      <span className="text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition duration-200">
                        <span>Continue</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Theater Control Footer */}
              <div className="p-3 bg-[#12121a] border-t border-[#c5a05933] flex items-center justify-between gap-3 text-xs">
                <button
                  onClick={handlePrevLine}
                  disabled={currentLineIndex === 0 && currentSceneIndex === 0 && !isShowingReaction}
                  className="px-4 py-2 rounded-lg bg-[#1a1a2e] hover:bg-[#2c2c3e] text-[#f0d9b5] disabled:opacity-30 disabled:cursor-not-allowed border border-[#2c2c3e] font-mono flex items-center gap-1.5 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#8b8ba0]">
                    Author: {selectedStory.authorNote.split('.')[0]}
                  </span>
                </div>

                <button
                  id="dialogue-next-btn"
                  onClick={handleNextLine}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 hover:brightness-110 shadow transition"
                >
                  <span>Advance</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Backlog Overlay Drawer */}
              {showBacklog && (
                <div className="absolute inset-0 bg-[#12121a]/95 backdrop-blur-md z-30 p-6 flex flex-col space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-[#c5a05933] pb-3">
                    <h4 className="font-serif font-bold text-base text-[#f0d9b5] flex items-center gap-2">
                      <History className="w-4 h-4 text-[#c5a059]" />
                      <span>Dialogue History Backlog</span>
                    </h4>
                    <button
                      onClick={() => setShowBacklog(false)}
                      className="px-3 py-1 rounded bg-[#2c2c3e] text-xs font-mono hover:text-[#f0d9b5]"
                    >
                      Close [Esc]
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {selectedStory.scenes.slice(0, currentSceneIndex + 1).map((scn, scnIdx) => (
                      <div key={scnIdx} className="space-y-2">
                        <div className="text-[10px] uppercase font-mono text-[#c5a059] font-bold border-b border-[#2c2c3e] pb-1">
                          {scn.title} ({scn.location})
                        </div>
                        {scn.narration && (
                          <div className="text-xs text-[#8b8ba0] italic font-serif pl-2 border-l-2 border-[#c5a05944]">
                            {scn.narration}
                          </div>
                        )}
                        {scn.dialogue.map((line, lIdx) => (
                          <div key={lIdx} className="text-xs font-serif leading-relaxed flex items-start gap-2">
                            <span
                              className="font-bold font-mono text-[11px] whitespace-nowrap min-w-[70px]"
                              style={{ color: getSpeakerAvatar(line.speaker).color }}
                            >
                              {line.speaker}:
                            </span>
                            <span className="text-[#e0e0e0]">&ldquo;{line.text}&rdquo;</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* NOVEL / PROSE READER MODE */}
      {readingMode === 'prose' && (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Prose Toolbar */}
          <div className="p-4 rounded-xl bg-[#1a1a2e] border border-[#c5a05944] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-[#8b8ba0] uppercase font-mono text-[10px]">Theme:</span>
              {(['midnight', 'atelier', 'parchment'] as const).map(th => (
                <button
                  key={th}
                  onClick={() => {
                    sounds.playClick();
                    setThemeMode(th);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono capitalize transition ${
                    themeMode === th ? 'bg-[#c5a059] text-[#12121a] font-bold' : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                  }`}
                >
                  {th}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[#8b8ba0] uppercase font-mono text-[10px]">Font Size:</span>
              {(['normal', 'large', 'huge'] as const).map(sz => (
                <button
                  key={sz}
                  onClick={() => {
                    sounds.playClick();
                    setFontSize(sz);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono uppercase transition ${
                    fontSize === sz ? 'bg-[#c5a059] text-[#12121a] font-bold' : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Full Prose Article */}
          <article
            className={`p-8 sm:p-12 rounded-2xl border-2 shadow-2xl space-y-8 font-serif leading-relaxed transition-colors duration-300 ${
              themeMode === 'midnight'
                ? 'bg-[#12121a] border-[#c5a059] text-[#e0e0e0]'
                : themeMode === 'atelier'
                ? 'bg-[#1c1829] border-amber-500/50 text-[#f5ebd7]'
                : 'bg-[#2b241c] border-amber-600/60 text-[#f7e6c4]'
            } ${
              fontSize === 'normal' ? 'text-base' : fontSize === 'large' ? 'text-lg' : 'text-xl'
            }`}
          >
            {/* Novel Title Header */}
            <div className="text-center border-b border-[#c5a05944] pb-6 space-y-2">
              <span className="text-xs font-mono text-[#c5a059] uppercase tracking-[0.25em] font-bold">
                {selectedStory.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif text-[#f0d9b5]">
                {selectedStory.title}
              </h1>
              {selectedStory.japaneseTitle && (
                <p className="text-sm text-[#8b8ba0] italic">{selectedStory.japaneseTitle}</p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs font-mono text-[#8b8ba0]">
                <span>Cast: <strong>{selectedStory.pairingOrCast.join(', ')}</strong></span>
                <span>&bull;</span>
                <span>{selectedStory.readTime}</span>
              </div>
            </div>

            {/* Author Note */}
            <div className="p-4 rounded-xl bg-[#00000033] border border-[#c5a05933] text-xs font-mono text-[#8b8ba0] italic">
              <strong>Author Foreword:</strong> {selectedStory.authorNote}
            </div>

            {/* Prose Scenes */}
            {selectedStory.scenes.map((scene, sIdx) => (
              <section key={sIdx} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#c5a05933]"></div>
                  <h3 className="text-lg font-bold text-[#c5a059] font-serif uppercase tracking-wider">
                    {scene.title}
                  </h3>
                  <div className="h-px flex-1 bg-[#c5a05933]"></div>
                </div>

                {scene.narration && (
                  <p className="text-[#8b8ba0] italic leading-loose text-justify">
                    {scene.narration}
                  </p>
                )}

                <div className="space-y-3">
                  {scene.dialogue.map((line, lIdx) => (
                    <div key={lIdx} className="flex items-start gap-3">
                      <strong
                        className="font-mono text-sm whitespace-nowrap min-w-[85px]"
                        style={{ color: getSpeakerAvatar(line.speaker).color }}
                      >
                        {line.speaker}:
                      </strong>
                      <p className="leading-relaxed">&ldquo;{line.text}&rdquo;</p>
                    </div>
                  ))}
                </div>

                {scene.choice && (
                  <div className="my-6 p-5 rounded-xl bg-[#00000044] border border-[#c5a05944] space-y-3">
                    <span className="text-xs uppercase font-mono text-amber-300 font-bold block">
                      Branching Crossroads: {scene.choice.prompt}
                    </span>
                    {scene.choice.options.map((opt, oIdx) => (
                      <div key={oIdx} className="p-3 rounded-lg bg-[#12121a]/80 border border-[#2c2c3e] text-xs space-y-1">
                        <strong className="text-[#f0d9b5] block">Choice {oIdx + 1}: {opt.text}</strong>
                        <p className="text-[#8b8ba0] italic text-[11px]">{opt.outcomeSummary}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Read Completion Action */}
            <div className="text-center pt-8 border-t border-[#c5a05933]">
              <button
                onClick={() => {
                  setCompletedStories(prev => new Set(prev).add(selectedStory.id));
                  sounds.playSynthesisSuccess(true);
                }}
                className="px-8 py-3 rounded-xl bg-[#c5a059] text-[#12121a] font-bold uppercase tracking-widest text-xs hover:brightness-110 shadow-lg transition"
              >
                Mark Episode as Complete &amp; Savor
              </button>
            </div>
          </article>
        </div>
      )}

      {/* SCENARIO FORGE / GENERATOR MODE */}
      {readingMode === 'generator' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl space-y-5">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                Alchemical Scenario Forge: Custom Fanfiction Generator
              </h3>
            </div>
            <p className="text-xs text-[#8b8ba0] font-serif leading-relaxed">
              Design a custom visual novel episode by selecting protagonists, party companions, narrative tropes, and academy settings. The engine compiles an interactive scenario complete with dialogue choices and emotional responses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Protagonist Select */}
              <div className="space-y-1.5 text-xs">
                <label className="text-[10px] uppercase font-mono text-[#c5a059] font-bold">
                  Lead Protagonist Pair:
                </label>
                <select
                  value={customProtagonist}
                  onChange={e => setCustomProtagonist(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] font-serif focus:outline-none focus:border-[#c5a059]"
                >
                  <option value="Raze & Ulrika">Raze &amp; Ulrika (Rivalry &amp; Romance)</option>
                  <option value="Lily & Raze">Lily &amp; Raze (Noble Fencer &amp; Retainer)</option>
                  <option value="Ulrika & Uryu">Ulrika &amp; Uryu (Bouncy Atelier Cheer)</option>
                  <option value="Vayne & Raze">Vayne &amp; Raze (MK1 &amp; MK2 Hero Legends)</option>
                </select>
              </div>

              {/* Companion Select */}
              <div className="space-y-1.5 text-xs">
                <label className="text-[10px] uppercase font-mono text-[#c5a059] font-bold">
                  Party Companions / Chaos Factor:
                </label>
                <select
                  value={customCompanion}
                  onChange={e => setCustomCompanion(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] font-serif focus:outline-none focus:border-[#c5a059]"
                >
                  <option value="Pepperoni & Chloe">Pepperoni &amp; Chloe (Fairy Knight &amp; Gothic Hexes)</option>
                  <option value="Etward & Yun">Etward &amp; Yun (Hyper Claw &amp; Shrewd Merchant)</option>
                  <option value="Puniyo & Whim">Puniyo &amp; Whim (Puni Queen &amp; Water Sprite)</option>
                  <option value="Tony & Zeppel">Tony &amp; Zeppel (Faculty Disciplinary Board)</option>
                </select>
              </div>

              {/* Story Tone Select */}
              <div className="space-y-1.5 text-xs">
                <label className="text-[10px] uppercase font-mono text-[#c5a059] font-bold">
                  Narrative Tone &amp; Theme:
                </label>
                <select
                  value={customTheme}
                  onChange={e => setCustomTheme(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] font-serif focus:outline-none focus:border-[#c5a059]"
                >
                  <option value="Late-Night Atelier Romance">Late-Night Atelier Romance</option>
                  <option value="Explosive Culinary Disaster">Explosive Culinary Disaster</option>
                  <option value="Clandestine Rooftop Heist">Clandestine Rooftop Heist</option>
                  <option value="Forbidden Grimoire Mystery">Forbidden Grimoire Mystery</option>
                  <option value="True Route Graduation Epilogue">True Route Graduation Epilogue</option>
                </select>
              </div>

              {/* Setting Select */}
              <div className="space-y-1.5 text-xs">
                <label className="text-[10px] uppercase font-mono text-[#c5a059] font-bold">
                  Scene Location / Setting:
                </label>
                <select
                  value={customSetting}
                  onChange={e => setCustomSetting(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] font-serif focus:outline-none focus:border-[#c5a059]"
                >
                  <option value="Clock Tower Under Moonlight">Clock Tower Under Moonlight</option>
                  <option value="Workshop #7 (Campus West Wing)">Workshop #7 (Campus West Wing)</option>
                  <option value="Old Schoolhouse Attic">Old Schoolhouse Attic</option>
                  <option value="Living Forest - Sacred Puni Sanctuary">Living Forest - Sacred Puni Sanctuary</option>
                  <option value="Mana Sanctuary Core">Mana Sanctuary Core</option>
                  <option value="Westwald Frontier Manor">Westwald Frontier Manor</option>
                </select>
              </div>
            </div>

            <button
              id="synthesize-scenario-btn"
              onClick={handleGenerateScenario}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-[#12121a] font-serif font-bold uppercase tracking-widest text-xs hover:brightness-110 shadow-xl transition flex items-center justify-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Forge &amp; Launch Interactive VN Scenario</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
