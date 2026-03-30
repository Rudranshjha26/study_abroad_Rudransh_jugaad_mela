import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Sparkles, Loader2, ArrowRight, TrendingUp, Target, Euro, CheckCircle2 } from 'lucide-react';

export function ProfileAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [formData, setFormData] = useState({
    grade12: 75,
    bachelors: 70,
    budget: '10-15L',
    ielts: '6.5',
    field: 'Engineering'
  });

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    // Fake API call delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
    }, 2000);
  };

  const handleReset = () => {
    setShowResult(false);
  };

  return (
    <section id="analyzer" className="py-24 bg-secondary/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Find Your <span className="text-primary">Perfect Path</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tell us about your background, and our AI-powered logic will map out your realistic chances for Public Universities.
          </p>
        </AnimatedSection>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-card rounded-3xl shadow-xl border border-border p-6 md:p-10"
              >
                <form onSubmit={handleAnalyze} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    
                    {/* 12th Grade */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <label className="text-sm font-semibold text-foreground">12th Grade %</label>
                        <span className="text-primary font-bold">{formData.grade12}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" max="100" 
                        value={formData.grade12}
                        onChange={(e) => setFormData({...formData, grade12: parseInt(e.target.value)})}
                        className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>

                    {/* Bachelors */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <label className="text-sm font-semibold text-foreground">Bachelor's % (if applicable)</label>
                        <span className="text-primary font-bold">{formData.bachelors}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" max="100" 
                        value={formData.bachelors}
                        onChange={(e) => setFormData({...formData, bachelors: parseInt(e.target.value)})}
                        className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>

                    {/* IELTS */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-foreground">IELTS Score</label>
                      <select 
                        value={formData.ielts}
                        onChange={(e) => setFormData({...formData, ielts: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      >
                        <option value="Not Given Yet">Not Given Yet</option>
                        <option value="5.5">5.5</option>
                        <option value="6.0">6.0</option>
                        <option value="6.5">6.5</option>
                        <option value="7.0">7.0+</option>
                      </select>
                    </div>

                    {/* Field */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-foreground">Field of Study</label>
                      <select 
                        value={formData.field}
                        onChange={(e) => setFormData({...formData, field: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      >
                        <option>Engineering (Mechanical/Auto)</option>
                        <option>Computer Science / IT</option>
                        <option>Business & Management</option>
                        <option>Natural Sciences</option>
                        <option>Medicine / Healthcare</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:transform-none flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing Profile...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate My Plan
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.4 }}
                className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border border-blue-100 p-6 md:p-10 overflow-hidden relative"
              >
                {/* Decorative background circle */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-bold mb-3">
                      <CheckCircle2 className="w-4 h-4" /> Profile Analyzed
                    </div>
                    <h3 className="text-2xl font-display font-bold text-foreground">
                      Recommended: Master's in Germany 🇩🇪
                    </h3>
                  </div>
                  <button onClick={handleReset} className="text-sm text-muted-foreground hover:text-primary underline">
                    Recalculate
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6 relative z-10">
                  
                  {/* Chances Card */}
                  <div className="bg-white p-5 rounded-2xl border border-border shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-100 text-primary rounded-lg">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <h4 className="font-semibold text-foreground">Admission Chances</h4>
                    </div>
                    <div className="mb-2 flex justify-between items-end">
                      <span className="text-2xl font-bold text-foreground">High</span>
                      <span className="text-sm text-muted-foreground">~80% Probability</span>
                    </div>
                    <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '80%' }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-success to-emerald-400 rounded-full"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Your {formData.bachelors}% bachelor score is strong for {formData.field.split(' ')[0]}.
                    </p>
                  </div>

                  {/* Budget Card */}
                  <div className="bg-white p-5 rounded-2xl border border-border shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-amber-100 text-warning rounded-lg">
                        <Euro className="w-5 h-5" />
                      </div>
                      <h4 className="font-semibold text-foreground">Estimated Total Cost</h4>
                    </div>
                    <div className="mb-2">
                      <span className="text-2xl font-bold text-foreground">₹12 - 15 Lakhs</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      This covers your Blocked Account (€11,208), flights, visa, and initial setup. Tuition is €0 at public universities.
                    </p>
                  </div>
                </div>

                <div className="mt-6 bg-primary/5 border border-primary/10 rounded-2xl p-5 relative z-10">
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Expert Advice for You</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Since your IELTS is "{formData.ielts}", focus on achieving a 6.5+ band to unlock all public universities. Apply to at least 5-6 universities to maximize your chances. Start shortlisting winter semester programs now.
                      </p>
                    </div>
                  </div>
                </div>
                
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
