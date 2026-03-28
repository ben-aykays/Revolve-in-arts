/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Instagram,
  Globe,
  Palette,
  Zap,
  TrendingUp,
  DollarSign,
  MessageSquare,
  Eye,
  Layers,
  Compass,
  Linkedin,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { cn } from './lib/utils';
import logoImg from '../assets/images/logo.jpg';
import img1 from '../assets/images/Screenshot 2026-03-28 133942.png';
import img2 from '../assets/images/Screenshot 2026-03-28 134103.png';
import img3 from '../assets/images/Screenshot 2026-03-28 134527.png';
import img4 from '../assets/images/Screenshot 2026-03-28 134547.png';
import img5 from '../assets/images/Screenshot 2026-03-28 134613.png';
import img6 from '../assets/images/Screenshot 2026-03-28 134629.png';
import img7 from '../assets/images/Screenshot 2026-03-28 134647.png';
import img8 from '../assets/images/Screenshot 2026-03-28 134711.png';
import img9 from '../assets/images/Screenshot 2026-03-28 134737.png';
import img10 from '../assets/images/Screenshot 2026-03-28 134754.png';
import img11 from '../assets/images/Screenshot 2026-03-28 134811.png';
import img12 from '../assets/images/Screenshot 2026-03-28 134827.png';
import img13 from '../assets/images/Screenshot 2026-03-28 135812.png';
import img14 from '../assets/images/Screenshot 2026-03-28 135828.png';
import img15 from '../assets/images/Screenshot 2026-03-28 135843.png';
import img16 from '../assets/images/Screenshot 2026-03-28 135902.png';
import img17 from '../assets/images/Screenshot 2026-03-28 135915.png';
import img18 from '../assets/images/Screenshot 2026-03-28 135932.png';
import img19 from '../assets/images/Screenshot 2026-03-28 135946.png';
import img20 from '../assets/images/Screenshot 2026-03-28 140044.png';
import img21 from '../assets/images/Screenshot 2026-03-28 140058.png';

const IMAGES = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
  img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21
];

export const getSiteImage = (index) => IMAGES[index % IMAGES.length];


// --- Components ---

const SectionHeader = ({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) => (
  <div className="mb-16">
    <div className="flex items-center gap-4 mb-4">
      <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-40">{number}</span>
      <div className="h-[1px] flex-1 bg-line" />
    </div>
    <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-4">{title}</h2>
    {subtitle && <p className="text-lg opacity-60 max-w-2xl leading-relaxed">{subtitle}</p>}
  </div>
);

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-ink/10 backdrop-blur-sm border border-line p-8 rounded-2xl", className)}>
    {children}
  </div>
);

const FlipCard = ({ front, back, className }: { front: React.ReactNode; back: React.ReactNode; className?: string }) => (
  <div className={cn("group perspective-[1000px] w-full h-full", className)}>
    <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
      <div className="absolute inset-0 w-full h-full [backface-visibility:hidden]">
        {front}
      </div>
      <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
        {back}
      </div>
    </div>
  </div>
);

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 bg-ink/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-ink/60">
    {children}
  </span>
);

// --- Sections ---

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-24 py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <img
          src={getSiteImage(0)}
          alt="Hero Background"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center">
            <div className="w-2 h-2 bg-ink rounded-full" />
          </div>
          {/* <span className="text-xs font-bold uppercase tracking-[0.3em]">Digital Brand Book v2.0</span> */}
        </div>

        <h1 className="text-[12vw] md:text-[8vw] leading-[0.9] font-light tracking-tighter mb-12">
          REVOLVE <br />
          <span className="italic serif ml-[10vw]">IN ARTS</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-12 md:items-end justify-between">
          <div className="space-y-6 max-w-xl">
            <p className="text-xl md:text-2xl font-light leading-relaxed opacity-70">
              A premium digital brand strategy for the experimental, the minimal, and the conceptual. Reimagining art in the digital age.
            </p>
            <div className="flex gap-4 opacity-40 text-[10px] font-bold uppercase tracking-widest">
              <span>Est. 2026</span>
              <span>•</span>
              <span>Global Vision</span>
              <span>•</span>
              <span>Digital First</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => navigate('/analysis')}
              className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity cursor-pointer group"
            >
              <span>Explore Strategy</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const FeaturedWorks = () => (
  <section id="works" className="py-32 px-6 md:px-24">
    <SectionHeader
      number="00"
      title="Featured Works"
      subtitle="The digital canvas explored through light and form."
    />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="aspect-[4/5] cursor-pointer">
          <FlipCard
            front={
              <Card className="w-full h-full p-0 overflow-hidden bg-white/5 flex flex-col hover:border-ink/30 transition-colors duration-500">
                <div className="flex-1 overflow-hidden bg-ink/5">
                  <img
                    src={getSiteImage(33 + i)}
                    alt={`Featured Work ${i}`}
                    className="w-full h-full object-cover grayscale transition-all duration-1000 opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 shrink-0 relative bg-white/40">
                  <h3 className="text-xl mb-2 italic serif">Digital Study 0{i}</h3>
                  <p className="text-sm opacity-60">Hover to explore</p>
                  <ArrowRight size={16} className="absolute right-6 top-1/2 -translate-y-1/2 opacity-30" />
                </div>
              </Card>
            }
            back={
              <div className="flex flex-col items-center justify-center p-6 bg-ink/10 backdrop-blur-md rounded-2xl border border-line h-full w-full text-center">
                <Palette size={32} className="mb-6 opacity-20 text-ink" />
                <h3 className="text-3xl mb-4 italic serif text-ink">Details 0{i}</h3>
                <p className="text-sm opacity-80 leading-relaxed mb-8 max-w-[80%]">
                  An exploration of light and form in the digital medium. Revealing the texture beneath the surface.
                  <br/><br/>
                  Concept Art / 2026
                </p>
                <div className="inline-flex items-center gap-3 px-6 py-3 border border-ink/20 rounded-full text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-all duration-500 mt-auto mb-8 cursor-pointer">
                  <span>View Full Project</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            }
          />
        </div>
      ))}
    </div>
  </section>
);

const BrandAnalysis = () => (
  <section id="analysis" className="py-32 px-6 md:px-24">
    <SectionHeader
      number="01"
      title="Brand Analysis"
      subtitle="Deconstructing the DNA of a digital-first art powerhouse."
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <Card className="flex flex-col">
        <div className="aspect-video mb-8 overflow-hidden rounded-xl">
          <img
            src={getSiteImage(1)}
            alt="The Niche"
            className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        <h3 className="text-2xl mb-6 italic serif">The Niche</h3>
        <p className="opacity-70 leading-relaxed mb-6">
          Experimental Digital Art & Conceptual Design. A space where technology meets traditional aesthetics, focusing on 3D motion, minimal sculpture, and digital textures. We target the "Aesthetic Obsessed" demographic who value silence and precision.
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          <Tag>Digital Gallery</Tag>
          <Tag>3D Motion</Tag>
          <Tag>Minimalism</Tag>
          <Tag>Conceptual Art</Tag>
        </div>
      </Card>

      <Card className="flex flex-col">
        <div className="aspect-video mb-8 overflow-hidden rounded-xl">
          <img
            src={getSiteImage(2)}
            alt="Personality"
            className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        <h3 className="text-2xl mb-6 italic serif">Personality</h3>
        <p className="opacity-70 leading-relaxed mb-6">
          Minimal, experimental, bold, and intellectual. The brand doesn't just show art; it invites contemplation. It feels like a silent, high-end gallery in a digital void. We are the quietest voice in a loud room, commanding attention through restraint.
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          <Tag>Sophisticated</Tag>
          <Tag>Avant-Garde</Tag>
          <Tag>Precise</Tag>
          <Tag>Ethereal</Tag>
        </div>
      </Card>
    </div>


  </section>
);

const ContentStrategy = () => (
  <section id="content" className="py-32 px-6 md:px-24 bg-ink text-paper">
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-4">
        <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-40">03</span>
        <div className="h-[1px] flex-1 bg-paper/10" />
      </div>
      <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Content Strategy</h2>
      <p className="text-lg opacity-60 max-w-2xl leading-relaxed">A system designed for virality through aesthetic obsession and storytelling.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
      <div className="space-y-8">
        <h3 className="text-2xl italic serif text-paper/80">Viral Ideas</h3>
        <ul className="space-y-4 text-sm opacity-70">
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"The Physics of Digital Silk" (ASMR Motion)</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"Minimalism in 60 Seconds" (Fast-cut gallery)</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"Art for the Void" (Ambient loops)</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"Texture Study: Obsidian" (Macro details)</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"The Artist's Desk" (Minimal workspace)</span>
          </li>
        </ul>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl italic serif text-paper/80">Storytelling Series</h3>
        <ul className="space-y-4 text-sm opacity-70">
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span><strong>Behind the Art:</strong> Deep dives into concepts.</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span><strong>Artist Thoughts:</strong> Poetic voiceovers on creativity.</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span><strong>The Process:</strong> From sketch to 3D render.</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span><strong>Curation Notes:</strong> Why this piece matters.</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span><strong>The Gallery:</strong> Virtual exhibition tours.</span>
          </li>
        </ul>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl italic serif text-paper/80">Hook Formulas</h3>
        <ul className="space-y-4 text-sm opacity-70">
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"Art is not what you see, but what you feel."</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"3 textures that will calm your mind."</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"The future of digital sculpture is here."</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"Stop scrolling. Breathe. Observe."</span>
          </li>
          <li className="flex gap-3 group cursor-default">
            <ArrowRight size={14} className="shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
            <span>"How we created the 'Void' collection."</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="aspect-square overflow-hidden rounded-xl border border-white/10 group cursor-pointer">
          <img
            src={getSiteImage(34 + i)}
            alt={`Content Type ${i}`}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
        </div>
      ))}
    </div>
  </section>
);

const VisualDirection = () => (
  <section id="visual" className="py-32 px-6 md:px-24">
    <SectionHeader
      number="04"
      title="Visual Direction"
      subtitle="The aesthetic framework that defines the brand's presence."
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div>
          <h3 className="text-2xl mb-6 italic serif">Feed Layout</h3>
          <p className="opacity-70 leading-relaxed mb-8">
            A "Chessboard" or "Minimal Grid" aesthetic. Alternating between high-detail renders and minimal typography/macro shots. This creates a rhythm that encourages slow scrolling.
          </p>
          <div className="grid grid-cols-3 gap-2 w-full max-w-md">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-sm border border-line group cursor-pointer">
                <img
                  src={getSiteImage(35 + i)}
                  alt={`Feed Item ${i}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl mb-6 italic serif">Post Design Rules</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <ul className="space-y-4 text-sm opacity-70">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                <span>1:1 or 4:5 aspect ratio only for maximum screen real estate.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                <span>No text on main artwork slides to maintain a "gallery" feel.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                <span>Use a consistent 10% inner border for all carousels.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                <span>Typography slides must use Serif for titles, Sans for body.</span>
              </li>
            </ul>
            <div className="aspect-square bg-ink/5 rounded-2xl border border-line flex items-center justify-center p-8 overflow-hidden">
              <img
                src={getSiteImage(3)}
                alt="Design Rule Example"
                className="w-full h-full object-cover grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-700 rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <Card className="h-full flex flex-col justify-center items-center text-center p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-5">
            <img
              src={getSiteImage(4)}
              alt="Void Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <Palette size={48} className="mb-8 opacity-20" />
          <h3 className="text-3xl mb-6 italic serif">The "Void" Palette</h3>
          <div className="flex gap-4 mb-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-2xl bg-[#0A0A0A] shadow-xl" />
              <span className="text-[10px] font-bold opacity-40">#0A0A0A</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-2xl bg-[#F5F2ED] shadow-xl" />
              <span className="text-[10px] font-bold opacity-40">#F5F2ED</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-2xl bg-[#E6E6E6] shadow-xl" />
              <span className="text-[10px] font-bold opacity-40">#E6E6E6</span>
            </div>
          </div>
          <p className="text-sm opacity-60 leading-relaxed max-w-xs">
            Inspired by architectural concrete, high-end editorial magazines, and the interplay of light and shadow in brutalist spaces.
          </p>
        </Card>
      </div>
    </div>
  </section>
);

const GrowthStrategy = () => (
  <section id="growth" className="py-32 px-6 md:px-24 bg-ink text-paper border-y border-line">
    <SectionHeader
      number="05"
      title="Growth Strategy"
      subtitle="A 30-day organic plan to dominate the digital art space."
    />

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="md:col-span-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-ink/5 rounded-full -mr-16 -mt-16" />
        <h3 className="text-2xl mb-6 italic serif">30-Day Organic Plan</h3>
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-10 h-10 rounded-full bg-ink text-paper flex items-center justify-center text-sm font-bold shrink-0 shadow-lg">1</div>
            <div>
              <p className="font-bold text-sm mb-2 uppercase tracking-widest">Phase 1: Awareness (Days 1-10)</p>
              <p className="text-xs opacity-60 leading-relaxed">
                Post 1 Reel daily focusing on high-aesthetic ASMR. Engage with top 50 art accounts. Focus on visual hooks and trending ambient sounds to capture initial interest.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-10 h-10 rounded-full bg-ink text-paper flex items-center justify-center text-sm font-bold shrink-0 shadow-lg">2</div>
            <div>
              <p className="font-bold text-sm mb-2 uppercase tracking-widest">Phase 2: Authority (Days 11-20)</p>
              <p className="text-xs opacity-60 leading-relaxed">
                Introduce "Behind the Art" carousels. Host 1 Live Q&A about digital curation. Share process videos to build trust and showcase the intellectual depth of the work.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-10 h-10 rounded-full bg-ink text-paper flex items-center justify-center text-sm font-bold shrink-0 shadow-lg">3</div>
            <div>
              <p className="font-bold text-sm mb-2 uppercase tracking-widest">Phase 3: Community (Days 21-30)</p>
              <p className="text-xs opacity-60 leading-relaxed">
                User-generated content (UGC) challenges. Collaboration posts with emerging artists. Focus on building a loyal community of "Aesthetic Obsessed" followers.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="flex flex-col">
        <TrendingUp size={24} className="mb-6 opacity-40" />
        <h3 className="text-xl mb-4 italic serif">Algorithm Tips</h3>
        <ul className="text-xs space-y-4 opacity-70 flex-1">
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Post Reels between 6PM-9PM EST for peak engagement.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Use 3-5 highly specific hashtags instead of broad ones.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Reply to all comments within 1 hour to boost reach.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Use trending ambient audio at 5-10% volume.</span>
          </li>
        </ul>
        <div className="mt-6 pt-6 border-t border-line">
          <img
            src={getSiteImage(5)}
            alt="Growth Insight"
            className="w-full h-24 object-cover rounded-lg grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </Card>

      <Card className="flex flex-col">
        <MessageSquare size={24} className="mb-6 opacity-40" />
        <h3 className="text-xl mb-4 italic serif">Engagement</h3>
        <ul className="text-xs space-y-4 opacity-70 flex-1">
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>The "1.80 Strategy" (GaryVee) on niche art tags.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Story polls on art preferences to train the algorithm.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Share "Artist of the Week" to build industry goodwill.</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-ink mt-1.5 shrink-0" />
            <span>Direct outreach to collectors with personalized notes.</span>
          </li>
        </ul>
        <div className="mt-6 pt-6 border-t border-line">
          <img
            src={getSiteImage(6)}
            alt="Engagement Insight"
            className="w-full h-24 object-cover rounded-lg grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </Card>
    </div>
  </section>
);

const Monetization = () => (
  <section id="monetization" className="py-32 px-6 md:px-24">
    <SectionHeader
      number="06"
      title="Monetization"
      subtitle="Turning aesthetic influence into a sustainable luxury business."
    />

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { title: "Limited Edition Prints", icon: <Layers />, desc: "High-end Giclée prints on archival paper. Numbered and signed.", img: getSiteImage(10) },
        { title: "Digital Collectibles", icon: <Zap />, desc: "Exclusive NFT drops on curated platforms like Foundation or SuperRare.", img: getSiteImage(11) },
        { title: "Brand Collaborations", icon: <Compass />, desc: "Partnering with luxury brands (fashion, tech) for digital campaigns.", img: getSiteImage(12) },
        { title: "Workshops & Courses", icon: <Eye />, desc: "Teaching 3D motion and digital art curation to aspiring creatives.", img: getSiteImage(13) },
        { title: "Private Commissions", icon: <Palette />, desc: "Custom digital installations for high-end residential or commercial spaces.", img: getSiteImage(14) },
        { title: "Membership / Patreon", icon: <DollarSign />, desc: "Exclusive access to process files, brushes, and early drops.", img: getSiteImage(15) }
      ].map((item, i) => (
        <div key={i} className="cursor-pointer h-full min-h-[400px]">
          <FlipCard
            front={
              <Card className="flex flex-col p-0 overflow-hidden h-full group-hover:border-ink/50 transition-colors duration-500">
                <div className="aspect-video overflow-hidden bg-ink/5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale transition-all duration-1000 opacity-60 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col items-center justify-center text-center bg-white/40">
                  <div className="mb-4 opacity-40">{item.icon}</div>
                  <h3 className="text-2xl italic serif">{item.title}</h3>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs uppercase tracking-widest font-bold opacity-40">Flip to explore</span>
                  </div>
                </div>
              </Card>
            }
            back={
              <Card className="flex flex-col h-full bg-ink text-paper border-ink !p-8 justify-center relative overflow-hidden group-hover:shadow-2xl transition-shadow duration-700">
                <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 transform -translate-y-1/4 translate-x-1/4">
                  {item.icon}
                </div>
                <div className="mb-6 opacity-80 flex justify-center">{item.icon}</div>
                <h3 className="text-3xl mb-4 italic serif text-center">{item.title}</h3>
                <p className="text-sm opacity-80 leading-relaxed flex-1 text-center">{item.desc}</p>
                <div className="mt-8 pt-6 border-t border-paper/20 flex justify-between items-center w-full">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Revenue Stream</span>
                  <ArrowRight size={14} className="opacity-80" />
                </div>
              </Card>
            }
          />
        </div>
      ))}
    </div>
  </section>
);

const WebsiteConcept = () => {
  const [isExploring, setIsExploring] = useState(false);
  const [activeSubPage, setActiveSubPage] = useState("The Gallery");

  const subPages = [
    { name: "The Gallery", sub: "Shop", desc: "Curated limited editions." },
    { name: "The Archive", sub: "Portfolio", desc: "Complete body of work." },
    { name: "The Journal", sub: "Blog", desc: "Intellectual musings." },
    { name: "The Studio", sub: "About", desc: "Behind the scenes." }
  ];

  const galleryItems = [
    { title: "Void I", type: "Sculpture", img: getSiteImage(16), price: "$1,200", stock: "2/10" },
    { title: "Void II", type: "Motion", img: getSiteImage(17), price: "$850", stock: "5/25" },
    { title: "Void III", type: "Texture", img: getSiteImage(18), price: "$1,500", stock: "1/5" },
    { title: "Void IV", type: "Light", img: getSiteImage(19), price: "$950", stock: "12/50" }
  ];

  const archiveItems = [
    { title: "Project Alpha", year: "2025", type: "3D Render", img: getSiteImage(20) },
    { title: "Digital Silk", year: "2024", type: "Motion", img: getSiteImage(21) },
    { title: "Gravity Study", year: "2024", type: "Installation", img: getSiteImage(22) },
    { title: "Obsidian Flow", year: "2023", type: "Print", img: getSiteImage(23) },
    { title: "Prism", year: "2023", type: "3D Render", img: getSiteImage(24) },
    { title: "Echo", year: "2022", type: "Audio Visual", img: getSiteImage(25) }
  ];

  const journalPosts = [
    { title: "The Philosophy of Silence", date: "Oct 12, 2025", readTime: "8 min", excerpt: "Exploring how negative space in digital design creates emotional resonance." },
    { title: "Digital vs Physical: The Blur", date: "Sep 28, 2025", readTime: "12 min", excerpt: "When the boundary between the screen and the room disappears." },
    { title: "Designing for the Void", date: "Aug 15, 2025", readTime: "6 min", excerpt: "A study on minimalism and the weight of intentional design." },
    { title: "The Future of Curation", date: "Jul 02, 2025", readTime: "10 min", excerpt: "How AI is reshaping the way we discover and interact with art." }
  ];

  return (
    <section id="website" className="py-32 px-6 md:px-24 bg-ink text-paper overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div>
          <SectionHeader
            number="07"
            title="Website Concept"
            subtitle="A digital sanctuary for the brand's full collection."
          />
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl mb-4 italic serif text-paper/80">UX/UI Style</h3>
              <p className="opacity-60 leading-relaxed mb-6">
                Minimal, editorial, modern luxury. Horizontal scrolling gallery. Large-scale typography. Immersive ambient soundscapes. The interface is designed to disappear, leaving only the art.
              </p>
              <div className="flex gap-4">
                <div className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-widest opacity-40">Horizontal Scroll</div>
                <div className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-widest opacity-40">Ambient Audio</div>
                <div className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-widest opacity-40">Micro-Interactions</div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl mb-4 italic serif text-paper/80">Key Sections</h3>
              <ul className="grid grid-cols-2 gap-4 text-sm">
                {subPages.map((item, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setActiveSubPage(item.name);
                      setIsExploring(true);
                    }}
                    className="p-6 rounded-xl border border-white/5 bg-white/0 hover:bg-gradient-to-br hover:from-white/10 hover:to-transparent hover:scale-[1.03] hover:border-white/20 transition-all duration-500 cursor-pointer group"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <span className="font-medium text-paper/80 group-hover:text-paper transition-colors">
                          {item.name}
                        </span>
                        <span className="text-[10px] uppercase tracking-widest opacity-30 group-hover:opacity-60 transition-opacity">
                          ({item.sub})
                        </span>
                      </div>
                      <p className="text-[10px] opacity-30 group-hover:opacity-60 transition-opacity leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl mb-4 italic serif text-paper/80">Animation Ideas</h3>
              <p className="opacity-60 leading-relaxed">
                Parallax image reveals. Smooth page transitions (fades). Liquid distortion on hover. Text "slam-in" effects that emphasize the weight of the message.
              </p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="aspect-[3/4] bg-white/5 border border-white/10 rounded-3xl p-4 relative overflow-hidden">
            <img
              src={getSiteImage(7)}
              alt="Website Preview"
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 opacity-20 group-hover:opacity-60 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase opacity-40">Revolve / 01</div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-12 text-center z-10">
              <h4 className="text-6xl serif italic mb-4">The Void</h4>
              <button
                onClick={() => {
                  setActiveSubPage("The Gallery");
                  setIsExploring(true);
                }}
                className="text-[10px] uppercase tracking-[0.4em] opacity-40 hover:opacity-100 transition-opacity cursor-pointer flex flex-col items-center gap-2 mx-auto"
              >
                <span>Explore Collection</span>
                <div className="w-12 h-[1px] bg-paper/20 group-hover:w-24 transition-all duration-500" />
              </button>
            </div>
            <div className="absolute bottom-8 right-8 flex gap-4 z-10">
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[8px]">01</div>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[8px]">02</div>
            </div>
          </div>
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 blur-[80px] rounded-full" />
        </div>
      </div>

      {/* Full-Screen Takeover */}
      <AnimatePresence>
        {isExploring && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
            transition={{ type: 'spring', damping: 30, stiffness: 100, mass: 1 }}
            className="fixed inset-0 z-[100] bg-ink text-paper flex flex-col p-6 md:p-24 overflow-y-auto"
          >
            {/* Takeover Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-24">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.4em] opacity-40 mb-4 block">REVOLVE / {activeSubPage.toUpperCase()}</span>
                <h2 className="text-6xl md:text-8xl serif italic leading-tight">
                  {activeSubPage === "The Gallery" && "The Aesthetic of Silence"}
                  {activeSubPage === "The Archive" && "The Digital Memory"}
                  {activeSubPage === "The Journal" && "The Written Void"}
                  {activeSubPage === "The Studio" && "The Creative Core"}
                </h2>
              </div>

              <div className="flex items-center gap-12">
                <nav className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest opacity-40">
                  {subPages.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => setActiveSubPage(p.name)}
                      className={cn("hover:opacity-100 transition-opacity cursor-pointer", activeSubPage === p.name && "opacity-100 border-b border-white/20 pb-1")}
                    >
                      {p.name}
                    </button>
                  ))}
                </nav>
                <button
                  onClick={() => setIsExploring(false)}
                  className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-ink transition-all duration-700 group cursor-pointer"
                >
                  <X size={24} className="group-hover:rotate-90 transition-transform duration-700" />
                </button>
              </div>
            </div>

            {/* Takeover Content */}
            <div className="flex-1">
              {activeSubPage === "The Gallery" && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {galleryItems.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9, y: 40 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1 + 0.2,
                        duration: 1.2,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className="relative aspect-[3/5] group cursor-pointer overflow-hidden rounded-sm"
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000 grayscale hover:grayscale-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-8 left-8 z-10 w-full pr-16">
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-[10px] uppercase tracking-widest opacity-40">{item.type}</span>
                          <span className="text-[10px] opacity-40">{item.stock} left</span>
                        </div>
                        <h5 className="text-2xl serif italic mb-2">{item.title}</h5>
                        <p className="text-sm font-bold">{item.price}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeSubPage === "The Archive" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {archiveItems.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1 + 0.2,
                        duration: 1.2,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-video overflow-hidden rounded-xl mb-4 border border-white/10">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <h5 className="text-lg font-medium">{item.title}</h5>
                          <p className="text-[10px] uppercase tracking-widest opacity-40">{item.type}</p>
                        </div>
                        <span className="text-xs opacity-20 font-mono">{item.year}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeSubPage === "The Journal" && (
                <div className="max-w-4xl space-y-12">
                  {journalPosts.map((post, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className="group cursor-pointer border-b border-white/10 pb-12"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] uppercase tracking-widest opacity-40">{post.date} — {post.readTime} read</span>
                        <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                      </div>
                      <h4 className="text-3xl md:text-5xl serif italic mb-4 group-hover:pl-4 transition-all duration-500">{post.title}</h4>
                      <p className="text-lg opacity-60 leading-relaxed max-w-2xl">{post.excerpt}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeSubPage === "The Studio" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                  <div className="space-y-12">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h4 className="text-2xl mb-6 italic serif">Our Philosophy</h4>
                      <p className="text-xl opacity-70 leading-relaxed">
                        We believe that art should be a sanctuary. In an age of digital noise, we curate moments of silence. Our studio is a laboratory for conceptual exploration, where we push the boundaries of digital textures and motion.
                      </p>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="grid grid-cols-2 gap-8"
                    >
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-40">The Team</h5>
                        <ul className="space-y-2 text-sm opacity-70">
                          <li>Elena Rossi — Creative Director</li>
                          <li>Marcus Chen — Lead 3D Artist</li>
                          <li>Sarah Jenkins — Curator</li>
                          <li>David Wu — Technical Lead</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-40">Location</h5>
                        <p className="text-sm opacity-70">
                          Digital First. <br />
                          Physical Hub: Milan, IT.
                        </p>
                      </div>
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="aspect-square rounded-3xl overflow-hidden border border-white/10"
                  >
                    <img
                      src={getSiteImage(8)}
                      alt="Studio Space"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-24 flex justify-between items-end border-t border-white/10 pt-8"
            >
              <div className="text-[10px] uppercase tracking-[0.5em] opacity-20">
                {activeSubPage === "The Gallery" && "Limited editions available for purchase"}
                {activeSubPage === "The Archive" && "Exploring 5 years of digital evolution"}
                {activeSubPage === "The Journal" && "Deep dives into the digital void"}
                {activeSubPage === "The Studio" && "Crafting the future of aesthetics"}
              </div>
              <div className="flex gap-8 opacity-40 text-xs">
                {activeSubPage === "The Gallery" && <span>01 / 04</span>}
                {activeSubPage === "The Archive" && <span>01 / 06</span>}
                {activeSubPage === "The Journal" && <span>01 / 04</span>}
                {activeSubPage === "The Studio" && <span>About</span>}
                <span className="italic serif">REVOLVE Digital Sanctuary</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const BrandVoice = () => (
  <section id="voice" className="py-32 px-6 md:px-24">
    <SectionHeader
      number="08"
      title="Brand Voice"
      subtitle="How we speak to the world. Poetic, minimal, and intellectual."
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div className="space-y-12">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <MessageSquare size={120} />
          </div>
          <h3 className="text-2xl mb-6 italic serif">Tone of Voice</h3>
          <p className="opacity-70 leading-relaxed">
            We don't shout; we whisper. Our language is evocative, using metaphors of space, time, and texture. We value silence as much as sound. Every word is chosen for its weight and resonance.
          </p>
        </Card>

        <div className="space-y-8">
          <h3 className="text-2xl italic serif">Bio Variations</h3>
          <div className="space-y-4 text-sm opacity-70">
            <div className="p-6 bg-white border border-line rounded-xl italic relative group cursor-default">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-ink opacity-0 group-hover:opacity-100 transition-opacity" />
              "Reimagining the digital void. Experimental art & conceptual design."
            </div>
            <div className="p-6 bg-white border border-line rounded-xl italic relative group cursor-default">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-ink opacity-0 group-hover:opacity-100 transition-opacity" />
              "A sanctuary for the minimal. Curating the future of digital aesthetics."
            </div>
            <div className="p-6 bg-white border border-line rounded-xl italic relative group cursor-default">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-ink opacity-0 group-hover:opacity-100 transition-opacity" />
              "Art is a conversation with the unknown. Welcome to the dialogue."
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl italic serif">Example Captions</h3>
        <div className="grid grid-cols-1 gap-6">
          {[
            { text: "Silence is the canvas. Light is the brush. 'Obsidian' collection now live.", img: getSiteImage(26) },
            { text: "Finding rhythm in the digital silk. A study on motion and gravity.", img: getSiteImage(27) },
            { text: "The void is not empty. It is full of potential. What do you see?", img: getSiteImage(28) },
            { text: "Minimalism is not the absence of something. It is the perfect amount of everything.", img: getSiteImage(29) }
          ].map((caption, i) => (
            <div key={i} className="group cursor-default">
              <div className="aspect-[3/1] overflow-hidden rounded-xl mb-4 border border-line">
                <img
                  src={caption.img}
                  alt={`Caption Mood ${i}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-40 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 border-l-2 border-ink/10 bg-white/40 group-hover:border-ink transition-colors">
                <p className="text-sm italic opacity-80 leading-relaxed">"{caption.text}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-24 px-6 md:px-24 border-t border-line flex flex-col md:flex-row justify-between items-center gap-12">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-ink rounded-full" />
      </div>
      <span className="text-xs font-bold uppercase tracking-[0.3em]">REVOLVE IN ARTS</span>
    </div>

    <div className="flex items-center gap-4">
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full border border-line flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-ink hover:text-paper hover:scale-105 hover:border-transparent transition-all duration-500 ease-in-out"
        title="Instagram"
      >
        <Instagram size={16} />
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full border border-line flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-ink hover:text-paper hover:scale-105 hover:border-transparent transition-all duration-500 ease-in-out"
        title="LinkedIn"
      >
        <Linkedin size={16} />
      </a>
      <a
        href="https://behance.net"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full border border-line flex items-center justify-center opacity-40 hover:opacity-100 hover:bg-ink hover:text-paper hover:scale-105 hover:border-transparent transition-all duration-500 ease-in-out"
        title="Behance"
      >
        <span className="text-[10px] font-bold tracking-tighter">Bē</span>
      </a>
    </div>

    <p className="text-[10px] uppercase tracking-widest opacity-20">© 2026 Creative Agency / REVOLVE</p>
  </footer>
);

const BrandPositioning = () => (
  <section id="positioning" className="py-32 px-6 md:px-24 bg-ink text-paper border-y border-line">
    <SectionHeader
      number="02"
      title="Brand Positioning"
      subtitle="Defining our place in the global digital landscape."
    />

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      {[
        { title: "Mission", desc: "To bridge the gap between human emotion and digital precision, creating a sanctuary for contemplation through experimental art.", img: getSiteImage(30) },
        { title: "Vision", desc: "To become the definitive digital gallery for the next generation of collectors, where art is experienced as an immersive dialogue.", img: getSiteImage(31) },
        { title: "USP", desc: "\"The Aesthetic of Silence.\" While others shout for attention, we command it through minimal, high-fidelity conceptual storytelling.", img: getSiteImage(32) }
      ].map((item, i) => (
        <div key={i} className="space-y-8 group">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-40 group-hover:opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl italic serif">{item.title}</h3>
            <p className="text-sm opacity-60 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CompetitorAnalysis = () => (
  <section id="trends" className="py-32 px-6 md:px-24 bg-ink text-paper">
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-4">
        <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-40">09</span>
        <div className="h-[1px] flex-1 bg-paper/10" />
      </div>
      <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-4">Trends & Insights</h2>
      <p className="text-lg opacity-60 max-w-2xl leading-relaxed">Staying ahead of the digital curve through strategic foresight.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div>
          <h3 className="text-2xl mb-8 italic serif text-paper/80">Competitor Landscape</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-paper/10 pb-4 group cursor-default">
              <span className="text-sm font-bold group-hover:text-paper transition-colors">@art.select</span>
              <span className="text-[10px] opacity-40 group-hover:opacity-100 transition-opacity">Mass Curation</span>
            </div>
            <div className="flex justify-between items-center border-b border-paper/10 pb-4 group cursor-default">
              <span className="text-sm font-bold group-hover:text-paper transition-colors">@designmilk</span>
              <span className="text-[10px] opacity-40 group-hover:opacity-100 transition-opacity">Mainstream Design</span>
            </div>
            <div className="flex justify-between items-center border-b border-paper/10 pb-4 group cursor-default">
              <span className="text-sm font-bold group-hover:text-paper transition-colors">@nowness</span>
              <span className="text-[10px] opacity-40 group-hover:opacity-100 transition-opacity">Cinematic Storytelling</span>
            </div>
          </div>
          <p className="text-xs mt-8 opacity-40 italic leading-relaxed">
            REVOLVE stands out by focusing on "Digital Minimalism" and "Conceptual Depth" rather than just visual appeal. We occupy the space between high-art and digital accessibility.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl mb-8 italic serif text-paper/80">Emerging Trends</h3>
          <ul className="space-y-8">
            <li className="space-y-3 group">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold opacity-20 group-hover:opacity-100 transition-opacity">01 /</span>
                <p className="text-sm font-bold uppercase tracking-widest">Hyper-Tactile Renders</p>
              </div>
              <p className="text-xs opacity-60 leading-relaxed ml-10">Moving beyond visuals to evoke the sense of touch through digital textures. This trend is driven by a desire for physical sensation in a digital world.</p>
            </li>
            <li className="space-y-3 group">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold opacity-20 group-hover:opacity-100 transition-opacity">02 /</span>
                <p className="text-sm font-bold uppercase tracking-widest">Slow-Art Movement</p>
              </div>
              <p className="text-xs opacity-60 leading-relaxed ml-10">Long-form ambient loops that encourage longer dwell times and mindfulness. A direct response to the "fast-scroll" culture of modern social media.</p>
            </li>
            <li className="space-y-3 group">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold opacity-20 group-hover:opacity-100 transition-opacity">03 /</span>
                <p className="text-sm font-bold uppercase tracking-widest">AI-Augmented Curation</p>
              </div>
              <p className="text-xs opacity-60 leading-relaxed ml-10">Using generative tools to create infinite variations of a single conceptual theme, allowing for a more personalized and dynamic gallery experience.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative group aspect-square md:aspect-auto">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />
        <img
          src={getSiteImage(9)}
          alt="Trends Visual"
          className="w-full h-full object-cover rounded-3xl grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-8">
              <Zap size={32} className="opacity-40" />
            </div>
            <h3 className="text-4xl serif italic">The Future is <br /> Minimal</h3>
            <p className="text-xs uppercase tracking-[0.4em] opacity-40">Strategic Foresight / 2026</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Layout Component ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout = ({ children, isMenuOpen, setIsMenuOpen }: { children: React.ReactNode; isMenuOpen: boolean; setIsMenuOpen: (val: boolean) => void }) => {
  const location = useLocation();
  const activeSection = location.pathname === '/' ? 'hero' : location.pathname.substring(1);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <div className="selection:bg-ink selection:text-paper min-h-screen flex flex-col">
      <ScrollToTop />
      {/* Navigation Bar */}
      <div className={cn(
        "fixed top-0 left-0 right-0 z-[70] px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-700",
        !isMenuOpen ? "bg-paper/85 backdrop-blur-md border-b border-line shadow-sm" : "pointer-events-none"
      )}>
        {/* Logo */}
        <div className={cn(
          "transition-opacity duration-500 pointer-events-auto text-ink",
          isMenuOpen ? "opacity-0" : "opacity-100"
        )}>
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logoImg} alt="Revolving Arts" className="w-10 h-10 object-cover rounded-full border-2 border-ink group-hover:scale-110 transition-transform shadow-sm" />
          </Link>
        </div>

        {/* Desktop Menu Links */}
        <nav className={cn(
          "hidden lg:flex items-center gap-4 lg:gap-8 transition-opacity duration-500 pointer-events-auto overflow-x-auto hide-scrollbar max-w-[50vw] lg:max-w-none px-2 text-black",
          isMenuOpen ? "opacity-0" : "opacity-100"
        )}>
          {[
            { id: 'works', label: 'Works' },
            { id: 'analysis', label: 'Analysis' },
            { id: 'positioning', label: 'Positioning' },
            { id: 'visual', label: 'Visual' },
            { id: 'website', label: 'Website' },
            { id: 'voice', label: 'Voice' }
          ].map((item) => (
            <Link
              key={item.id}
              to={`/${item.id}`}
              className={cn(
                "text-[10px] uppercase tracking-[0.2em] hover:opacity-100 transition-all duration-300 font-medium whitespace-nowrap",
                location.pathname === `/${item.id}` ? "opacity-100 border-b border-black/40 pb-1" : "opacity-40"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Menu Toggle */}
        <div className="pointer-events-auto lg:hidden ml-auto">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
              "flex items-center gap-3 px-5 py-2.5 rounded-full transition-all duration-500 border cursor-pointer backdrop-blur-md",
              isMenuOpen ? "bg-paper text-ink border-transparent hover:scale-105 shadow-xl" : "bg-ink/5 text-ink border-ink/10 hover:bg-ink hover:text-paper"
            )}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">
              {isMenuOpen ? "Close" : "Menu"}
            </span>
            {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-60 bg-ink text-paper flex flex-col md:flex-row overflow-hidden"
          >
            {/* Background Image Reveal */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <AnimatePresence mode="wait">
                {hoveredLink && (
                  <motion.img 
                    key={hoveredLink}
                    src={getSiteImage(36)}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 0.15, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/40" />
            </div>

            {/* Left Side: Brand Info (Hidden on mobile) */}
            <div className="hidden md:flex w-[400px] flex-col justify-between p-16 md:p-24 border-r border-paper/10 relative z-10 shrink-0 bg-ink/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-8 block text-paper">Brand Sanctuary</span>
                <h3 className="text-5xl lg:text-6xl serif italic leading-tight text-paper">The Aesthetic <br /> of Silence.</h3>
                <p className="mt-8 opacity-40 max-w-[250px] text-sm leading-relaxed text-paper">
                  A laboratory for conceptual exploration, where we push the boundaries of digital textures and motion.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <div className="flex gap-8 mb-8 text-paper">
                  <a href="#" className="text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Instagram</a>
                  <a href="#" className="text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">LinkedIn</a>
                  <a href="#" className="text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">Behance</a>
                </div>
                <p className="text-[10px] uppercase tracking-widest opacity-20 text-paper">© 2026 REVOLVE STUDIO</p>
              </motion.div>
            </div>

            {/* Right Side: Navigation Links */}
            <div className="flex-1 relative z-10 flex flex-col justify-center p-6 sm:p-12 lg:p-24 overflow-y-auto hide-scrollbar pl-12 md:pl-24">
              <div className="flex flex-col gap-2 md:gap-4 my-auto mt-24 md:mt-auto pb-24 h-max">
                {[
                  { id: '', label: 'Home', num: '00' },
                  { id: 'works', label: 'Featured Works', num: '01' },
                  { id: 'analysis', label: 'Brand Analysis', num: '02' },
                  { id: 'positioning', label: 'Brand Positioning', num: '03' },
                  { id: 'content', label: 'Content Strategy', num: '04' },
                  { id: 'visual', label: 'Visual Direction', num: '05' },
                  { id: 'growth', label: 'Growth Strategy', num: '06' },
                  { id: 'monetization', label: 'Monetization', num: '07' },
                  { id: 'website', label: 'Website Concept', num: '08' },
                  { id: 'voice', label: 'Brand Voice', num: '09' },
                  { id: 'trends', label: 'Trends & Insights', num: '10' }
                ].map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 + 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={`/${item.id}`}
                      onClick={() => { setIsMenuOpen(false); setHoveredLink(null); }}
                      onMouseEnter={() => setHoveredLink(item.id || 'home')}
                      onMouseLeave={() => setHoveredLink(null)}
                      className="group flex flex-col md:flex-row md:items-center gap-1 md:gap-8 block w-max"
                    >
                      <span className={cn(
                        "text-[10px] md:text-sm md:w-8 font-light italic transition-all duration-300 font-serif",
                        location.pathname === `/${item.id}` ? "opacity-100 text-paper" : "opacity-40 group-hover:opacity-100 text-paper"
                      )}>{item.num}</span>
                      <span className={cn(
                        "text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter transition-all duration-500 font-light",
                        hoveredLink === (item.id || 'home') ? "text-paper translate-x-4 md:translate-x-8 mix-blend-plus-lighter" : "text-paper/40 hover:text-paper/80",
                        location.pathname === `/${item.id}` && (!hoveredLink) ? "text-paper translate-x-3" : ""
                      )}>
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      <Footer />

      {/* Side Progress */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col gap-8 items-center">
        <div className="h-32 w-[1px] bg-ink/10 relative">
          <motion.div
            className="absolute top-0 left-0 w-full bg-ink"
            initial={{ height: '0%' }}
            animate={{ height: '100%' }}
            transition={{ duration: 1 }}
          />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
          {activeSection.replace('-', ' ')}
        </span>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <Layout isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/works" element={<FeaturedWorks />} />
          <Route path="/analysis" element={<BrandAnalysis />} />
          <Route path="/positioning" element={<BrandPositioning />} />
          <Route path="/content" element={<ContentStrategy />} />
          <Route path="/visual" element={<VisualDirection />} />
          <Route path="/growth" element={<GrowthStrategy />} />
          <Route path="/monetization" element={<Monetization />} />
          <Route path="/website" element={<WebsiteConcept />} />
          <Route path="/voice" element={<BrandVoice />} />
          <Route path="/trends" element={<CompetitorAnalysis />} />
        </Routes>
      </Layout>
    </Router>
  );
}
