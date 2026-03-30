import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Star } from 'lucide-react';

export function Testimonial() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border text-center relative overflow-hidden">
          
          {/* Quote marks background */}
          <div className="absolute top-4 left-4 text-9xl text-secondary opacity-50 font-serif leading-none select-none">"</div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            
            <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-8 italic">
              "I thought going abroad would be impossible without paying 50k to a consultant. Following a clear roadmap like this, I applied to TU Munich completely on my own. The process is logical, you just need the right information."
            </p>
            
            <div className="flex items-center gap-4">
              <img 
                src={`${import.meta.env.BASE_URL}images/testimonial-avatar.png`}
                alt="Student Avatar" 
                className="w-14 h-14 rounded-full object-cover border-2 border-primary"
              />
              <div className="text-left">
                <h4 className="font-bold text-foreground">Rahul S.</h4>
                <p className="text-sm text-muted-foreground">MSc. Data Engineering, TUM</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
