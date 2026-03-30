import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { ExternalLink, Award, BookOpen, Calendar, Globe } from 'lucide-react';

const universities = [
  {
    name: "Technical University of Munich",
    short: "TUM",
    location: "Munich, Bavaria",
    rank: "QS World #37",
    tuition: "€0 / semester",
    ielts: "6.5+",
    deadline: "May 31 (Summer) · Nov 30 (Winter)",
    tags: ["Engineering", "Computer Science", "Physics"],
    color: "from-blue-600 to-indigo-700",
    website: "https://www.tum.de/en/",
    applyLink: "https://www.tum.de/en/studies/applying"
  },
  {
    name: "RWTH Aachen University",
    short: "RWTH",
    location: "Aachen, North Rhine-Westphalia",
    rank: "Top Engineering School",
    tuition: "€0 / semester",
    ielts: "6.0+",
    deadline: "Mar 15 (Summer) · Sep 15 (Winter)",
    tags: ["Mechanical Eng.", "Automotive", "Electrical Eng."],
    color: "from-emerald-500 to-teal-700",
    website: "https://www.rwth-aachen.de/go/id/a/?lidx=1",
    applyLink: "https://www.rwth-aachen.de/go/id/b/?lidx=1"
  },
  {
    name: "University of Stuttgart",
    short: "USTUTT",
    location: "Stuttgart, Baden-Württemberg",
    rank: "Excellence Initiative",
    tuition: "€0 / semester",
    ielts: "6.5+",
    deadline: "Apr 30 (Summer) · Oct 31 (Winter)",
    tags: ["Architecture", "Automotive Eng.", "Natural Sciences"],
    color: "from-amber-500 to-orange-600",
    website: "https://www.uni-stuttgart.de/en/",
    applyLink: "https://www.uni-stuttgart.de/en/study/application/"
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
              German public universities are consistently ranked among the world's best, yet charge zero tuition fees. Here are three top options.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} className="flex flex-col gap-3 items-start md:items-end">
            <a
              href="https://www.daad.de/en/study-and-research-in-germany/universities/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md shadow-primary/20"
            >
              <Globe className="w-4 h-4" />
              Search All Universities on DAAD
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <p className="text-xs text-muted-foreground">Official German Academic Exchange Service database</p>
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
                    <div className="text-2xl font-bold opacity-30">{uni.short}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{uni.name}</h3>
                  <p className="text-sm text-muted-foreground mb-5">{uni.location}</p>

                  <div className="space-y-3 flex-grow mb-5">
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">Tuition Fee</span>
                      <span className="font-bold text-success bg-success/10 px-2 py-0.5 rounded text-sm">{uni.tuition}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground">IELTS Required</span>
                      <span className="font-semibold text-foreground text-sm">{uni.ielts}</span>
                    </div>
                    <div className="pb-3 border-b border-border">
                      <span className="text-sm text-muted-foreground flex items-center gap-1 mb-1">
                        <Calendar className="w-3.5 h-3.5" /> Application Deadline
                      </span>
                      <span className="font-medium text-foreground text-sm">{uni.deadline}</span>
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

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-auto">
                    <a
                      href={uni.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Globe className="w-3.5 h-3.5" /> Official Site
                    </a>
                    <a
                      href={uni.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-1.5"
                    >
                      How to Apply <ExternalLink className="w-3.5 h-3.5" />
                    </a>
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
