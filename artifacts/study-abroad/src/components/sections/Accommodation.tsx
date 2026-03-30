import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { ExternalLink, Home, Users, Building2, AlertTriangle } from 'lucide-react';

const options = [
  {
    icon: Building2,
    title: "Student Dormitories",
    subtitle: "Studentenwerk (Official)",
    price: "€200–400 / month",
    pros: ["Cheapest option", "Bills included", "Social environment", "On-campus location"],
    cons: ["Long waitlists (6–12 months)", "Limited availability", "Must apply very early"],
    color: "from-blue-500 to-blue-700",
    links: [
      { label: "Apply via Studentenwerk", url: "https://www.studentenwerk.de/en/housing.html" },
    ]
  },
  {
    icon: Users,
    title: "Shared Apartments (WG)",
    subtitle: "Wohngemeinschaft — Most Popular",
    price: "€400–700 / month",
    pros: ["Flexible availability", "Social & friendly", "All city areas", "No long waitlist"],
    cons: ["Competitive market", "Need German language sometimes", "Landlord selection process"],
    color: "from-emerald-500 to-teal-700",
    links: [
      { label: "Search on WG-Gesucht.de", url: "https://www.wg-gesucht.de/" },
      { label: "Search on Studenten-WG.de", url: "https://www.studenten-wg.de/" },
    ]
  },
  {
    icon: Home,
    title: "Private Apartments",
    subtitle: "For more independence",
    price: "€700–1200 / month",
    pros: ["Full privacy", "Your own rules", "No housemates needed", "Easier to find"],
    cons: ["Most expensive", "Utilities extra", "Security deposit required", "Harder for students"],
    color: "from-amber-500 to-orange-600",
    links: [
      { label: "Search on ImmobilienScout24", url: "https://www.immobilienscout24.de/" },
      { label: "Search on Immonet.de", url: "https://www.immonet.de/" },
    ]
  }
];

export function Accommodation() {
  return (
    <section id="accommodation" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Home className="w-4 h-4" /> Accommodation Guide
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Finding a Place to Live <span className="text-primary">in Germany</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Accommodation is one of the hardest parts of studying abroad. Start searching <strong>at least 2–3 months before arrival</strong>. Here are your main options — with direct links to find real listings.
          </p>
        </AnimatedSection>

        {/* Warning Banner */}
        <AnimatedSection delay={0.1} className="mb-12">
          <div className="flex items-start gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-900 mb-1">Start Early — Finding Accommodation Takes Time</p>
              <p className="text-amber-800 text-sm leading-relaxed">
                The German housing market is extremely competitive, especially in Munich, Berlin, and Hamburg. Apply for student dorms <em>as soon as you receive your acceptance letter</em>, and simultaneously search for WG rooms. Do not wait until you arrive in Germany.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {options.map((opt, index) => (
            <AnimatedSection key={index} delay={index * 0.15} className="h-full">
              <div className="bg-card rounded-3xl border border-border shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col overflow-hidden">
                
                {/* Header */}
                <div className={`bg-gradient-to-r ${opt.color} p-6 text-white`}>
                  <opt.icon className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="text-xl font-bold mb-0.5">{opt.title}</h3>
                  <p className="text-white/80 text-sm">{opt.subtitle}</p>
                  <div className="mt-3 inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold">
                    {opt.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-xs font-semibold text-success uppercase tracking-wide mb-2">Pros</p>
                      <ul className="space-y-1.5">
                        {opt.pros.map(p => (
                          <li key={p} className="text-sm text-foreground flex items-start gap-1.5">
                            <span className="text-success mt-0.5">✓</span> {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-destructive uppercase tracking-wide mb-2">Cons</p>
                      <ul className="space-y-1.5">
                        {opt.cons.map(c => (
                          <li key={c} className="text-sm text-muted-foreground flex items-start gap-1.5">
                            <span className="text-muted-foreground mt-0.5">–</span> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-auto space-y-2">
                    {opt.links.map(link => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border text-sm font-semibold text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                      >
                        {link.label} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Extra Resources */}
        <AnimatedSection delay={0.5}>
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-bold text-foreground text-lg mb-1">More Useful Resources</h4>
              <p className="text-muted-foreground text-sm">Official and community platforms used by Indian students in Germany</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.wg-gesucht.de/" target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5">
                WG-Gesucht <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://www.studentenwerk.de/en/housing.html" target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5">
                Studentenwerk <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://www.nestpick.com/student-accommodation/germany/" target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5">
                Nestpick <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://housinganywhere.com/de/" target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5">
                HousingAnywhere <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
