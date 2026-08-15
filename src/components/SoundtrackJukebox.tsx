import { useState, useRef, useEffect } from 'react';
import { OST_CATALOG } from '../data/gameData';
import { OSTTrack } from '../types';
import { sounds } from '../utils/soundEffects';
import {
  Music,
  Play,
  Square,
  Volume2,
  VolumeX,
  Disc,
  Radio,
  Sparkles,
  Sliders,
  ListMusic,
  Headphones
} from 'lucide-react';

export function SoundtrackJukebox() {
  const [selectedTrack, setSelectedTrack] = useState<OSTTrack>(OST_CATALOG[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentDisc, setCurrentDisc] = useState<number>(0); // 0 = all, 1 = disc 1, 2 = disc 2
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const playbackTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const categories = ['All', 'Vocal & Themes', 'Battle', 'Campus & Workshop', 'Exploration', 'Story & Climax'];

  const filteredTracks = OST_CATALOG.filter(track => {
    const matchesDisc = currentDisc === 0 || track.disc === currentDisc;
    const matchesCat = selectedCategory === 'All' || track.category === selectedCategory;
    return matchesDisc && matchesCat;
  });

  // Note pitch to frequency helper
  const noteToFreq = (note: string): number => {
    const notes: Record<string, number> = {
      'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'G#4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'B4': 493.88,
      'C5': 523.25, 'C#5': 554.37, 'D5': 587.33, 'D#5': 619.00, 'E5': 659.25, 'F5': 698.46, 'F#5': 739.99, 'G5': 783.99, 'G#5': 830.61, 'A5': 880.00, 'A#5': 932.33, 'B5': 987.77
    };
    return notes[note] || 440;
  };

  const stopPlayback = () => {
    if (playbackTimeoutRef.current) {
      clearTimeout(playbackTimeoutRef.current);
      playbackTimeoutRef.current = null;
    }
    setIsPlaying(false);
  };

  const playSynthMelody = (track: OSTTrack) => {
    stopPlayback();

    const sequence = track.notesSequence || [
      { note: 'C5', duration: 0.3 },
      { note: 'E5', duration: 0.3 },
      { note: 'G5', duration: 0.4 },
      { note: 'A5', duration: 0.6 }
    ];

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      setIsPlaying(true);
      let noteIndex = 0;

      const playNextNote = () => {
        if (noteIndex >= sequence.length) {
          // Loop playback smoothly
          noteIndex = 0;
        }

        const note = sequence[noteIndex];
        const freq = noteToFreq(note.note);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Authentic 16-bit Gust synth warmth (triangle + lowpass filter)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const targetVolume = isMuted ? 0 : volume * 0.25;
        gain.gain.setValueAtTime(targetVolume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + note.duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + note.duration);

        noteIndex++;
        playbackTimeoutRef.current = setTimeout(playNextNote, note.duration * 1000);
      };

      playNextNote();
    } catch {
      setIsPlaying(false);
    }
  };

  // Animated Waveform Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      // Draw background lines
      ctx.strokeStyle = '#2c2c3e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      if (isPlaying) {
        // Draw active golden sine waves
        ctx.strokeStyle = '#c5a059';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.05 + phase) * 20 * Math.sin(x * 0.02);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = '#f0d9b566';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.cos(x * 0.04 + phase * 1.5) * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        phase += 0.08;
      } else {
        // Flat resting line
        ctx.strokeStyle = '#8b8ba044';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Music className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Al-Revis Music Room &amp; OST Synthesizer
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Team Entertainment Original Soundtrack
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Composed by Ken Nakagawa &amp; Daisuke Achiwa. Enjoy the complete 73-track 2-disc album with real-time melody synthesizer previews!
          </p>
        </div>
      </div>

      {/* Filter and Disc Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Disc Buttons */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1">
            <Disc className="w-3.5 h-3.5" />
            <span>Disc:</span>
          </span>
          {[
            { label: 'All Discs', val: 0 },
            { label: 'Disc 1', val: 1 },
            { label: 'Disc 2', val: 2 }
          ].map(d => (
            <button
              key={d.val}
              id={`disc-btn-${d.val}`}
              onClick={() => {
                sounds.playClick();
                setCurrentDisc(d.val);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition border ${
                currentDisc === d.val
                  ? 'bg-[#c5a059] text-[#12121a] border-[#c5a059] font-bold shadow-md'
                  : 'bg-[#1a1a2e] border-[#2c2c3e] text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`ost-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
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

      {/* Main Grid: Tracklist (Left) vs Player & Visualizer (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Tracklist */}
        <div className="lg:col-span-6 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          {filteredTracks.map((track) => {
            const isSelected = selectedTrack.id === track.id;
            return (
              <button
                key={track.id}
                id={`track-entry-${track.id}`}
                onClick={() => {
                  sounds.playClick();
                  setSelectedTrack(track);
                  if (isPlaying) {
                    playSynthMelody(track);
                  }
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all space-y-1.5 ${
                  isSelected
                    ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)]'
                    : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-[#c5a059]">
                      D{track.disc}-{(track.trackNumber < 10 ? '0' : '') + track.trackNumber}
                    </span>
                    <span className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider">
                      {track.title}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933]">
                    {track.category}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#8b8ba0]">
                  <span>Composer: <strong className="text-[#f0d9b5]">{track.composer}</strong></span>
                  <span className="font-mono text-[#c5a059]">{track.bpm} BPM</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Audio Player & Waveform Visualizer */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a05944] shadow-2xl space-y-5">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#c5a05933]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                  Disc {selectedTrack.disc} &bull; Track {selectedTrack.trackNumber} &bull; {selectedTrack.category}
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-0.5">
                  {selectedTrack.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded bg-[#12121a] text-[#f0d9b5] border border-[#c5a05933] font-mono">
                  {selectedTrack.composer}
                </span>
              </div>
            </div>

            {/* Visualizer Canvas */}
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#c5a059]">
                <span className="flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Synthesizer Waveform Oscillator</span>
                </span>
                <span>{isPlaying ? 'Melody Playing' : 'Idle'}</span>
              </div>
              <canvas
                ref={canvasRef}
                width={500}
                height={80}
                className="w-full h-20 rounded-lg bg-[#12121a]"
              />
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e]">
              <div className="flex items-center gap-3">
                <button
                  id="play-pause-track-btn"
                  onClick={() => {
                    if (isPlaying) {
                      stopPlayback();
                    } else {
                      playSynthMelody(selectedTrack);
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] flex items-center justify-center shadow-lg hover:brightness-110 transition"
                >
                  {isPlaying ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>

                <div>
                  <div className="text-xs font-bold text-[#f0d9b5] font-serif uppercase tracking-wider">
                    {isPlaying ? 'Synthesizing Melody...' : 'Preview Melody'}
                  </div>
                  <div className="text-[10px] text-[#8b8ba0] font-mono">
                    {selectedTrack.musicalStyle}
                  </div>
                </div>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-[#c5a059] hover:opacity-80 transition"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-20 accent-[#c5a059]"
                />
              </div>
            </div>

            {/* Description & Track Lore */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                <Headphones className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Track Commentary &amp; In-Game Placement:</span>
              </span>
              <p className="text-xs text-[#e0e0e0] leading-relaxed font-serif bg-[#12121a] p-4 rounded-xl border border-[#c5a05922]">
                {selectedTrack.description}
              </p>
            </div>

            {/* Authentic JRPG Sound Effects & Battle Fanfare Soundboard */}
            <div className="pt-2 border-t border-[#2c2c3e] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#c5a059] font-serif flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Alchemical &amp; Battle Sound FX Board</span>
                </span>
                <span className="text-[9px] text-[#8b8ba0] font-mono">Synthesized Web Audio</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { name: 'Cauldron Stir', desc: 'Ether Bubble', fn: () => sounds.playCauldronBubble() },
                  { name: 'Ether Wheel', desc: 'Element Tick', fn: () => sounds.playWheelClick(600) },
                  { name: 'Synthesis E-100', desc: 'Mastery Bell', fn: () => sounds.playSynthesisSuccess(true) },
                  { name: 'Node Unlock', desc: 'Grow Book Rank', fn: () => sounds.playNodeUnlock() },
                  { name: 'Burst Ignition', desc: '100% Gauge', fn: () => sounds.playBurstMode() },
                  { name: 'Intimate Strike', desc: 'Co-op Tag Rush', fn: () => sounds.playIntimateStrike() },
                  { name: 'Finishing Burst', desc: 'Ultimate Climax', fn: () => sounds.playFinishingBurst() },
                  { name: 'Time Card Shift', desc: 'Turn Action', fn: () => sounds.playTimeCardShift() },
                  { name: 'Cole Coins', desc: 'Gold Reward', fn: () => sounds.playCoinCole() },
                  { name: 'Arcane Spell', desc: 'Mana Cast', fn: () => sounds.playSpellCast() },
                  { name: 'Mana Sparkle', desc: 'Uryu Chime', fn: () => sounds.playManaSparkle() },
                  { name: 'Victory Fanfare', desc: 'Battle Triumph', fn: () => sounds.playVictoryFanfare() }
                ].map((sfx, idx) => (
                  <button
                    key={idx}
                    id={`soundboard-btn-${idx}`}
                    onClick={sfx.fn}
                    className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] hover:border-[#c5a059] hover:bg-[#c5a05915] text-left transition group space-y-0.5"
                  >
                    <div className="text-xs font-serif font-bold text-[#f0d9b5] group-hover:text-[#c5a059] flex items-center justify-between">
                      <span>{sfx.name}</span>
                      <Volume2 className="w-3 h-3 text-[#8b8ba0] group-hover:text-[#c5a059]" />
                    </div>
                    <div className="text-[9px] text-[#8b8ba0] font-mono">
                      {sfx.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
