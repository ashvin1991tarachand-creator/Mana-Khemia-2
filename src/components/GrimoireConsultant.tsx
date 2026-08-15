import { useState } from 'react';
import { BookOpen, Send, Sparkles, Wand2, Lightbulb, Loader2, Award, FlaskConical } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export function GrimoireConsultant() {
  const [prompt, setPrompt] = useState('');
  const [characterFocus, setCharacterFocus] = useState('Raze');
  const [topicFocus, setTopicFocus] = useState('Alchemy Synthesis');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Greetings, Al-Revis student! I am the **Alchemical Grimoire of Al-Revis**, imbued with the teachings of Principal Zeppel and Flay Gunnar. Ask me any question regarding Mana Khemia 2 recipes, Ether Level optimization, Grow Book paths, boss tactics, or use the **Invention Lab** to concoct brand new recipes!'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Recipe Invention State
  const [customIngredients, setCustomIngredients] = useState('Dragon Scale, Holy Herb, Pure Water');
  const [desiredEffect, setDesiredEffect] = useState('Super Revival & Instant Burst Mode');
  const [customElement, setCustomElement] = useState('Light');
  const [inventedRecipe, setInventedRecipe] = useState<any>(null);
  const [isInventing, setIsInventing] = useState(false);

  const quickPrompts = [
    'How do I achieve 100 Ether Level on Tera Flame?',
    'What are the main story differences between Raze & Ulrika?',
    'How does the Grow Book work compared to traditional RPG levels?',
    'Best strategies for managing the Burst Gauge & Support actions'
  ];

  const handleAskGrimoire = async (queryText?: string) => {
    const textToSend = queryText || prompt;
    if (!textToSend.trim() || isLoading) return;

    sounds.playClick();
    const userMessage = textToSend;
    setPrompt('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/alchemy/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMessage,
          character: characterFocus,
          topic: topicFocus
        })
      });
      const data = await res.json();
      sounds.playSynthesisSuccess(false);
      setChatHistory(prev => [
        ...prev,
        { role: 'assistant', text: data.text || 'No record found in the grimoire archives.' }
      ]);
    } catch (err: any) {
      setChatHistory(prev => [
        ...prev,
        { role: 'assistant', text: 'Alchemical communication error: Could not commune with the Grimoire.' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInventRecipe = async () => {
    if (isInventing) return;
    sounds.playCauldronBubble();
    setIsInventing(true);
    setInventedRecipe(null);

    try {
      const res = await fetch('/api/alchemy/invent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ingredients: customIngredients.split(',').map(s => s.trim()),
          desiredEffect,
          element: customElement
        })
      });
      const data = await res.json();
      sounds.playSynthesisSuccess(true);
      setInventedRecipe(data.recipe);
    } catch (err) {
      console.error(err);
    } finally {
      setIsInventing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <BookOpen className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              AI Grimoire &amp; Synthesis Lab
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Gemini Alchemical Engine
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Consult the ancient archives of Al-Revis Academy for lore insights, tactical Grow Book planning, and experimental recipe formulation.
          </p>
        </div>
      </div>

      {/* Grid: AI Grimoire Chat (Left) vs Invention Lab (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive AI Grimoire */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#c5a05933]">
            <h3 className="text-base font-bold font-serif text-[#f0d9b5] uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
              <span>Academy Lore &amp; Synthesis Q&amp;A</span>
            </h3>

            {/* Focus selector */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#8b8ba0] font-serif uppercase tracking-wider text-[10px]">Focus:</span>
              <select
                id="grimoire-char-select"
                value={characterFocus}
                onChange={(e) => setCharacterFocus(e.target.value)}
                className="bg-[#12121a] border border-[#c5a05944] text-[#f0d9b5] text-xs rounded-lg px-2.5 py-1 font-mono focus:border-[#c5a059]"
              >
                <option value="Raze">Raze Route</option>
                <option value="Ulrika">Ulrika Route</option>
                <option value="General Lore">General Lore</option>
              </select>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                id={`quick-prompt-${idx}`}
                onClick={() => handleAskGrimoire(qp)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#12121a] hover:bg-[#c5a05922] text-[#8b8ba0] hover:text-[#f0d9b5] border border-[#2c2c3e] hover:border-[#c5a05944] transition text-left"
              >
                ✦ {qp}
              </button>
            ))}
          </div>

          {/* Chat Stream Window */}
          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2 py-2 scrollbar-thin">
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl text-xs space-y-1.5 ${
                  msg.role === 'user'
                    ? 'bg-[#c5a05922] border border-[#c5a059] text-[#f0d9b5] ml-6'
                    : 'bg-[#12121a] border border-[#2c2c3e] text-[#e0e0e0] mr-6'
                }`}
              >
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#c5a059] block">
                  {msg.role === 'user' ? 'Student Inquiry' : 'Al-Revis Grimoire'}
                </span>
                <div className="whitespace-pre-line leading-relaxed font-serif text-[13px]">
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#c5a05944] text-xs text-[#c5a059] flex items-center gap-2 font-serif">
                <Loader2 className="w-4 h-4 animate-spin text-[#c5a059]" />
                <span>Deciphering ancient alchemical scrolls...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="flex items-center gap-2 pt-2 border-t border-[#c5a05933]">
            <input
              id="grimoire-input-field"
              type="text"
              placeholder="Ask anything about Mana Khemia 2..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskGrimoire()}
              className="flex-1 bg-[#12121a] border border-[#2c2c3e] text-[#f0d9b5] text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#c5a059]"
            />
            <button
              id="grimoire-send-btn"
              onClick={() => handleAskGrimoire()}
              disabled={isLoading || !prompt.trim()}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ask</span>
            </button>
          </div>
        </div>

        {/* Right: Custom Alchemical Invention Studio */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#1a1a2e] border border-[#c5a05944] shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#c5a05933]">
            <Wand2 className="w-4 h-4 text-[#c5a059]" />
            <h3 className="text-base font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Recipe Invention Studio
            </h3>
          </div>

          <p className="text-xs text-[#8b8ba0] font-serif">
            Provide hypothetical reagents to simulate Gust-style recipe creation with E-Level profiles and Grow Book links.
          </p>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif">Reagents / Ingredients:</label>
              <input
                id="custom-reagents-input"
                type="text"
                value={customIngredients}
                onChange={(e) => setCustomIngredients(e.target.value)}
                className="w-full bg-[#12121a] border border-[#2c2c3e] text-[#f0d9b5] text-xs rounded-lg px-3 py-2 focus:border-[#c5a059] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif">Intended Alchemical Effect:</label>
              <input
                id="custom-effect-input"
                type="text"
                value={desiredEffect}
                onChange={(e) => setDesiredEffect(e.target.value)}
                className="w-full bg-[#12121a] border border-[#2c2c3e] text-[#f0d9b5] text-xs rounded-lg px-3 py-2 focus:border-[#c5a059] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-serif">Mana Element Affinity:</label>
              <select
                id="custom-element-select"
                value={customElement}
                onChange={(e) => setCustomElement(e.target.value)}
                className="w-full bg-[#12121a] border border-[#2c2c3e] text-[#f0d9b5] text-xs rounded-lg px-3 py-2 focus:border-[#c5a059] focus:outline-none font-mono"
              >
                <option value="Fire">Fire (Diemia)</option>
                <option value="Water">Water (Siren)</option>
                <option value="Wind">Wind (Nimbi)</option>
                <option value="Earth">Earth (Terra)</option>
                <option value="Light">Light (Dion)</option>
                <option value="Dark">Dark (Fanatos)</option>
              </select>
            </div>

            <button
              id="invent-recipe-execute-btn"
              onClick={handleInventRecipe}
              disabled={isInventing}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition hover:brightness-110 disabled:opacity-50"
            >
              {isInventing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FlaskConical className="w-4 h-4" />}
              <span>{isInventing ? 'Transmuting Idea...' : 'Formulate New Recipe'}</span>
            </button>
          </div>

          {/* Invented Recipe Outcome */}
          {inventedRecipe && (
            <div className="p-4 rounded-xl bg-[#12121a] border-2 border-[#c5a059] text-xs space-y-2 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#f0d9b5] font-serif text-sm uppercase tracking-wider">
                  {inventedRecipe.name}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#c5a05922] text-[#c5a059] font-mono border border-[#c5a05944]">
                  E-Level Target: {inventedRecipe.eLevelTarget}
                </span>
              </div>

              <p className="text-[11px] text-[#e0e0e0]">
                {inventedRecipe.description}
              </p>

              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-bold text-[#c5a059] uppercase block font-mono">
                  Synthesized Traits:
                </span>
                <div className="flex flex-wrap gap-1">
                  {(inventedRecipe.effects || []).map((eff: string, idx: number) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#1a1a2e] text-[#f0d9b5] border border-[#c5a05933]">
                      ✦ {eff}
                    </span>
                  ))}
                </div>
              </div>

              {inventedRecipe.flavorText && (
                <p className="text-[10px] text-[#8b8ba0] italic pt-1 border-t border-[#c5a05922] font-serif">
                  &quot;{inventedRecipe.flavorText}&quot;
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
