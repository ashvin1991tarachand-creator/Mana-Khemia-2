import { useState } from 'react';
import { DUNGEON_ZONES, INGREDIENTS } from '../data/gameData';
import { DungeonZone } from '../types';
import { sounds } from '../utils/soundEffects';
import {
  Compass,
  MapPin,
  Sparkles,
  ShieldAlert,
  Pickaxe,
  Waves,
  Feather,
  Flame,
  CheckCircle2,
  Skull,
  Award
} from 'lucide-react';

interface WorldDungeonsProps {
  onCollectMaterial?: (materialId: string, count: number) => void;
  onEarnCole?: (amount: number) => void;
}

export function WorldDungeons({ onCollectMaterial, onEarnCole }: WorldDungeonsProps) {
  const [selectedZone, setSelectedZone] = useState<DungeonZone>(DUNGEON_ZONES[0]);
  const [isGathering, setIsGathering] = useState<boolean>(false);
  const [gatheringLog, setGatheringLog] = useState<string[]>([]);
  const [harvestedItems, setHarvestedItems] = useState<{ name: string; count: number }[]>([]);

  const handleSelectZone = (zone: DungeonZone) => {
    sounds.playClick();
    setSelectedZone(zone);
    setGatheringLog([]);
    setHarvestedItems([]);
  };

  const handleStartExpedition = () => {
    sounds.playSynthesis();
    setIsGathering(true);
    setGatheringLog([`Embarking on alchemical gathering expedition to ${selectedZone.name}...`]);
    setHarvestedItems([]);

    setTimeout(() => {
      // Pick 2-3 random materials from this zone
      const collected: { name: string; count: number }[] = [];
      const logs: string[] = [];

      selectedZone.gatheringMaterials.forEach(matName => {
        const count = Math.floor(Math.random() * 2) + 1;
        collected.push({ name: matName, count });
        logs.push(`✦ Harvested ${count}x ${matName} at a glowing resource node!`);
        
        const matchedIng = INGREDIENTS.find(i => i.name.toLowerCase().includes(matName.toLowerCase()));
        if (matchedIng && onCollectMaterial) {
          onCollectMaterial(matchedIng.id, count);
        }
      });

      const bonusCole = Math.floor(Math.random() * 150) + 100;
      logs.push(`✦ Subjugated roaming local monsters and claimed ${bonusCole} Cole!`);
      if (onEarnCole) {
        onEarnCole(bonusCole);
      }

      setGatheringLog(prev => [...prev, ...logs, '✓ Expedition successfully concluded. Materials safely stowed in Workshop trunk!']);
      setHarvestedItems(collected);
      setIsGathering(false);
      sounds.playGradeUp();
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Compass className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Al-Revis World Dungeons &amp; Gathering Atlas
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Field Exploration
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Deploy your workshop team across Al-Revis territory, brave extreme atmospheric zones, and excavate rare alchemical reagents for the Cauldron.
          </p>
        </div>
      </div>

      {/* Grid: Dungeon Selector & Map (Left) vs Zone Intelligence & Gathering Console (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Explorable Zones List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Identified Gathering Sectors ({DUNGEON_ZONES.length})
            </h3>
            <span className="text-[10px] text-[#8b8ba0] font-mono">Select Destination</span>
          </div>

          <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
            {DUNGEON_ZONES.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              return (
                <button
                  key={zone.id}
                  id={`dungeon-btn-${zone.id}`}
                  onClick={() => handleSelectZone(zone)}
                  className={`w-full text-left p-4 rounded-xl border transition-all space-y-2 ${
                    isSelected
                      ? 'bg-[#c5a05922] border-2 border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.25)]'
                      : 'bg-[#1a1a2e] border-[#2c2c3e] hover:border-[#c5a05944]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-4 h-4 ${isSelected ? 'text-[#c5a059]' : 'text-[#8b8ba0]'}`} />
                      <span className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider">
                        {zone.name}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933]">
                      Rec. Lv {zone.recommendedLevel}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#8b8ba0]">
                    <span className="font-serif italic">{zone.japaneseName}</span>
                    <span className="font-mono text-[#f0d9b5]">{zone.chapterUnlocked}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Zone Detailed Intelligence & Interactive Gathering */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-6 rounded-2xl bg-gradient-to-br ${selectedZone.bgGradient} border-2 border-[#c5a05944] shadow-2xl space-y-5 relative overflow-hidden`}>
            {/* Header of zone */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#c5a05933]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                  {selectedZone.chapterUnlocked} &bull; {selectedZone.japaneseName}
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-0.5">
                  {selectedZone.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 rounded-full bg-[#12121a] text-[#c5a059] border border-[#c5a059] font-mono font-bold flex items-center gap-1.5 shadow-sm">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Target Lv. {selectedZone.recommendedLevel}</span>
                </span>
              </div>
            </div>

            {/* Description & Environment */}
            <div className="space-y-2">
              <p className="text-xs text-[#e0e0e0] leading-relaxed font-serif bg-[#12121a]/80 p-4 rounded-xl border border-[#c5a05922]">
                {selectedZone.description}
              </p>
              <div className="text-[11px] text-[#8b8ba0] flex items-center gap-2 px-1">
                <Compass className="w-3.5 h-3.5 text-[#c5a059]" />
                <span><strong>Terrain / Climate:</strong> {selectedZone.environment}</span>
              </div>
              {selectedZone.specialCondition && (
                <div className="text-[11px] text-[#f0d9b5] bg-[#c5a05922] border border-[#c5a059] px-3 py-1.5 rounded-lg flex items-center gap-2 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>{selectedZone.specialCondition}</span>
                </div>
              )}
            </div>

            {/* Gathering Materials & Threat Profile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Materials */}
              <div className="p-4 rounded-xl bg-[#12121a]/90 border border-[#2c2c3e] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                  <Pickaxe className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Primary Alchemical Yields:</span>
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedZone.gatheringMaterials.map((mat, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2.5 py-1 rounded bg-[#1a1a2e] text-[#f0d9b5] border border-[#c5a05933] font-mono flex items-center gap-1"
                    >
                      ✦ {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Threat & Boss */}
              <div className="p-4 rounded-xl bg-[#12121a]/90 border border-[#2c2c3e] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif flex items-center gap-1.5">
                  <Skull className="w-3.5 h-3.5 text-red-400" />
                  <span>Zone Apex Entity / Boss:</span>
                </span>
                <div className="text-xs font-bold text-red-300 font-serif pt-0.5">
                  {selectedZone.bossName}
                </div>
                <div className="text-[10px] text-[#8b8ba0]">
                  Local Enemies: {selectedZone.enemies.join(', ')}
                </div>
              </div>
            </div>

            {/* Expedition Action Button */}
            <div className="pt-2">
              <button
                id={`start-expedition-${selectedZone.id}`}
                onClick={handleStartExpedition}
                disabled={isGathering}
                className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl hover:brightness-110 transition disabled:opacity-50"
              >
                {isGathering ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-[#12121a]" />
                    <span>Harvesting Resources &amp; Surveying Leylines...</span>
                  </>
                ) : (
                  <>
                    <Pickaxe className="w-4 h-4 text-[#12121a]" />
                    <span>Launch Gathering Expedition to {selectedZone.name}</span>
                  </>
                )}
              </button>
            </div>

            {/* Expedition Feed Log */}
            {gatheringLog.length > 0 && (
              <div className="p-4 rounded-xl bg-[#12121a] border border-[#c5a05944] space-y-2 animate-in fade-in duration-300">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-mono block">
                  Expedition Dispatch Report
                </span>
                <div className="space-y-1 text-xs font-serif text-[#e0e0e0]">
                  {gatheringLog.map((log, i) => (
                    <div key={i} className="leading-relaxed">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
