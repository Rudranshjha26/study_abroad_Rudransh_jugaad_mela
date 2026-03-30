import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { AnimatedSection } from '../ui/AnimatedSection';

// Typewriter using useRef counter — safe in React 18 StrictMode
function useTypewriter(text: string, speed = 35) {
  const [displayText, setDisplayText] = useState('');
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayText('');
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      if (indexRef.current < text.length) {
        // Use substring of the source string — no closure capture issues
        setDisplayText(text.substring(0, indexRef.current + 1));
        indexRef.current += 1;
      } else {
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, speed);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text, speed]);

  return displayText;
}

export function Hero() {
  const typedText = useTypewriter("Plan Your Study Abroad Journey", 35);

  const scrollToAnalyzer = () => {
    document.querySelector('#analyzer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-[#0c0a1d] via-[#1e1b4b] to-[#2e2199] pt-20">
      
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[5%] w-[600px] h-[600px] bg-violet-600/25 rounded-full blur-[130px] mix-blend-screen" />
        <div className="absolute bottom-[5%] right-[5%] w-[700px] h-[700px] bg-cyan-500/20 rounded-full blur-[160px] mix-blend-screen" />
        <div className="absolute top-[50%] left-[50%] w-[400px] h-[400px] bg-indigo-500/15 rounded-full blur-[100px] mix-blend-screen -translate-x-1/2 -translate-y-1/2" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 mb-6 text-sm font-medium"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              The Independent Way to Study in Europe
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
              <span>
                {typedText}
                <span className="inline-block w-[3px] h-[0.85em] bg-white ml-1 align-middle animate-cursor" />
              </span>
              <br/>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: typedText.length >= 30 ? 1 : 0 }}
                transition={{ duration: 0.6 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300"
              >
                Without Consultants.
              </motion.span>
            </h1>
            
            <AnimatedSection delay={0.4}>
              <p className="text-lg sm:text-xl text-blue-100/90 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                Step-by-step guidance, real costs, verified university information, and complete independence. Save lakhs on agency fees.
              </p>
            </AnimatedSection>
            
            <AnimatedSection delay={0.6} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button 
                onClick={scrollToAnalyzer}
                className="group relative px-8 py-4 w-full sm:w-auto rounded-xl font-bold text-lg bg-white text-primary overflow-hidden shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.7)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  Analyze My Profile
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              <div className="flex items-center gap-2 text-white/80 text-sm font-medium px-4 py-2">
                <CheckCircle2 className="w-5 h-5 text-success" />
                100% Free & Transparent
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={0.8} className="mt-16 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-display font-bold text-white">5k+</div>
                <div className="text-blue-200/80 text-sm mt-1">Students Guided</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">100+</div>
                <div className="text-blue-200/80 text-sm mt-1">Public Universities</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">€0</div>
                <div className="text-blue-200/80 text-sm mt-1">Consultant Fees</div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Content - Mascot */}
          <AnimatedSection delay={0.3} direction="left" className="hidden lg:flex justify-center items-center relative">
            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
              {/* Glow behind mascot */}
              <div className="absolute inset-0 bg-accent/30 blur-[100px] rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
              
              {/* The Mascot */}
              <img 
                src={`${import.meta.env.BASE_URL}images/wiso-v2.png`}
                alt="Wiso the Wise Owl Mascot" 
                className="relative z-10 w-[400px] h-auto object-contain animate-float"
                style={{ filter: 'drop-shadow(0 0 50px rgba(139,92,246,0.7)) drop-shadow(0 0 20px rgba(6,182,212,0.4))' }}
              />

              {/* Speech Bubble */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ delay: 1.5, type: 'spring', bounce: 0.5 }}
                className="absolute top-10 right-0 z-20 bg-white text-foreground px-5 py-3 rounded-2xl rounded-bl-none shadow-xl font-medium text-sm border border-border"
              >
                Hoot! I'll guide you to Germany! 🇩🇪
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 cursor-pointer hover:text-white transition-colors"
        onClick={scrollToAnalyzer}
      >
        <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </div>
  );
}
