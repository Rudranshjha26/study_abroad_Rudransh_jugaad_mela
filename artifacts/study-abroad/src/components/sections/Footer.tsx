import React from "react";
import { GraduationCap, Heart, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                Study<span className="text-primary">Abroad</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              Empowering Indian students to pursue their higher education in
              Germany independently, without paying exorbitant consultant fees.
              Information should be free.
            </p>
            <div className="flex gap-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="#analyzer"
                  className="hover:text-primary transition-colors"
                >
                  Profile Analyzer
                </a>
              </li>
              <li>
                <a
                  href="#roadmap"
                  className="hover:text-primary transition-colors"
                >
                  Step-by-step Roadmap
                </a>
              </li>
              <li>
                <a
                  href="#costs"
                  className="hover:text-primary transition-colors"
                >
                  Cost Breakdown
                </a>
              </li>
              <li>
                <a
                  href="#universities"
                  className="hover:text-primary transition-colors"
                >
                  University List
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  DAAD Search Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blocked Account Comparison
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  SOP Templates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Visa Interview Questions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} StudyAbroad Independent. All rights
            reserved.
          </p>
          <p className="flex items-center gap-1 font-bold text-[#7a6c6c]">
            Built with{" "}
            <Heart className="w-3 h-3 text-destructive fill-destructive" /> by
            RUDRANSH and ANANT.
          </p>
        </div>
      </div>
    </footer>
  );
}
