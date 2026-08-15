import { useState } from 'react';
import { VIDEO_CINEMATICS } from '../data/gameData';
import { VideoCinematic } from '../types';
import { sounds } from '../utils/soundEffects';
import {
  Film,
  Play,
  Sparkles,
  Clapperboard,
  Swords,
  Tv,
  ListVideo,
  ExternalLink,
  Flame
} from 'lucide-react';

export function VideoCinema() {
  const [selectedVideo, setSelectedVideo] = useState<VideoCinematic>(VIDEO_CINEMATICS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);

  const categories = ['All', 'Opening & PV', 'Intimate Strikes & Bursts', 'Boss Showcases', 'Guides & Analysis'];

  const filteredVideos = VIDEO_CINEMATICS.filter(v => 
    selectedCategory === 'All' || v.category === selectedCategory
  );

  const handleSelectVideo = (video: VideoCinematic) => {
    sounds.playClick();
    setSelectedVideo(video);
    setActiveSimulation(null);
  };

  const handleSimulateSequence = (seqName: string) => {
    setActiveSimulation(seqName);
    if (seqName === 'intimate') {
      sounds.playIntimateStrike();
    } else if (seqName === 'burst') {
      sounds.playBurstMode();
      setTimeout(() => sounds.playFinishingBurst(), 400);
    } else {
      sounds.playSynthesisSuccess(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Film className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Al-Revis Video Cinema &amp; Combat Cutscenes
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Media Archives
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Watch iconic animated opening sequences, PSP Portable Plus trailers, complete Intimate Strike co-op tag chains, and high-impact Finishing Burst battle arts.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 self-stretch md:self-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`video-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => {
                sounds.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition border whitespace-nowrap ${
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

      {/* Main Grid: Video Player (Left) vs Playlist & Scene Breakdown (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Video Player Screen & Overview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a05944] shadow-2xl space-y-4">
            {/* Video Container */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-[#2c2c3e] shadow-inner flex items-center justify-center">
              <iframe
                id="mana-khemia-video-player"
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=0&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Video Title & Meta */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                  {selectedVideo.title}
                </h3>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933] whitespace-nowrap self-start sm:self-auto">
                  Duration: {selectedVideo.duration}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#8b8ba0]">
                <span className="font-mono text-[#c5a059]">{selectedVideo.category}</span>
                <span>&bull;</span>
                <span className="font-serif">Focus: {selectedVideo.characterOrTopic}</span>
              </div>

              <p className="text-xs text-[#e0e0e0] leading-relaxed font-serif bg-[#12121a] p-4 rounded-xl border border-[#c5a05922]">
                {selectedVideo.description}
              </p>
            </div>

            {/* Key Action Highlights */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Cinematic Highlights &amp; Battle Mechanics:</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedVideo.highlights.map((hl, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] text-xs text-[#f0d9b5] font-serif flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Curated Video Playlist & Interactive Battle Simulator */}
        <div className="lg:col-span-5 space-y-4">
          {/* Interactive Battle Cutscene Simulator */}
          <div className="p-4 rounded-xl bg-[#1a1a2e] border border-[#c5a05944] space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#c5a059] font-serif flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>In-Game Combat FX Simulator</span>
              </span>
              <span className="text-[9px] text-amber-300 font-mono">Real-Time Audio &amp; FX</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                id="simulate-intimate-strike"
                onClick={() => handleSimulateSequence('intimate')}
                className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] hover:border-amber-400 hover:bg-amber-500/10 text-left transition group"
              >
                <span className="text-xs text-[#f0d9b5] group-hover:text-amber-300 font-serif font-bold block">
                  ⚔️ Intimate Strike
                </span>
                <span className="text-[9px] text-[#8b8ba0] font-mono block">
                  6-Hero Tag Rush
                </span>
              </button>

              <button
                id="simulate-burst-climax"
                onClick={() => handleSimulateSequence('burst')}
                className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] hover:border-rose-400 hover:bg-rose-500/10 text-left transition group"
              >
                <span className="text-xs text-[#f0d9b5] group-hover:text-rose-300 font-serif font-bold block">
                  💥 Finishing Burst
                </span>
                <span className="text-[9px] text-[#8b8ba0] font-mono block">
                  200% Gauge Arts
                </span>
              </button>

              <button
                id="simulate-mana-pact"
                onClick={() => handleSimulateSequence('mana')}
                className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] hover:border-emerald-400 hover:bg-emerald-500/10 text-left transition group"
              >
                <span className="text-xs text-[#f0d9b5] group-hover:text-emerald-300 font-serif font-bold block">
                  ✨ Mana Genesis
                </span>
                <span className="text-[9px] text-[#8b8ba0] font-mono block">
                  Uryu &amp; Dion Pact
                </span>
              </button>
            </div>

            {activeSimulation && (
              <div className="p-2.5 rounded-lg bg-[#12121a] border border-amber-400/40 text-xs text-amber-200 font-serif text-center animate-pulse">
                {activeSimulation === 'intimate' && '⚡ Intimate Strike Triggered! Back-row vanguard shifts forward with 3-hit variable chain!'}
                {activeSimulation === 'burst' && '🔥 200% Burst Mode Activated! Secret Finishing Burst Anime Cut-in unleashed!'}
                {activeSimulation === 'mana' && '🌟 Primal Mana Resonance Active! All party element affinities boosted by +50%!'}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Mana Khemia 2 Video Vault ({filteredVideos.length})
            </h3>
            <span className="text-[10px] text-[#8b8ba0] font-mono">Select Showcase</span>
          </div>

          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {filteredVideos.map((video) => {
              const isSelected = selectedVideo.id === video.id;
              return (
                <button
                  key={video.id}
                  id={`video-item-${video.id}`}
                  onClick={() => handleSelectVideo(video)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)]'
                      : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clapperboard className={`w-4 h-4 ${isSelected ? 'text-[#c5a059]' : 'text-[#8b8ba0]'}`} />
                      <span className="font-bold text-xs text-[#f0d9b5] font-serif uppercase tracking-wider">
                        {video.title}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-[#8b8ba0]">
                    <span className="font-mono text-[#c5a059]">{video.category}</span>
                    <span className="font-mono text-[#f0d9b5]">{video.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Lore Note about Cutscenes */}
          <div className="p-4 rounded-xl bg-[#1a1a2e] border border-[#c5a05933] space-y-1.5 text-xs text-[#8b8ba0] font-serif">
            <div className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Did you know?</span>
            </div>
            <p className="leading-relaxed">
              In Mana Khemia 2, executing an <strong>Intimate Strike</strong> builds the co-op gauge, allowing all 6 front and back-row characters to trigger synchronized animations without expending standard MP!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
