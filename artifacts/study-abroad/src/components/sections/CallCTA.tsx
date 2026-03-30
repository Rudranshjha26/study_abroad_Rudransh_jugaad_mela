import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../ui/AnimatedSection';
import { MessageCircle } from 'lucide-react';

export function CallCTA() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-50" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            We know it can be overwhelming. Talk to someone who has actually been through the process. No sales pitch, no upselling, just honest guidance.
          </p>
          
          <button className="group relative px-8 py-4 rounded-xl font-bold text-lg bg-white text-primary hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-1 inline-flex items-center gap-3">
            <MessageCircle className="w-5 h-5" />
            Book a Strategy Call
            <span className="absolute -top-3 -right-3 bg-accent text-white text-xs px-2 py-1 rounded-full font-bold animate-bounce shadow-md">
              Free!
            </span>
          </button>
          
          <p className="text-blue-200/70 text-sm mt-6">
            Limited slots available per week.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
