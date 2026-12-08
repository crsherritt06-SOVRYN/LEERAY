import { Badge } from '@/components/ui/badge';
import { Star, Check } from 'lucide-react';
import { REVIEWS } from '@/data/content';

export const ReviewsMarquee = () => (
  <section id="reviews" className="py-16 sm:py-24 bg-white overflow-hidden border-y border-slate-100">
    <div className="max-w-7xl mx-auto px-4 mb-12 sm:mb-16 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4">The Neighborhood Choice</h2>
      <p className="text-slate-500 font-medium tracking-wide uppercase text-sm">Join 300+ Satisfied Families</p>
    </div>
    
    <div className="relative marquee-container">
      <div className="flex gap-4 sm:gap-6 animate-marquee">
        {[...REVIEWS, ...REVIEWS].map((review, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[280px] sm:w-[350px] p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-red-600 text-red-600" />
                ))}
              </div>
              <Badge variant="outline" className="bg-red-100 text-red-700 border-red-200 font-bold">
                <Check className="w-3 h-3 mr-1" /> Verified
              </Badge>
            </div>
            <p className="text-slate-700 font-medium leading-relaxed italic mb-6">
              "{review.text}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-white font-bold text-sm">
                {review.author[0]}
              </div>
              <div>
                <p className="font-bold text-blue-900 text-sm leading-none mb-1">{review.author}</p>
                <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Happy Homeowner</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
