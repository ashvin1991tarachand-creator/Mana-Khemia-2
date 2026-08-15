import { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  Legend,
  PieChart,
  Pie
} from 'recharts';
import {
  BarChart3,
  Sparkles,
  TrendingUp,
  Award,
  FlaskConical,
  Filter,
  Layers,
  Flame,
  Droplets,
  Wind,
  Sun,
  Moon,
  Zap,
  CheckCircle2,
  PieChart as PieIcon,
  RefreshCw
} from 'lucide-react';
import { AlchemyRecipe, ElementType, ItemCategory } from '../types';
import { RECIPES } from '../data/gameData';
import { sounds } from '../utils/soundEffects';

interface SynthesisAnalyticsProps {
  synthesizedRecipeIds: Set<string>;
  synthesisFrequency: Record<string, number>;
  onSynthesizeSample?: (recipeId: string) => void;
  onNavigateToCauldron?: (recipeId: string) => void;
}

const ELEMENT_COLORS: Record<string, string> = {
  Fire: '#f43f5e',
  Water: '#38bdf8',
  Wind: '#34d399',
  Earth: '#fbbf24',
  Light: '#a5b4fc',
  Dark: '#c084fc',
  Lightning: '#facc15',
  Ice: '#67e8f9',
  Physical: '#94a3b8',
  Neutral: '#cbd5e1'
};

export function SynthesisAnalytics({
  synthesizedRecipeIds,
  synthesisFrequency,
  onSynthesizeSample,
  onNavigateToCauldron
}: SynthesisAnalyticsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | 'All'>('All');
  const [selectedElement, setSelectedElement] = useState<ElementType | 'All'>('All');
  const [sortBy, setSortBy] = useState<'frequency' | 'eLevel' | 'name'>('frequency');
  const [itemLimit, setItemLimit] = useState<number>(8);
  const [activeChartTab, setActiveChartTab] = useState<'bar' | 'elemental' | 'table'>('bar');
  const [hoveredBar, setHoveredBar] = useState<any | null>(null);

  // Prepare full data list
  const fullChartData = useMemo(() => {
    return RECIPES.map((recipe) => {
      const isSynthesized = synthesizedRecipeIds.has(recipe.id);
      // If in synthesized set, at least count 1 or its recorded frequency
      const count = synthesisFrequency[recipe.id] ?? (isSynthesized ? 1 : 0);
      const estColeYield = count * (recipe.targetELevel * 4 + 50);

      return {
        id: recipe.id,
        name: recipe.name,
        category: recipe.category,
        element: recipe.element,
        targetELevel: recipe.targetELevel,
        count: count,
        isSynthesized: isSynthesized,
        estColeYield: estColeYield,
        growBookBonus: recipe.growBookLink?.statBoost || 'General Mastery',
        color: ELEMENT_COLORS[recipe.element] || '#c5a059',
        recipeRef: recipe
      };
    });
  }, [synthesizedRecipeIds, synthesisFrequency]);

  // Filter and Sort
  const filteredData = useMemo(() => {
    let list = fullChartData.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchElem = selectedElement === 'All' || item.element === selectedElement;
      return matchCat && matchElem;
    });

    if (sortBy === 'frequency') {
      list.sort((a, b) => b.count - a.count || b.targetELevel - a.targetELevel);
    } else if (sortBy === 'eLevel') {
      list.sort((a, b) => b.targetELevel - a.targetELevel);
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (itemLimit > 0) {
      return list.slice(0, itemLimit);
    }
    return list;
  }, [fullChartData, selectedCategory, selectedElement, sortBy, itemLimit]);

  // Overall Statistics
  const totalCrafts = useMemo(() => {
    return Object.values(synthesisFrequency).reduce((acc, c) => acc + c, 0) || synthesizedRecipeIds.size;
  }, [synthesisFrequency, synthesizedRecipeIds]);

  const uniqueDiscoveredCount = synthesizedRecipeIds.size;
  const totalRecipesCount = RECIPES.length;
  const discoveryPercentage = Math.round((uniqueDiscoveredCount / totalRecipesCount) * 100);

  // Most crafted item
  const mostCraftedItem = useMemo(() => {
    if (fullChartData.length === 0) return null;
    const sorted = [...fullChartData].sort((a, b) => b.count - a.count);
    return sorted[0]?.count > 0 ? sorted[0] : null;
  }, [fullChartData]);

  // Element breakdown for Pie Chart
  const elementalDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    fullChartData.forEach(item => {
      if (item.count > 0) {
        counts[item.element] = (counts[item.element] || 0) + item.count;
      }
    });

    return Object.entries(counts).map(([element, count]) => ({
      name: `${element} Mana`,
      value: count,
      color: ELEMENT_COLORS[element] || '#c5a059'
    }));
  }, [fullChartData]);

  // Calculate Alchemical Mastery Rank
  const masteryRank = useMemo(() => {
    if (totalCrafts >= 30 && discoveryPercentage >= 90) return { title: 'Grand Alchemist of the Fallen Era', grade: 'S+' };
    if (totalCrafts >= 15 && discoveryPercentage >= 60) return { title: 'Senior Al-Revis Researcher', grade: 'A' };
    if (totalCrafts >= 8 && discoveryPercentage >= 35) return { title: 'Journeyman Synthesist', grade: 'B' };
    if (totalCrafts >= 3) return { title: 'Al-Revis Apprentice', grade: 'C' };
    return { title: 'Novice Student', grade: 'D' };
  }, [totalCrafts, discoveryPercentage]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3.5 rounded-xl bg-[#12121a] border-2 border-[#c5a059] shadow-2xl space-y-1.5 text-xs font-serif max-w-xs">
          <div className="flex items-center justify-between gap-3 border-b border-[#c5a05933] pb-1.5">
            <span className="font-bold text-[#f0d9b5] text-sm">{data.name}</span>
            <span
              className="text-[10px] px-2 py-0.5 rounded font-mono font-bold"
              style={{ backgroundColor: `${data.color}22`, color: data.color, border: `1px solid ${data.color}44` }}
            >
              {data.element}
            </span>
          </div>

          <div className="space-y-1 text-[#e0e0e0] font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-[#8b8ba0]">Total Synthesized:</span>
              <strong className="text-amber-300 font-bold">{data.count} batch{data.count !== 1 ? 'es' : ''}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8ba0]">Target E-Level:</span>
              <strong className="text-[#c5a059]">{data.targetELevel}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8ba0]">Category:</span>
              <span className="text-[#f0d9b5]">{data.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b8ba0]">Grow Book Synergy:</span>
              <span className="text-emerald-400 font-medium truncate max-w-[130px]">{data.growBookBonus}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#c5a05944]">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-md">
              <BarChart3 className="w-4 h-4 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                Alchemical Synthesis Frequency &amp; Progress Analytics
              </h3>
              <span className="text-[10px] text-[#8b8ba0] uppercase tracking-[0.2em] font-mono font-semibold">
                Al-Revis Laboratory Data Matrix &bull; Recharts Visualization
              </span>
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-[#12121a] p-1 rounded-xl border border-[#c5a05944] self-start sm:self-auto">
          <button
            id="chart-mode-bar"
            onClick={() => {
              sounds.playClick();
              setActiveChartTab('bar');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
              activeChartTab === 'bar'
                ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Frequency Chart</span>
          </button>
          <button
            id="chart-mode-elemental"
            onClick={() => {
              sounds.playClick();
              setActiveChartTab('elemental');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
              activeChartTab === 'elemental'
                ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            <span>Elemental Split</span>
          </button>
          <button
            id="chart-mode-table"
            onClick={() => {
              sounds.playClick();
              setActiveChartTab('table');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
              activeChartTab === 'table'
                ? 'bg-[#c5a059] text-[#12121a] font-bold shadow-md'
                : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Summary Matrix</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Total Syntheses */}
        <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-1">
          <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1">
            <FlaskConical className="w-3 h-3 text-amber-400" />
            <span>Total Crafting Runs</span>
          </span>
          <div className="text-xl font-serif font-bold text-[#f0d9b5]">
            {totalCrafts} <span className="text-xs text-[#8b8ba0] font-mono">batches</span>
          </div>
        </div>

        {/* Unique Discoveries */}
        <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-1">
          <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Catalog Progress</span>
          </span>
          <div className="text-xl font-serif font-bold text-[#f0d9b5] flex items-center gap-2">
            <span>{discoveryPercentage}%</span>
            <span className="text-[10px] text-[#8b8ba0] font-mono">({uniqueDiscoveredCount}/{totalRecipesCount})</span>
          </div>
        </div>

        {/* Most Crafted Item */}
        <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-1">
          <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span>Top Synthesized Item</span>
          </span>
          <div className="text-xs font-serif font-bold text-emerald-300 truncate">
            {mostCraftedItem ? `${mostCraftedItem.name} (${mostCraftedItem.count}x)` : 'None Crafted Yet'}
          </div>
        </div>

        {/* Mastery Rank */}
        <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#c5a05944] space-y-1">
          <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold flex items-center gap-1">
            <Award className="w-3 h-3 text-[#c5a059]" />
            <span>Alchemist Rank</span>
          </span>
          <div className="text-xs font-serif font-bold text-amber-300 flex items-center gap-1.5 truncate">
            <span className="px-1.5 py-0.2 rounded bg-amber-500/20 border border-amber-400/40 text-[10px] font-mono font-bold">
              {masteryRank.grade}
            </span>
            <span className="truncate">{masteryRank.title}</span>
          </div>
        </div>
      </div>

      {/* Control Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#12121a] border border-[#2c2c3e]">
        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
          <span className="text-[10px] uppercase font-mono text-[#8b8ba0] font-bold pr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-[#c5a059]" />
            <span>Category:</span>
          </span>
          {['All', 'Consumables', 'Weapons', 'Armor', 'Accessories', 'Synthesis Materials'].map(cat => (
            <button
              key={cat}
              id={`filter-analytics-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => {
                sounds.playClick();
                setSelectedCategory(cat as any);
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-[#c5a059] text-[#12121a] font-bold'
                  : 'text-[#8b8ba0] hover:text-[#f0d9b5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort & Limit */}
        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-[#8b8ba0] font-mono">Sort:</span>
            <select
              id="analytics-sort-select"
              value={sortBy}
              onChange={(e) => {
                sounds.playClick();
                setSortBy(e.target.value as any);
              }}
              className="bg-[#1a1a2e] border border-[#2c2c3e] rounded px-2 py-1 text-xs text-[#f0d9b5] font-mono focus:outline-none focus:border-[#c5a059]"
            >
              <option value="frequency">Most Synthesized</option>
              <option value="eLevel">Highest E-Level</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] text-[#8b8ba0] font-mono">Show:</span>
            <select
              id="analytics-limit-select"
              value={itemLimit}
              onChange={(e) => {
                sounds.playClick();
                setItemLimit(Number(e.target.value));
              }}
              className="bg-[#1a1a2e] border border-[#2c2c3e] rounded px-2 py-1 text-xs text-[#f0d9b5] font-mono focus:outline-none focus:border-[#c5a059]"
            >
              <option value={5}>Top 5</option>
              <option value={8}>Top 8</option>
              <option value={12}>Top 12</option>
              <option value={0}>All Items</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Chart Visualization */}
      {activeChartTab === 'bar' && (
        <div className="space-y-3">
          <div className="h-[360px] w-full bg-[#12121a]/80 p-3 sm:p-4 rounded-xl border border-[#2c2c3e]">
            {filteredData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-2 text-[#8b8ba0]">
                <FlaskConical className="w-10 h-10 text-[#c5a05944]" />
                <p className="text-xs font-serif">No recipes match the selected filters.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={filteredData}
                  margin={{ top: 20, right: 30, left: 10, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#2c2c3e" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#8b8ba0"
                    fontSize={11}
                    tickLine={false}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                  />
                  <YAxis
                    stroke="#8b8ba0"
                    fontSize={11}
                    tickLine={false}
                    allowDecimals={false}
                    label={{
                      value: 'Times Synthesized',
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#c5a059',
                      fontSize: 11,
                      style: { textAnchor: 'middle' }
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(197, 160, 89, 0.08)' }} />
                  <Bar
                    dataKey="count"
                    name="Synthesis Count"
                    radius={[6, 6, 0, 0]}
                    onMouseEnter={(data) => setHoveredBar(data)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {filteredData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        stroke="#12121a"
                        strokeWidth={1.5}
                        fillOpacity={entry.count === 0 ? 0.3 : 0.88}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8b8ba0] font-mono px-1">
            <span>
              💡 Color corresponds to item Mana element:
              <strong className="text-rose-400 ml-1">■ Fire</strong>
              <strong className="text-sky-400 ml-1">■ Water</strong>
              <strong className="text-emerald-400 ml-1">■ Wind</strong>
              <strong className="text-amber-400 ml-1">■ Earth</strong>
              <strong className="text-indigo-300 ml-1">■ Light</strong>
              <strong className="text-purple-400 ml-1">■ Dark</strong>
            </span>
            <span>Hover bars for detailed E-Level &amp; Grow Book synergies</span>
          </div>
        </div>
      )}

      {/* Elemental Distribution Breakdown Tab */}
      {activeChartTab === 'elemental' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="h-[300px] w-full bg-[#12121a]/80 p-4 rounded-xl border border-[#2c2c3e] flex items-center justify-center">
            {elementalDistribution.length === 0 ? (
              <div className="text-center text-xs text-[#8b8ba0] font-serif">
                Synthesize items to populate the elemental affinity matrix.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={elementalDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {elementalDistribution.map((entry, index) => (
                      <Cell key={`pie-cell-${index}`} fill={entry.color} stroke="#12121a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any, name: any) => [`${value} items`, name]}
                    contentStyle={{ backgroundColor: '#12121a', borderColor: '#c5a059', borderRadius: '8px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c5a059] font-serif">
              Elemental Harmony &amp; Cauldron Tuning
            </h4>
            <p className="text-xs text-[#8b8ba0] font-serif leading-relaxed">
              In Mana Khemia 2, balancing the elemental composition of your synthesized gear unlocks cross-character Intimate Strikes and maximizes Grow Book node synchronization.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {elementalDistribution.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#12121a] border border-[#2c2c3e] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#f0d9b5]">{item.name}</span>
                  </div>
                  <strong className="text-[#c5a059]">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Summary Matrix Table Tab */}
      {activeChartTab === 'table' && (
        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          <div className="rounded-xl overflow-hidden border border-[#2c2c3e] bg-[#12121a]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#1a1a2e] text-[#c5a059] font-mono text-[10px] uppercase tracking-wider border-b border-[#2c2c3e]">
                <tr>
                  <th className="p-3">Recipe Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Element</th>
                  <th className="p-3 text-center">E-Level</th>
                  <th className="p-3 text-center">Craft Count</th>
                  <th className="p-3">Grow Book Synergy</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2c2c3e] font-serif">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-[#c5a05911] transition">
                    <td className="p-3 font-bold text-[#f0d9b5] flex items-center gap-2">
                      {item.isSynthesized && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                      <span>{item.name}</span>
                    </td>
                    <td className="p-3 text-[#8b8ba0] font-mono text-[11px]">{item.category}</td>
                    <td className="p-3">
                      <span
                        className="text-[10px] px-2 py-0.5 rounded font-mono font-bold"
                        style={{ backgroundColor: `${item.color}22`, color: item.color }}
                      >
                        {item.element}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono font-bold text-[#c5a059]">{item.targetELevel}</td>
                    <td className="p-3 text-center font-mono font-bold text-amber-300">{item.count}</td>
                    <td className="p-3 text-emerald-400 font-mono text-[11px]">{item.growBookBonus}</td>
                    <td className="p-3 text-right">
                      {onNavigateToCauldron && (
                        <button
                          id={`table-craft-btn-${item.id}`}
                          onClick={() => {
                            sounds.playClick();
                            onNavigateToCauldron(item.id);
                          }}
                          className="px-2.5 py-1 rounded bg-[#c5a05922] text-[#f0d9b5] hover:bg-[#c5a059] hover:text-[#12121a] border border-[#c5a059] font-mono text-[10px] font-bold transition"
                        >
                          Load in Cauldron
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quick Test Synthesizer Action Footer */}
      {onSynthesizeSample && (
        <div className="pt-3 border-t border-[#2c2c3e] flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[11px] text-[#8b8ba0] font-serif">
            Simulate quick laboratory batch synthesis to test chart frequency updates:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {['healing_jar', 'uni_bag', 'flame_ring', 'tera_bomb'].map((rId) => {
              const r = RECIPES.find(rec => rec.id === rId);
              if (!r) return null;
              return (
                <button
                  key={rId}
                  id={`quick-craft-btn-${rId}`}
                  onClick={() => {
                    sounds.playSynthesisSuccess();
                    onSynthesizeSample(rId);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#12121a] hover:bg-amber-500/20 text-[#f0d9b5] hover:text-amber-300 border border-[#2c2c3e] hover:border-amber-400 font-mono text-[10px] transition flex items-center gap-1"
                >
                  <RefreshCw className="w-2.5 h-2.5 text-amber-400" />
                  <span>+1 {r.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
