import { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  FlaskConical,
  Swords,
  UserCheck,
  ShieldCheck,
  Flame,
  Award,
  Compass,
  Skull,
  Music,
  Film,
  GraduationCap,
  Image as ImageIcon,
  Trophy
} from 'lucide-react';
import { StoryRoute } from '../types';
import { sounds } from '../utils/soundEffects';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentRoute: StoryRoute;
  setCurrentRoute: (route: StoryRoute) => void;
  unlockedRecipesCount: number;
  totalCole: number;
}

export function Header({
  activeTab,
  setActiveTab,
  currentRoute,
  setCurrentRoute,
  unlockedRecipesCount,
  totalCole
}: HeaderProps) {
  const [muted, setMuted] = useState(sounds.getMuted());

  const toggleMute = () => {
    const nextMute = !muted;
    sounds.setMuted(nextMute);
    setMuted(nextMute);
    if (!nextMute) {
      sounds.playClick();
    }
  };

  const handleRouteSwitch = (route: StoryRoute) => {
    sounds.playClick();
    setCurrentRoute(route);
  };

  const navItems = [
    { id: 'synthesis', label: 'Cauldron', icon: FlaskConical, badge: null },
    { id: 'tracker', label: 'Progress', icon: Trophy, badge: `${unlockedRecipesCount}/18` },
    { id: 'growbook', label: 'Grow Book', icon: Sparkles, badge: `${unlockedRecipesCount}` },
    { id: 'characters', label: 'Characters', icon: UserCheck, badge: currentRoute },
    { id: 'fanfiction', label: 'Fan Fiction', icon: BookOpen, badge: '8 Stories' },
    { id: 'gallery', label: 'Art & CGs', icon: ImageIcon, badge: 'Gallery' },
    { id: 'battle', label: 'Burst Combat', icon: Swords, badge: null },
    { id: 'dungeons', label: 'Dungeons & Maps', icon: Compass, badge: '8 Zones' },
    { id: 'bestiary', label: 'Bestiary', icon: Skull, badge: null },
    { id: 'soundtrack', label: 'Music Room', icon: Music, badge: '73 OST' },
    { id: 'videos', label: 'Cinema & PV', icon: Film, badge: null },
    { id: 'faculty', label: 'Faculty & Rivals', icon: GraduationCap, badge: null },
    { id: 'mana', label: 'Mana Spirits', icon: Flame, badge: null },
    { id: 'academy', label: 'Exams', icon: Award, badge: null },
    { id: 'grimoire', label: 'AI Grimoire', icon: BookOpen, badge: 'Gemini' }
  ];

  return (
    <header className="border-b-2 border-[#c5a059] bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] sticky top-0 z-50 text-[#e0e0e0] shadow-2xl">
      {/* Top Banner / Lore Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-[#c5a05944]">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#c5a059] animate-pulse shadow-[0_0_8px_#c5a059]" />
          <span className="font-serif tracking-widest text-[#f0d9b5] text-[11px] uppercase font-semibold">
            Al-Revis Academy ~ Semester 3 &bull; Fall of Alchemy
          </span>
        </div>

        {/* Dual Protagonist Route Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-[#12121a] p-0.5 rounded-lg border border-[#c5a05944]">
            <button
              id="route-raze-btn"
              onClick={() => handleRouteSwitch('Raze')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1.5 ${
                currentRoute === 'Raze'
                  ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md shadow-[#c5a059]/20'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Raze Route (Student Council)</span>
            </button>
            <button
              id="route-ulrika-btn"
              onClick={() => handleRouteSwitch('Ulrika')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1.5 ${
                currentRoute === 'Ulrika'
                  ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md shadow-[#c5a059]/20'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ulrika Route (Workshop Atelier)</span>
            </button>
          </div>

          {/* Time & Cole Pill & Mute */}
          <div className="flex items-center gap-2">
            <div className="flex gap-4 items-center bg-[#00000066] px-4 py-1 rounded-full border border-[#c5a05944]">
              <div className="flex flex-col items-center">
                <span className="text-[8px] uppercase tracking-widest text-[#8b8ba0]">Time</span>
                <span className="text-[#c5a059] font-bold text-[10px] uppercase font-mono">AFTERNOON</span>
              </div>
              <div className="w-[1px] h-5 bg-[#c5a05944]"></div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] uppercase tracking-widest text-[#8b8ba0]">Cole</span>
                <span className="text-[#f0d9b5] font-bold text-[11px] font-mono">{totalCole.toLocaleString()} G</span>
              </div>
            </div>

            <button
              id="mute-sound-btn"
              onClick={toggleMute}
              title={muted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-1.5 rounded-lg bg-[#1a1a2e] border border-[#c5a05944] hover:border-[#c5a059] text-[#f0d9b5] transition shadow"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-[#c5a059]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav and Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#c5a059] bg-[#c5a05922] flex items-center justify-center shadow-[0_0_15px_rgba(197,160,89,0.3)] flex-shrink-0">
            <span className="text-[#c5a059] font-bold text-xl font-serif">MK</span>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-widest text-[#f0d9b5] uppercase font-serif">
                Mana Khemia 2
              </h1>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
                Al-Revis Academy
              </span>
            </div>
            <p className="text-[11px] tracking-wider text-[#8b8ba0] uppercase mt-0.5">
              Alchemy Synthesis &bull; Grow Book Matrix &bull; Dual-Path Chronicles
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center overflow-x-auto pb-1 md:pb-0 gap-1.5 scrollbar-thin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}-btn`}
                onClick={() => {
                  sounds.playClick();
                  setActiveTab(item.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 whitespace-nowrap transition-all uppercase tracking-wider ${
                  isActive
                    ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-[0_0_12px_rgba(197,160,89,0.3)]'
                    : 'text-[#8b8ba0] hover:text-[#f0d9b5] hover:bg-[#c5a05915] border border-transparent font-medium'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#12121a]' : 'text-[#c5a059]'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold ${
                    isActive ? 'bg-[#12121a] text-[#c5a059]' : 'bg-[#12121a] text-[#8b8ba0] border border-[#c5a05933]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
