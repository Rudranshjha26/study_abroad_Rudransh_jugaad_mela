import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../ui/AnimatedSection';
import { BookOpen, CheckSquare, Send, Mail, Building, Plane, FileText } from 'lucide-react';

const steps = [
  {
    month: "Months 1-2",
    title: "Research & Language Prep",
    desc: "Shortlist 10-15 DAAD recognized courses. Begin intense IELTS/TOEFL preparation.",
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    month: "Months 3-4",
    title: "Exams & APS Verification",
    desc: "Take IELTS exam. Apply for APS Certificate (mandatory for Indian students).",
    icon: <CheckSquare className="w-6 h-6" />
  },
  {
    month: "Months 5-6",
    title: "Document Collation & Applications",
    desc: "Get LORs, write SOP. Send applications via Uni-Assist or university portals.",
    icon: <Send className="w-6 h-6" />
  },
  {
    month: "Months 7-8",
    title: "Admissions & Blocked Account",
    desc: "Receive admission letters. Open a blocked account (Coracle/Expatrio) and transfer funds (€11,208).",
    icon: <Building className="w-6 h-6" />
  },
  {
    month: "Month 9",
    title: "Visa Application",
    desc: "Book VFS appointment. Submit visa application with all verified documents.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    month: "Month 10+",
    title: "Accommodation & Flight",
    desc: "Hunt for WG (shared apartments) or Student Dorms. Book flights. Fly to Europe!",
    icon: <Plane className="w-6 h-6" />
  }
];

export function Timeline() {
  return (
    <section id="roadmap" className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Your 10-Month <span className="text-primary">Master Plan</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            You don't need a consultant. You just need a clear schedule. Here is the exact timeline to follow for a Winter Semester intake.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Center Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-secondary rounded-full -translate-x-1/2"></div>
          
          {/* Animated fill line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[28px] md:left-1/2 top-0 w-1 bg-gradient-to-b from-primary to-accent rounded-full -translate-x-1/2 origin-top"
          ></motion.div>

          <div className="space-y-12 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="flex flex-col md:flex-row items-start md:items-center w-full">
                  
                  {/* Left Side (Empty for odd, Content for even on desktop) */}
                  <div className={`hidden md:block w-1/2 pr-12 text-right ${!isEven && 'md:invisible'}`}>
                    {isEven && (
                      <AnimatedSection direction="right" delay={index * 0.1}>
                        <div className="text-accent font-bold text-sm uppercase tracking-wider mb-1">{step.month}</div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </AnimatedSection>
                    )}
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                      className="w-14 h-14 rounded-full bg-white border-4 border-primary text-primary flex items-center justify-center shadow-lg shadow-primary/20"
                    >
                      {step.icon}
                    </motion.div>
                  </div>

                  {/* Right Side (Content for odd, Empty for even on desktop / Content for all on mobile) */}
                  <div className={`w-full pl-20 md:pl-12 md:w-1/2 ${isEven && 'md:invisible'}`}>
                    {(!isEven || true) && ( // On mobile, always show here
                      <AnimatedSection direction={isEven ? "right" : "left"} delay={index * 0.1} className={isEven ? "md:hidden" : ""}>
                        <div className="text-accent font-bold text-sm uppercase tracking-wider mb-1">{step.month}</div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.desc}</p>
                      </AnimatedSection>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
