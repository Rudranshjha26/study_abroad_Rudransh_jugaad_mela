import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ProfileAnalyzer } from '@/components/sections/ProfileAnalyzer';
import { Timeline } from '@/components/sections/Timeline';
import { Universities } from '@/components/sections/Universities';
import { Costs } from '@/components/sections/Costs';
import { RealityCheck } from '@/components/sections/RealityCheck';
import { Accommodation } from '@/components/sections/Accommodation';
import { Testimonial } from '@/components/sections/Testimonial';
import { CallCTA } from '@/components/sections/CallCTA';
import { Footer } from '@/components/sections/Footer';
import { MascotIntro } from '@/components/MascotIntro';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ProfileAnalyzer />
        <Timeline />
        <Universities />
        <Costs />
        <RealityCheck />
        <Accommodation />
        <Testimonial />
        <CallCTA />
      </main>
      <Footer />
      <MascotIntro />
    </div>
  );
}
