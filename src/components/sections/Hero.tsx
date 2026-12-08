import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { TRUST_FEATURES } from '@/data/content';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero = ({ onContactClick }: HeroProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900 py-20 lg:py-0">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y }} className="absolute inset-0 opacity-40">
          <img 
            src="/images/hero_branded.png" 
            alt="TexBest Pest Pest Control Expert" 
            className="w-full h-full object-cover object-top sm:object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">


          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-8 font-outfit"
          >
            Reclaim Your Home From <br />
            <span className="text-red-600">Unwanted Guests.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl"
          >
            Stop living with pests. Our licensed experts use pet-safe, industrial-grade solutions to eliminate infestations at the source. Guaranteed results, same-day service.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-8"
          >
            <Button
              onClick={onContactClick}
              size="lg"
              className="h-14 px-10 text-lg font-bold bg-red-700 hover:bg-red-800 text-white shadow-xl shadow-red-700/20 group w-full sm:w-auto"
            >
              Get Your Free Inspection
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <div className="flex items-center gap-3 pl-8 border-l border-white/10 hidden md:flex">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} 
                      alt="Customer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-red-700 flex items-center justify-center text-[10px] font-bold text-white">
                  300+
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">Trusted by</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">300+ Local Families</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-x-10 gap-y-6"
          >
            {TRUST_FEATURES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-700/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-red-600" />
                </div>
                <span className="text-sm font-bold text-slate-300 uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
