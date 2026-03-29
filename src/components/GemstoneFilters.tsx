import React, { useState } from 'react';
import { Filter, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { filterTranslations } from '../data/translations';

export interface FilterState {
  colorCategory: string[];
  rarity: string[];
  composition: string[];
  symbolism: string[];
}

interface GemstoneFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableColors: string[];
  availableRarities: string[];
  availableCompositions: string[];
  availableSymbolisms: string[];
}

export default function GemstoneFilters({
  filters,
  setFilters,
  availableColors,
  availableRarities,
  availableCompositions,
  availableSymbolisms
}: GemstoneFiltersProps) {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<FilterState>(filters);

  // Sync draft filters when opening the panel
  const handleOpen = () => {
    setDraftFilters(filters);
    setIsOpen(true);
  };

  const toggleFilter = (category: keyof FilterState, value: string) => {
    setDraftFilters(prev => {
      const current = prev[category];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => {
    const emptyFilters = {
      colorCategory: [],
      rarity: [],
      composition: [],
      symbolism: []
    };
    setDraftFilters(emptyFilters);
    setFilters(emptyFilters);
  };

  const handleConfirm = () => {
    setFilters(draftFilters);
    setIsOpen(false);
  };

  const activeCount = Object.values(filters).flat().length;
  const draftActiveCount = Object.values(draftFilters).flat().length;

  const FilterSection = ({ title, category, options }: { title: string, category: keyof FilterState, options: string[] }) => (
    <div className="mb-6">
      <h3 className="text-xs uppercase tracking-widest text-white/50 mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map(option => {
          const isActive = draftFilters[category].includes(option);
          const displayOption = language === 'zh' ? option : (filterTranslations[option] || option);
          return (
            <button
              key={option}
              onClick={() => toggleFilter(category, option)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border flex items-center gap-1.5
                ${isActive 
                  ? 'bg-white/20 border-white/40 text-white shadow-[0_0_10px_rgba(255,255,255,0.1)]' 
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
                }`}
            >
              {isActive && <Check size={12} />}
              {displayOption}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="absolute top-24 left-6 z-20 pointer-events-auto">
      <button
        onClick={isOpen ? handleConfirm : handleOpen}
        className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/20 text-white px-4 py-2.5 rounded-xl hover:bg-black/80 transition-colors shadow-lg"
      >
        <Filter size={18} />
        <span className="font-medium text-sm">{t('筛选宝石', 'Filter Gems')}</span>
        {activeCount > 0 && (
          <span className="bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">
            {activeCount}
          </span>
        )}
        {isOpen ? <ChevronUp size={16} className="ml-2 opacity-60" /> : <ChevronDown size={16} className="ml-2 opacity-60" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-3 w-80 max-h-[70vh] overflow-y-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl custom-scrollbar"
          >
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/10">
              <h2 className="font-serif text-lg text-white">{t('分类筛选', 'Categories')}</h2>
              {draftActiveCount > 0 && (
                <button onClick={clearFilters} className="text-xs text-white/50 hover:text-white transition-colors">
                  {t('清除全部', 'Clear All')}
                </button>
              )}
            </div>

            <FilterSection title={t('颜色', 'Color')} category="colorCategory" options={availableColors} />
            <FilterSection title={t('稀有度', 'Rarity')} category="rarity" options={availableRarities} />
            <FilterSection title={t('化学成分', 'Composition')} category="composition" options={availableCompositions} />
            <FilterSection title={t('文化象征', 'Symbolism')} category="symbolism" options={availableSymbolisms} />
            
            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={handleConfirm}
                className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition-colors"
              >
                {t('确定', 'Confirm')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
