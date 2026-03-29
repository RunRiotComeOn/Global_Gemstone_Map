import React, { useState, useMemo } from 'react';
import GemstoneMap from './components/GemstoneMap';
import GemstoneDetails from './components/GemstoneDetails';
import GemstoneFilters, { FilterState } from './components/GemstoneFilters';
import { GemstoneOrigin, gemstones, origins } from './data/gemstones';
import { Diamond, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from './contexts/LanguageContext';

export default function App() {
  const { language, toggleLanguage, t } = useLanguage();
  const [selectedOriginId, setSelectedOriginId] = useState<string | null>(null);
  const [selectedGemstoneId, setSelectedGemstoneId] = useState<string | null>(null);
  
  const [filters, setFilters] = useState<FilterState>({
    colorCategory: [],
    rarity: [],
    composition: [],
    symbolism: []
  });

  // Extract unique options for filters
  const availableColors = useMemo(() => Array.from(new Set(gemstones.map(g => g.colorCategory))), []);
  const availableRarities = useMemo(() => Array.from(new Set(gemstones.map(g => g.rarity))), []);
  const availableCompositions = useMemo(() => Array.from(new Set(gemstones.map(g => g.composition))), []);
  const availableSymbolisms = useMemo(() => {
    const allSyms = gemstones.flatMap(g => g.symbolism);
    return Array.from(new Set(allSyms));
  }, []);

  // Filter gemstones based on selected filters
  const filteredGemstones = useMemo(() => {
    return gemstones.filter(gem => {
      const matchColor = filters.colorCategory.length === 0 || filters.colorCategory.includes(gem.colorCategory);
      const matchRarity = filters.rarity.length === 0 || filters.rarity.includes(gem.rarity);
      const matchComp = filters.composition.length === 0 || filters.composition.includes(gem.composition);
      const matchSym = filters.symbolism.length === 0 || filters.symbolism.some(s => gem.symbolism.includes(s));
      
      return matchColor && matchRarity && matchComp && matchSym;
    });
  }, [filters]);

  // Filter origins to only show those belonging to filtered gemstones
  const filteredOrigins = useMemo(() => {
    const validGemIds = new Set(filteredGemstones.map(g => g.id));
    return origins.filter(o => validGemIds.has(o.gemstoneId));
  }, [filteredGemstones]);

  const handleOriginSelect = (origin: GemstoneOrigin) => {
    setSelectedOriginId(origin.id);
    setSelectedGemstoneId(origin.gemstoneId);
  };

  const handleGemstoneListSelect = (gemId: string) => {
    setSelectedGemstoneId(gemId);
    // Find the first origin for this gemstone to fly to
    const firstOrigin = filteredOrigins.find(o => o.gemstoneId === gemId);
    if (firstOrigin) {
      setSelectedOriginId(firstOrigin.id);
    } else {
      setSelectedOriginId(null);
    }
  };

  const handleCloseDetails = () => {
    setSelectedOriginId(null);
    setSelectedGemstoneId(null);
  };

  const selectedGemstone = selectedGemstoneId 
    ? gemstones.find(g => g.id === selectedGemstoneId) || null 
    : null;

  const activeFilterCount = Object.values(filters).flat().length;

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden font-sans">
      {/* SVG Definitions for Gradients */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="20%" stopColor="#ff7f00" />
            <stop offset="40%" stopColor="#ffff00" />
            <stop offset="60%" stopColor="#00ff00" />
            <stop offset="80%" stopColor="#0000ff" />
            <stop offset="100%" stopColor="#8b00ff" />
          </linearGradient>
        </defs>
      </svg>

      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 z-10 pointer-events-none flex justify-between items-start">
        <div className="pointer-events-auto">
          <div className="flex items-center gap-3 mb-2">
            <Diamond className="text-white/80" size={24} />
            <h1 className="font-serif text-3xl font-bold text-white tracking-wide">
              {t('全球宝石地图', 'Global Gemstone Map')}
            </h1>
          </div>
          <p className="text-white/60 text-sm tracking-wider uppercase">
            {t('Global Gemstone Map', 'Explore the World of Gems')}
          </p>
        </div>
        
        <div className="flex items-center gap-4 pointer-events-auto">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-3 py-2 text-white/80 transition-colors"
          >
            <Languages size={18} />
            <span className="text-sm font-medium">{language === 'zh' ? 'EN' : '中文'}</span>
          </button>

          {/* Legend / Instructions */}
          {!selectedGemstoneId && (
            <div className="hidden md:block bg-black/40 backdrop-blur-md border border-white/10 rounded-lg p-4">
              <p className="text-white/80 text-sm">{t('旋转地球，点击发光点探索宝石产地', 'Rotate the globe and click glowing points to explore gemstone origins')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <GemstoneFilters 
        filters={filters}
        setFilters={setFilters}
        availableColors={availableColors}
        availableRarities={availableRarities}
        availableCompositions={availableCompositions}
        availableSymbolisms={availableSymbolisms}
      />

      {/* 3D Globe */}
      <GemstoneMap 
        selectedGemstoneId={selectedGemstoneId}
        selectedOriginId={selectedOriginId}
        onOriginSelect={handleOriginSelect}
        filteredOrigins={filteredOrigins}
      />

      {/* Details Panel */}
      {selectedGemstone && (
        <GemstoneDetails 
          gemstone={selectedGemstone}
          selectedOriginId={selectedOriginId}
          onClose={handleCloseDetails}
          onOriginSelect={handleOriginSelect}
        />
      )}

      {/* Filtered Results Bottom Bar */}
      <AnimatePresence>
        {activeFilterCount > 0 && !selectedGemstoneId && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-auto max-w-[90vw]"
          >
            <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center gap-4 shadow-2xl overflow-x-auto custom-scrollbar">
              <span className="text-white/70 text-sm whitespace-nowrap font-medium">
                {t('筛选结果', 'Filtered Results')} ({filteredGemstones.length}):
              </span>
              
              {filteredGemstones.length === 0 ? (
                <span className="text-white/40 text-sm whitespace-nowrap">{t('无匹配宝石', 'No matching gemstones')}</span>
              ) : (
                <div className="flex items-center gap-2">
                  {filteredGemstones.map(gem => (
                    <button 
                      key={gem.id} 
                      onClick={() => handleGemstoneListSelect(gem.id)} 
                      className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors border border-white/5"
                    >
                      <div 
                        className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]" 
                        style={{ 
                          background: gem.id === 'opal' 
                            ? 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #8b00ff)' 
                            : gem.color 
                        }} 
                      />
                      <span className="text-white text-sm whitespace-nowrap">{language === 'zh' ? gem.name : gem.englishName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
