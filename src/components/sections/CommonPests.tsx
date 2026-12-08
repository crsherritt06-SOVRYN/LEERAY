import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMMON_PESTS } from '@/data/content';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CommonPests = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextPest = () => setCurrentIndex((prev) => (prev + 1) % COMMON_PESTS.length);
  const prevPest = () => setCurrentIndex((prev) => (prev - 1 + COMMON_PESTS.length) % COMMON_PESTS.length);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4 font-outfit">Common Pests We Handle</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">No matter what's bugging you, we have the expertise to clear it out.</p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMON_PESTS.map((pest, i) => (
            <motion.div
              key={pest.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-red-700 group-hover:rotate-6 transition-all duration-500">
                  <pest.icon className="w-7 h-7 text-blue-900 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3 font-outfit">{pest.name}</h3>
                <p className="text-slate-500 leading-relaxed mb-6 group-hover:text-slate-600 transition-colors">{pest.description}</p>
                
                <div className="pt-4 border-t border-slate-50 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  <p className="text-xs font-bold text-red-800 uppercase tracking-widest mb-1">Our Strategy</p>
                  <p className="text-sm text-slate-700 font-medium italic">{pest.strategy}</p>
                </div>
              </div>

              {/* Subtle background glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-100 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="sm:hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-md transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6">
                  {(() => {
                    const PestIcon = COMMON_PESTS[currentIndex].icon;
                    return <PestIcon className="w-7 h-7 text-blue-900" />;
                  })()}
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3 font-outfit">{COMMON_PESTS[currentIndex].name}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">{COMMON_PESTS[currentIndex].description}</p>
                
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs font-bold text-red-800 uppercase tracking-widest mb-1">Our Strategy</p>
                  <p className="text-sm text-slate-700 font-medium italic">{COMMON_PESTS[currentIndex].strategy}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button 
              onClick={prevPest}
              className="p-3 rounded-full bg-white shadow-sm border border-slate-200 text-blue-900 hover:bg-slate-50 hover:text-red-700 transition-colors"
              aria-label="Previous pest"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {COMMON_PESTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentIndex ? 'bg-red-700' : 'bg-slate-300'}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={nextPest}
              className="p-3 rounded-full bg-white shadow-sm border border-slate-200 text-blue-900 hover:bg-slate-50 hover:text-red-700 transition-colors"
              aria-label="Next pest"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
