import { useState } from 'react';
import { FACULTY_NPCS } from '../data/gameData';
import { FacultyNPC } from '../types';
import { sounds } from '../utils/soundEffects';
import {
  GraduationCap,
  Sparkles,
  Quote,
  Heart,
  Award,
  ShieldAlert,
  UserCheck
} from 'lucide-react';

export function FacultyRoster() {
  const [selectedNPC, setSelectedNPC] = useState<FacultyNPC>(FACULTY_NPCS[0]);

  const handleSelectNPC = (npc: FacultyNPC) => {
    sounds.playClick();
    setSelectedNPC(npc);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <GraduationCap className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Al-Revis Faculty, Mentors &amp; Rivals
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Campus Personnel
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Profiles of notable academy instructors, legacy heroes (Flay Gunnar), anxious administrators, and student council rivals who shape the school year.
          </p>
        </div>
      </div>

      {/* Grid: Staff List (Left) vs Dossier (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: NPC List */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
            Key Figures of Al-Revis
          </h3>

          <div className="space-y-2.5">
            {FACULTY_NPCS.map((npc) => {
              const isSelected = selectedNPC.id === npc.id;
              return (
                <button
                  key={npc.id}
                  id={`faculty-entry-${npc.id}`}
                  onClick={() => handleSelectNPC(npc)}
                  className={`w-full text-left p-4 rounded-xl border transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)]'
                      : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider">
                      {npc.name}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933]">
                      {npc.role}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#8b8ba0] font-serif">
                    {npc.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: NPC Detailed Profile */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a05944] shadow-2xl space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#c5a05933]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                  {selectedNPC.affiliation}
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-0.5">
                  {selectedNPC.fullName}
                </h3>
              </div>

              <span className="text-xs px-3 py-1 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a059] font-mono font-bold self-start sm:self-auto">
                {selectedNPC.role}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-[#e0e0e0] leading-relaxed font-serif bg-[#12121a] p-4 rounded-xl border border-[#c5a05922]">
              {selectedNPC.description}
            </p>

            {/* Quote Box */}
            <div className="p-4 rounded-xl bg-[#c5a05915] border border-[#c5a05944] space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif">
                <Quote className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>Iconic Dialogue / Motto:</span>
              </div>
              <p className="text-xs text-[#f0d9b5] font-serif italic leading-relaxed pl-2 border-l-2 border-[#c5a059]">
                &quot;{selectedNPC.quote}&quot;
              </p>
            </div>

            {/* Additional Trivia & Preferences */}
            <div className="p-4 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-1.5 text-xs font-mono">
              <div className="text-[#8b8ba0]">
                <strong className="text-[#c5a059]">Favorite Item &amp; Alchemical Taste:</strong>{' '}
                <span className="text-[#f0d9b5]">{selectedNPC.favoriteItem}</span>
              </div>
              <div className="text-[#8b8ba0]">
                <strong className="text-[#c5a059]">Academy Title:</strong>{' '}
                <span className="text-[#e0e0e0]">{selectedNPC.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
