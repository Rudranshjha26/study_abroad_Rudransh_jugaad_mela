import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { AlertTriangle, Clock, Home, Briefcase, CloudRain } from 'lucide-react';

const warnings = [
  {
    title: "Housing Crisis",
    desc: "Finding accommodation in cities like Munich or Berlin is incredibly hard. Start searching months in advance.",
    icon: <Home className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Bureaucracy is Slow",
    desc: "German paperwork takes time. Visas, city registration, and bank setups require immense patience.",
    icon: <Clock className="w-6 h-6 text-amber-500" />
  },
  {
    title: "No Spoon-feeding",
    desc: "Unlike India, universities will not remind you of deadlines. You must be completely independent.",
    icon: <AlertTriangle className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Jobs aren't Guaranteed",
    desc: "Part-time jobs exist, but finding an English-speaking one immediately is tough. Learn basic German.",
    icon: <Briefcase className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Weather & Culture",
    desc: "Winters are dark and cold. The culture is direct and formal. Be prepared for a mental adjustment.",
    icon: <CloudRain className="w-6 h-6 text-amber-500" />
  }
];

export function RealityCheck() {
  return (
    <section id="reality" className="py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            The <span className="text-warning">Reality Check</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Agencies sell you a dream to collect their fee. We tell you the hard truth because we want you to succeed.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {warnings.map((warning, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl h-full hover:bg-slate-800 transition-colors">
                <div className="bg-slate-900 w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-slate-700">
                  {warning.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{warning.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{warning.desc}</p>
              </div>
            </AnimatedSection>
          ))}
          
          <AnimatedSection delay={0.5} className="md:col-span-2 lg:col-span-1 bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 p-6 rounded-2xl flex flex-col justify-center text-center items-center">
            <h3 className="text-xl font-bold text-white mb-2">Still Ready?</h3>
            <p className="text-blue-200 text-sm mb-4">If you can handle these, you will thrive in Germany and get a world-class education for free.</p>
            <button
              onClick={() => document.querySelector('#analyzer')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-2 bg-primary hover:bg-accent text-white rounded-lg font-medium transition-colors text-sm w-full cursor-pointer"
            >
              Yes, I'm Ready — Analyze My Profile →
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
