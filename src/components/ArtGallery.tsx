import { useState } from 'react';
import { GALLERY_ARTWORKS, GalleryArtwork } from '../data/artGalleryData';
import { sounds } from '../utils/soundEffects';
import {
  Image,
  Sparkles,
  Search,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Compass,
  Swords,
  FlaskConical,
  Award,
  Download,
  Share2
} from 'lucide-react';

interface ArtGalleryProps {
  onNavigateTab?: (tab: string) => void;
}

export function ArtGallery({ onNavigateTab }: ArtGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalArt, setActiveModalArt] = useState<GalleryArtwork | null>(null);

  const categories = [
    'All',
    'Key Visuals',
    'Protagonists & Party',
    'Environments & Cauldrons',
    'Combat & Bursts',
    'Concept Art & CGs'
  ];

  const filteredArtworks = GALLERY_ARTWORKS.filter((art) => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (art.japaneseTitle && art.japaneseTitle.includes(searchQuery)) ||
      art.characterOrSubject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (art: GalleryArtwork) => {
    sounds.playClick();
    setActiveModalArt(art);
  };

  const handleCloseModal = () => {
    sounds.playClick();
    setActiveModalArt(null);
  };

  const handleNextArt = () => {
    if (!activeModalArt) return;
    const currentIndex = filteredArtworks.findIndex((a) => a.id === activeModalArt.id);
    const nextIndex = (currentIndex + 1) % filteredArtworks.length;
    sounds.playClick();
    setActiveModalArt(filteredArtworks[nextIndex]);
  };

  const handlePrevArt = () => {
    if (!activeModalArt) return;
    const currentIndex = filteredArtworks.findIndex((a) => a.id === activeModalArt.id);
    const prevIndex = (currentIndex - 1 + filteredArtworks.length) % filteredArtworks.length;
    sounds.playClick();
    setActiveModalArt(filteredArtworks[prevIndex]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Image className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Mana Khemia 2 Visual Art &amp; CG Archives
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Gust Atelier Collection
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            High-resolution visual gallery featuring official key visuals, dual protagonist character portraits (Raze &amp; Ulrika), atelier workshop concept designs, and battle cutscene CGs.
          </p>
        </div>

        {/* Quick Shortcut Buttons */}
        {onNavigateTab && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onNavigateTab('characters')}
              className="px-3 py-1.5 rounded-lg bg-[#12121a] text-[#f0d9b5] border border-[#c5a05944] text-[11px] font-mono hover:border-[#c5a059] flex items-center gap-1.5 transition"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Characters</span>
            </button>
            <button
              onClick={() => onNavigateTab('synthesis')}
              className="px-3 py-1.5 rounded-lg bg-[#12121a] text-[#f0d9b5] border border-[#c5a05944] text-[11px] font-mono hover:border-[#c5a059] flex items-center gap-1.5 transition"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Cauldron</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8b8ba0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="art-gallery-search-input"
            type="text"
            placeholder="Search artworks, characters, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#1a1a2e] border border-[#2c2c3e] text-xs text-[#f0d9b5] rounded-xl focus:border-[#c5a059] focus:outline-none"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`art-cat-${cat.toLowerCase().replace(/[\s&]+/g, '-')}`}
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

      {/* Artwork Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtworks.map((art) => {
          return (
            <div
              key={art.id}
              id={`art-card-${art.id}`}
              onClick={() => handleOpenModal(art)}
              className="group relative rounded-2xl bg-[#1a1a2e] border border-[#2c2c3e] hover:border-[#c5a059] overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-black/40">
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent opacity-80" />

                {/* Aspect/Category badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#12121a]/90 backdrop-blur-sm text-[#c5a059] border border-[#c5a05944] text-[9px] font-mono uppercase font-bold shadow-sm">
                    {art.category}
                  </span>
                </div>

                {/* Hover zoom icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#12121a]/90 backdrop-blur-sm text-[#c5a059] border border-[#c5a05944] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Information Body */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-sm text-[#f0d9b5] font-serif uppercase tracking-wider group-hover:text-[#c5a059] transition-colors line-clamp-1">
                    {art.title}
                  </h3>
                  {art.japaneseTitle && (
                    <div className="text-[10px] text-[#8b8ba0] font-serif italic line-clamp-1">
                      {art.japaneseTitle}
                    </div>
                  )}
                  <p className="text-xs text-[#8b8ba0] font-serif mt-1.5 line-clamp-2 leading-relaxed">
                    {art.description}
                  </p>
                </div>

                {/* Tags & Subject */}
                <div className="pt-2 border-t border-[#2c2c3e] flex items-center justify-between text-[10px]">
                  <span className="text-[#c5a059] font-mono truncate max-w-[180px]">
                    {art.characterOrSubject}
                  </span>
                  <span className="text-[#8b8ba0] font-mono">
                    {art.tags.length} tags
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredArtworks.length === 0 && (
        <div className="text-center py-16 bg-[#1a1a2e] rounded-2xl border border-[#2c2c3e] space-y-3">
          <Image className="w-10 h-10 text-[#8b8ba0] mx-auto opacity-50" />
          <p className="text-sm text-[#f0d9b5] font-serif">No artwork matched your criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-1.5 rounded-lg bg-[#c5a059] text-[#12121a] text-xs font-bold uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      {activeModalArt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-[#1a1a2e] border-2 border-[#c5a059] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="close-lightbox-btn"
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#12121a]/90 text-[#c5a059] border border-[#c5a059] flex items-center justify-center hover:brightness-125 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev / Next Navigation */}
            <button
              id="prev-art-btn"
              onClick={handlePrevArt}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#12121a]/80 text-[#c5a059] border border-[#c5a05944] hover:border-[#c5a059] flex items-center justify-center transition hover:scale-105"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              id="next-art-btn"
              onClick={handleNextArt}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#12121a]/80 text-[#c5a059] border border-[#c5a05944] hover:border-[#c5a059] flex items-center justify-center transition hover:scale-105"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Left: Image Canvas */}
            <div className="md:w-3/5 bg-black flex items-center justify-center p-2 relative min-h-[300px] md:min-h-[500px]">
              <img
                src={activeModalArt.imageUrl}
                alt={activeModalArt.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Right: Detailed Art Dossier */}
            <div className="md:w-2/5 p-6 overflow-y-auto max-h-[50vh] md:max-h-[92vh] space-y-4 bg-gradient-to-b from-[#1a1a2e] to-[#12121a]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#c5a059] font-bold">
                  {activeModalArt.category} &bull; {activeModalArt.aspectRatio}
                </span>
                <h3 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider mt-1">
                  {activeModalArt.title}
                </h3>
                {activeModalArt.japaneseTitle && (
                  <p className="text-xs text-[#8b8ba0] font-serif italic mt-0.5">
                    {activeModalArt.japaneseTitle}
                  </p>
                )}
              </div>

              {/* Subject & Artist metadata */}
              <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#2c2c3e] space-y-1.5 text-xs font-mono">
                <div>
                  <span className="text-[#8b8ba0]">Featured Subject: </span>
                  <span className="text-[#f0d9b5] font-bold">{activeModalArt.characterOrSubject}</span>
                </div>
                <div>
                  <span className="text-[#8b8ba0]">Source / Studio: </span>
                  <span className="text-[#c5a059]">{activeModalArt.artistOrSource}</span>
                </div>
              </div>

              {/* Description & Narrative Lore */}
              <div className="space-y-2 text-xs font-serif leading-relaxed text-[#e0e0e0]">
                <p>{activeModalArt.description}</p>
                <div className="p-3 rounded-lg bg-[#c5a05915] border border-[#c5a05944] text-[#f0d9b5] space-y-1">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-[#c5a059] font-mono flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                    <span>In-Game Lore &amp; Atelier Context:</span>
                  </div>
                  <p>{activeModalArt.loreContext}</p>
                </div>
              </div>

              {/* Tag Cloud */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#8b8ba0] font-mono">
                  Archive Tags:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalArt.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#12121a] text-[#c5a059] border border-[#c5a05933] font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
