import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { ExternalLink, Star, Award, BookOpen } from 'lucide-react';

const universities = [
  {
    name: "Technical University of Munich",
    location: "Munich, Germany",
    rank: "QS World #37",
    tuition: "€0 / semester",
    reqs: "IELTS 6.5+, Strong Academics",
    tags: ["Engineering", "Computer Science", "Physics"],
    color: "from-blue-600 to-indigo-700"
  },
  {
    name: "RWTH Aachen University",
    location: "Aachen, Germany",
    rank: "Top Engineering School",
    tuition: "€0 / semester",
    reqs: "IELTS 6.0+, GRE/GATE (sometimes)",
    tags: ["Mechanical", "Automotive", "Electrical"],
    color: "from-emerald-500 to-teal-700"
  },
  {
    name: "TU Berlin",
    location: "Berlin, Germany",
    rank: "Excellence Initiative",
    tuition: "€0 / semester",
    reqs: "IELTS 6.5+, 70%+ in Bachelors",
    tags: ["Architecture", "Data Science", "Urban Dev"],
    color: "from-amber-500 to-orange-600"
  }
];

export function Universities() {
  return (
    <section id="universities" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <AnimatedSection className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
              World-Class. <span className="text-primary">Tuition Free.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              German public universities are consistently ranked among the world's best, yet charge zero tuition fees. Here are just a few examples.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              View All 100+ Universities <ExternalLink className="w-4 h-4" />
            </button>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {universities.map((uni, index) => (
            <AnimatedSection key={index} delay={index * 0.15} className="group h-full">
              <div className="bg-card rounded-3xl border border-border shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full flex flex-col overflow-hidden relative">
                
                {/* Header Gradient */}
                <div className={`h-32 bg-gradient-to-r ${uni.color} p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                    <BookOpen className="w-24 h-24" />
                  </div>
                  <div className="relative z-10 text-white">
                    <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-semibold mb-2">
                      <Award className="w-3 h-3" /> {uni.rank}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{uni.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{uni.location}</p>

                  <div className="space-y-4 flex-grow">
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Tuition Fee</span>
                      <span className="font-bold text-success bg-success/10 px-2 py-0.5 rounded text-sm">{uni.tuition}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Requirements</span>
                      <span className="font-medium text-foreground text-sm text-right max-w-[150px]">{uni.reqs}</span>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground block mb-2">Top Programs</span>
                      <div className="flex flex-wrap gap-2">
                        {uni.tags.map(tag => (
                          <span key={tag} className="text-xs font-medium bg-secondary text-secondary-foreground px-2 py-1 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
}
