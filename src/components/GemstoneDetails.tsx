import React from 'react';
import { X, MapPin, Sparkles, Beaker, Heart } from 'lucide-react';
import { Gemstone, GemstoneOrigin, origins } from '../data/gemstones';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { filterTranslations, gemstoneTranslations, originTranslations } from '../data/translations';

interface GemstoneDetailsProps {
  gemstone: Gemstone | null;
  selectedOriginId: string | null;
  onClose: () => void;
  onOriginSelect: (origin: GemstoneOrigin) => void;
}

export default function GemstoneDetails({ gemstone, selectedOriginId, onClose, onOriginSelect }: GemstoneDetailsProps) {
  const { language, t } = useLanguage();
  if (!gemstone) return null;

  const relatedOrigins = origins.filter(o => o.gemstoneId === gemstone.id);
  const selectedOrigin = origins.find(o => o.id === selectedOriginId);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 400 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 400 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute top-0 right-0 h-full w-full md:w-[450px] bg-black/60 backdrop-blur-xl border-l border-white/10 text-white overflow-y-auto z-10 shadow-2xl custom-scrollbar"
      >
        <div className="relative">
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-white/20 rounded-full backdrop-blur-md transition-colors z-20"
          >
            <X size={20} />
          </button>

          {/* Header (No Image) */}
          <div className="w-full relative pt-16 pb-6 px-6 border-b border-white/10">
            <div className="relative z-20">
              <h2 
                className="font-serif text-4xl font-bold tracking-wide" 
                style={gemstone.id === 'opal' ? {
                  background: 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #8b00ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                } : { color: gemstone.color }}
              >
                {language === 'zh' ? gemstone.name : gemstone.englishName}
              </h2>
              <p className="font-sans text-sm tracking-widest uppercase opacity-70 mt-2">
                {language === 'zh' ? gemstone.englishName : gemstone.name}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8 font-sans">
            
            {/* Quick Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <Sparkles size={14} style={gemstone.id === 'opal' ? { color: '#FFA07A' } : { color: gemstone.color }} />
                <span>{language === 'zh' ? gemstone.rarity : (filterTranslations[gemstone.rarity] || gemstone.rarity)}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <Beaker size={14} style={gemstone.id === 'opal' ? { color: '#FFA07A' } : { color: gemstone.color }} />
                <span>{language === 'zh' ? gemstone.composition : (filterTranslations[gemstone.composition] || gemstone.composition)}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <Heart size={14} style={gemstone.id === 'opal' ? { color: '#FFA07A' } : { color: gemstone.color }} />
                <span>{gemstone.symbolism.map(s => language === 'zh' ? s : (filterTranslations[s] || s)).join(' · ')}</span>
              </div>
            </div>

            {/* Basic Info */}
            <section>
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-3 border-b border-white/10 pb-2">{t('基本信息', 'Basic Info')}</h3>
              <p className="text-sm leading-relaxed text-white/90">
                {language === 'zh' ? gemstone.basicInfo : gemstoneTranslations[gemstone.id]?.basicInfoEn}
              </p>
            </section>

            {/* Name Origin */}
            <section>
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-3 border-b border-white/10 pb-2">{t('名字来源', 'Name Origin')}</h3>
              <p className="text-sm leading-relaxed text-white/90">
                {language === 'zh' ? gemstone.nameOrigin : gemstoneTranslations[gemstone.id]?.nameOriginEn}
              </p>
            </section>

            {/* Story */}
            <section>
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-3 border-b border-white/10 pb-2">{t('背后的故事', 'Story')}</h3>
              <p className="text-sm leading-relaxed text-white/90 italic font-serif">
                "{language === 'zh' ? gemstone.story : gemstoneTranslations[gemstone.id]?.storyEn}"
              </p>
            </section>

            {/* Origins */}
            <section>
              <h3 className="text-xs uppercase tracking-widest text-white/50 mb-4 border-b border-white/10 pb-2">{t('主要产地', 'Origins')}</h3>
              <div className="space-y-3">
                {relatedOrigins.map(origin => (
                  <button
                    key={origin.id}
                    onClick={() => onOriginSelect(origin)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                      selectedOriginId === origin.id 
                        ? 'bg-white/10 border-white/30 shadow-lg' 
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                    style={{
                      boxShadow: selectedOriginId === origin.id ? `0 0 20px ${gemstone.color}20` : 'none',
                      borderColor: selectedOriginId === origin.id ? `${gemstone.color}50` : ''
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <MapPin 
                        size={18} 
                        className="mt-0.5 flex-shrink-0" 
                        style={{ color: selectedOriginId === origin.id ? gemstone.color : 'rgba(255,255,255,0.5)' }} 
                      />
                      <div>
                        <h4 className="font-medium text-sm mb-1">{language === 'zh' ? origin.locationName : (originTranslations[origin.id]?.locationNameEn || origin.locationName)}</h4>
                        <p className="text-xs text-white/60 leading-relaxed">
                          {language === 'zh' ? origin.description : (originTranslations[origin.id]?.descriptionEn || origin.description)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
