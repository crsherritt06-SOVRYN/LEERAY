import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/content';

export const ServiceSteps = () => (
  <section id="services" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-bold text-blue-900 mb-6 font-outfit">How We Secure <br />Your Home</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            We don't just spray and leave. Our comprehensive 3-step process ensures a pest-free environment that lasts.
          </p>
          <div className="space-y-10">
            {PROCESS_STEPS.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-blue-900 font-bold text-xl">
                  <item.icon className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <h3 className="font-bold text-blue-900 text-lg mb-1">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/20 border-8 border-white">
            <img 
              src="/images/interior.png" 
              alt="Safe Clean Home" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 glass p-8 rounded-2xl max-w-[280px] shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-200 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-red-800" />
              </div>
              <p className="font-bold text-blue-900 leading-tight">Eco-Friendly & Pet Safe</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              We use EPA-approved treatments that are safe for your children and furry friends.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
