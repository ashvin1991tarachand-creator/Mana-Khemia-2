import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Swords, Shield, Zap, Flame, RefreshCw, Sparkles, Heart, Activity, Skull, Trophy } from 'lucide-react';
import { CHARACTERS } from '../data/gameData';
import { sounds } from '../utils/soundEffects';

interface BattleCard {
  id: string;
  name: string;
  isPlayer: boolean;
  element: string;
  portrait: string;
}

export function BurstBattleSimulator() {
  const [burstGauge, setBurstGauge] = useState<number>(35);
  const [isBurstActive, setIsBurstActive] = useState<boolean>(false);
  const [enemyHp, setEnemyHp] = useState<number>(3200);
  const maxEnemyHp = 4000;
  const [playerHp, setPlayerHp] = useState<number>(1400);
  const maxPlayerHp = 1500;
  const [turnCount, setTurnCount] = useState<number>(1);
  const [combatLogs, setCombatLogs] = useState<string[]>([
    'Encounter: Ancient Al-Revis Chimera appeared in the Mana Ruins!',
    'Raze and Ulrika enter the vanguard battle formation.'
  ]);

  const [activeVanguard, setActiveVanguard] = useState(CHARACTERS[0]); // Raze
  const [activeReserve, setActiveReserve] = useState(CHARACTERS[1]); // Ulrika
  const [supportCooldown, setSupportCooldown] = useState<number>(0);

  // Time Cards Timeline
  const [timelineCards, setTimelineCards] = useState<BattleCard[]>([
    { id: '1', name: 'Raze', isPlayer: true, element: 'Light', portrait: 'R' },
    { id: '2', name: 'Chimera', isPlayer: false, element: 'Dark', portrait: '👹' },
    { id: '3', name: 'Ulrika', isPlayer: true, element: 'Earth', portrait: 'U' },
    { id: '4', name: 'Chimera', isPlayer: false, element: 'Dark', portrait: '👹' },
  ]);

  const addLog = (msg: string) => {
    setCombatLogs(prev => [msg, ...prev.slice(0, 7)]);
  };

  const checkBurstState = (newGauge: number) => {
    if (newGauge >= 100 && !isBurstActive) {
      setIsBurstActive(true);
      sounds.playBurstMode();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.5 }
      });
      addLog('🔥 BURST MODE ACTIVATED! Damage Multiplier x3.0 & Finishers Unlocked!');
    }
  };

  // 1. Standard Attack Action
  const handleAttack = () => {
    sounds.playAttackStrike();
    const damageMultiplier = isBurstActive ? 3.0 : 1.0;
    const dmg = Math.round((280 + Math.random() * 80) * damageMultiplier);
    const newEnemyHp = Math.max(0, enemyHp - dmg);
    setEnemyHp(newEnemyHp);

    const gaugeGain = isBurstActive ? 0 : 15;
    const nextGauge = Math.min(100, burstGauge + gaugeGain);
    setBurstGauge(nextGauge);
    checkBurstState(nextGauge);

    addLog(`${activeVanguard.name} slashes with ${activeVanguard.weapon} for ${dmg} damage! (+15% Burst)`);

    // Enemy counter-attack if alive
    if (newEnemyHp > 0) {
      setTimeout(() => {
        enemyTurn();
      }, 700);
    } else {
      sounds.playSynthesisSuccess(true);
      addLog('🏆 VICTORY! Chimera defeated! 1,200 Cole and Dragon Scale acquired!');
    }
  };

  // 2. Support Attack Action (Swap in partner during combo)
  const handleSupportAttack = () => {
    if (supportCooldown > 0) return;
    sounds.playAttackStrike();

    const dmg = Math.round(350 + Math.random() * 120);
    const newEnemyHp = Math.max(0, enemyHp - dmg);
    setEnemyHp(newEnemyHp);

    const nextGauge = Math.min(100, burstGauge + 25);
    setBurstGauge(nextGauge);
    checkBurstState(nextGauge);

    // Swap vanguard and reserve
    const prevVanguard = activeVanguard;
    setActiveVanguard(activeReserve);
    setActiveReserve(prevVanguard);
    setSupportCooldown(1);

    addLog(`⚔️ SUPPORT ATTACK! ${activeReserve.name} tags in and executes combo strike for ${dmg} damage!`);

    if (newEnemyHp <= 0) {
      sounds.playSynthesisSuccess(true);
      addLog('🏆 VICTORY! Chimera defeated!');
    }
  };

  // 3. Support Guard Action (Block incoming hit)
  const handleSupportGuard = () => {
    sounds.playNodeUnlock();
    const reducedDmg = 60;
    setPlayerHp(prev => Math.max(0, prev - reducedDmg));
    const nextGauge = Math.min(100, burstGauge + 20);
    setBurstGauge(nextGauge);
    checkBurstState(nextGauge);

    addLog(`🛡️ SUPPORT GUARD! ${activeReserve.name} deflects incoming blow, reducing damage to ${reducedDmg}!`);
  };

  // 4. Intimate Burst Finisher
  const handleFinisher = () => {
    if (!isBurstActive) return;
    sounds.playSynthesisSuccess(true);
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.4 }
    });

    const finisherDmg = 2500;
    const newEnemyHp = Math.max(0, enemyHp - finisherDmg);
    setEnemyHp(newEnemyHp);
    setIsBurstActive(false);
    setBurstGauge(0);

    const finisherSkill = activeVanguard.skills.find(s => s.type === 'Finisher') || activeVanguard.skills[0];
    addLog(`💥 INTIMATE BURST: ${finisherSkill.name}! Cataclysmic Mana explosion deals ${finisherDmg} DAMAGE!`);

    if (newEnemyHp <= 0) {
      addLog('🏆 VICTORY! The Chimera was obliterated by the Burst Finisher!');
    }
  };

  // Enemy turn logic
  const enemyTurn = () => {
    sounds.playAttackStrike();
    const enemyDmg = Math.round(140 + Math.random() * 60);
    setPlayerHp(prev => Math.max(0, prev - enemyDmg));
    setTurnCount(prev => prev + 1);
    setSupportCooldown(prev => Math.max(0, prev - 1));
    addLog(`👹 Chimera casts Dark Venom Breath for ${enemyDmg} damage!`);
  };

  const handleResetBattle = () => {
    sounds.playClick();
    setEnemyHp(maxEnemyHp);
    setPlayerHp(maxPlayerHp);
    setBurstGauge(25);
    setIsBurstActive(false);
    setTurnCount(1);
    setSupportCooldown(0);
    setCombatLogs(['Battle Reset: Chimera re-engages at full strength!']);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Swords className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Burst Combat Simulator
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Time Cards &amp; Support Rotation
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Simulate the signature <strong className="text-[#f0d9b5]">Support Attack</strong>, <strong className="text-[#f0d9b5]">Support Guard</strong>, and <strong className="text-[#f0d9b5]">Burst Gauge</strong> combat flow of Mana Khemia 2. Build the gauge to trigger Burst Mode and unleash devastating Intimate Finishers!
          </p>
        </div>

        <button
          id="reset-battle-btn"
          onClick={handleResetBattle}
          className="px-4 py-2 rounded-lg bg-[#12121a] border border-[#c5a05944] text-xs font-bold uppercase tracking-wider text-[#f0d9b5] hover:border-[#c5a059] flex items-center gap-2 transition"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Reset Encounter</span>
        </button>
      </div>

      {/* Time Card Timeline Bar */}
      <div className="p-4 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-lg space-y-2">
        <div className="flex items-center justify-between text-xs text-[#8b8ba0]">
          <span className="font-serif uppercase font-bold tracking-[0.2em] text-[#c5a059] text-[10px]">Alchemical Turn Timeline (Time Cards)</span>
          <span className="font-mono text-[#f0d9b5] font-bold">Turn {turnCount}</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {timelineCards.map((card, index) => (
            <div
              key={card.id + index}
              className={`px-3 py-2 rounded-xl border flex items-center gap-2.5 flex-shrink-0 text-xs font-bold uppercase tracking-wider ${
                card.isPlayer
                  ? 'bg-[#c5a05922] border-[#c5a059] text-[#f0d9b5]'
                  : 'bg-[#12121a] border-[#2c2c3e] text-[#8b8ba0]'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-[#12121a] border border-[#c5a05933] flex items-center justify-center font-bold text-xs text-[#c5a059]">
                {card.portrait}
              </span>
              <span>{card.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Battle Arena: Boss & Party Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Boss & Status */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl relative flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Skull className="w-5 h-5 text-[#c5a059]" />
                  <h3 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                    Ancient Al-Revis Chimera
                  </h3>
                </div>
                <span className="text-xs text-[#8b8ba0] font-mono">
                  Mana Ruins &bull; Level 45 Boss &bull; Element: Dark/Fire
                </span>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#12121a] text-[#f0d9b5] border border-[#c5a05944]">
                {enemyHp} / {maxEnemyHp} HP
              </span>
            </div>

            {/* Boss HP Bar */}
            <div className="w-full h-3.5 bg-[#12121a] rounded-full overflow-hidden border border-[#c5a05933] p-0.5">
              <div
                className="h-full bg-gradient-to-r from-[#c5a059] via-rose-600 to-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${(enemyHp / maxEnemyHp) * 100}%` }}
              />
            </div>
          </div>

          {/* Visual Monster Representation */}
          <div className="py-12 flex flex-col items-center justify-center">
            <div className={`w-36 h-36 rounded-3xl bg-gradient-to-br from-[#12121a] via-[#2c2c3e] to-[#12121a] border-2 flex items-center justify-center text-5xl shadow-2xl transition-transform ${
              enemyHp <= 0 ? 'opacity-30 grayscale' : 'animate-pulse border-[#c5a059]'
            }`}>
              {enemyHp <= 0 ? '💀' : '👹'}
            </div>
            {enemyHp <= 0 && (
              <span className="text-sm font-bold text-[#c5a059] font-serif uppercase tracking-widest mt-3">
                DEFEATED
              </span>
            )}
          </div>

          {/* Combat Log */}
          <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#c5a05933] text-xs font-mono space-y-1.5 max-h-36 overflow-y-auto">
            {combatLogs.map((log, i) => (
              <div key={i} className={`text-[11px] ${i === 0 ? 'text-[#f0d9b5] font-bold' : 'text-[#8b8ba0]'}`}>
                &gt; {log}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Player Formation & Burst Actions */}
        <div className="lg:col-span-6 space-y-4">
          {/* Burst Gauge Component */}
          <div className={`p-5 rounded-2xl border-2 shadow-xl transition-all ${
            isBurstActive
              ? 'bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-[#c5a059] shadow-[0_0_25px_rgba(197,160,89,0.4)] animate-pulse'
              : 'bg-[#1a1a2e] border-[#c5a05944]'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Flame className={`w-5 h-5 ${isBurstActive ? 'text-[#c5a059] animate-bounce' : 'text-[#8b8ba0]'}`} />
                <span className="font-serif font-bold text-sm uppercase tracking-wider text-[#f0d9b5]">
                  {isBurstActive ? 'BURST MODE ACTIVE (3.0x ATK)!' : 'Burst Gauge'}
                </span>
              </div>
              <span className="text-sm font-mono font-bold text-[#c5a059]">
                {burstGauge}%
              </span>
            </div>

            <div className="w-full h-4 bg-[#12121a] rounded-full overflow-hidden border border-[#c5a05933] p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isBurstActive
                    ? 'bg-gradient-to-r from-[#c5a059] via-[#f0d9b5] to-[#c5a059] shadow-lg shadow-[#c5a059]/50'
                    : 'bg-gradient-to-r from-[#8d6e35] to-[#c5a059]'
                }`}
                style={{ width: `${burstGauge}%` }}
              />
            </div>
          </div>

          {/* Vanguard & Reserve Cards */}
          <div className="grid grid-cols-2 gap-3">
            {/* Vanguard Member */}
            <div className="p-4 rounded-2xl bg-[#12121a] border border-[#c5a059] space-y-2">
              <span className="text-[9px] uppercase font-serif tracking-[0.2em] text-[#c5a059] block font-bold">
                Active Vanguard
              </span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#c5a059] bg-[#c5a05922] flex items-center justify-center text-[#c5a059] font-bold font-serif">
                  {activeVanguard.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#f0d9b5] uppercase tracking-wide">{activeVanguard.fullName}</h4>
                  <span className="text-[10px] text-[#8b8ba0]">{activeVanguard.weapon}</span>
                </div>
              </div>
              <div className="text-[11px] font-mono text-[#f0d9b5] pt-1 font-bold">
                HP: {playerHp} / {maxPlayerHp}
              </div>
            </div>

            {/* Reserve Bench Member */}
            <div className="p-4 rounded-2xl bg-[#12121a] border border-[#2c2c3e] space-y-2">
              <span className="text-[9px] uppercase font-serif tracking-[0.2em] text-[#8b8ba0] block font-bold">
                Support Reserve (Bench)
              </span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#2c2c3e] bg-[#2c2c3e] flex items-center justify-center text-[#8b8ba0] font-bold font-serif">
                  {activeReserve.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-[#8b8ba0] uppercase tracking-wide">{activeReserve.fullName}</h4>
                  <span className="text-[10px] text-[#8b8ba0]/70">Ready for Support Tag</span>
                </div>
              </div>
              <div className="text-[11px] font-mono text-[#c5a059] pt-1">
                Tag Ready: {supportCooldown === 0 ? '✓ READY' : 'COOLDOWN'}
              </div>
            </div>
          </div>

          {/* Action Command Center */}
          <div className="p-5 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Execute Battle Command
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                id="battle-attack-btn"
                onClick={handleAttack}
                disabled={enemyHp <= 0}
                className="py-3 px-4 rounded-lg bg-[#2c2c3e] hover:bg-[#3c3c50] text-[#f0d9b5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#c5a05944] transition shadow-md disabled:opacity-50"
              >
                <Swords className="w-4 h-4 text-[#c5a059]" />
                <span>Vanguard Strike (+15%)</span>
              </button>

              <button
                id="battle-support-attack-btn"
                onClick={handleSupportAttack}
                disabled={enemyHp <= 0 || supportCooldown > 0}
                className="py-3 px-4 rounded-lg bg-[#2c2c3e] hover:bg-[#3c3c50] text-[#f0d9b5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#c5a05944] transition shadow-md disabled:opacity-50"
              >
                <Zap className="w-4 h-4 text-[#c5a059]" />
                <span>Support Tag (+25%)</span>
              </button>

              <button
                id="battle-support-guard-btn"
                onClick={handleSupportGuard}
                disabled={enemyHp <= 0}
                className="py-3 px-4 rounded-lg bg-[#12121a] hover:bg-[#2c2c3e] text-[#8b8ba0] hover:text-[#f0d9b5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#2c2c3e] transition disabled:opacity-50"
              >
                <Shield className="w-4 h-4 text-[#c5a059]" />
                <span>Support Guard Block</span>
              </button>

              <button
                id="battle-finisher-btn"
                onClick={handleFinisher}
                disabled={!isBurstActive || enemyHp <= 0}
                className="py-3 px-4 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#c5a059]/30 transition disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110"
              >
                <Sparkles className="w-4 h-4" />
                <span>INTIMATE BURST FINISHER</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
