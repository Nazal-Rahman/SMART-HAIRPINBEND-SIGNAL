import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { HeroAnimation } from './hero-animation';
import { InView } from '../motion/in-view';

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] w-full overflow-hidden bg-bg-void">
      <div className="container mx-auto grid md:grid-cols-2 items-center h-full gap-8 px-4 sm:px-6 lg:px-8">
        <InView className="relative z-10">
          <div className="max-w-xl">
            <p className="font-code text-sm text-signal-amber uppercase tracking-widest mb-4">
              {content.hero.tag}
            </p>
            <h1 className="font-headline font-bold text-5xl md:text-7xl text-text-primary uppercase tracking-wider leading-tight whitespace-pre-line">
              {content.hero.title}
            </h1>
            <p className="font-body italic text-xl md:text-2xl text-text-secondary mt-6">
              "{content.hero.subtitle}"
            </p>
            <p className="font-body text-base text-text-secondary max-w-lg mt-8">
              {content.hero.body}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="font-headline uppercase tracking-widest text-lg transition-transform hover:scale-105">
                <a href="#story">
                  Read Our Story <ArrowDown className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-headline uppercase tracking-widest text-lg border-signal-amber/50 hover:bg-signal-amber/10 hover:border-signal-amber hover:text-text-primary transition-all hover:scale-105">
                <a href="#architecture">
                  View Architecture <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </InView>
        <div className="absolute md:relative inset-0 md:inset-auto h-full w-full md:h-full md:w-auto z-0">
            <HeroAnimation />
        </div>
      </div>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="font-code text-xs text-signal-amber uppercase">Scroll</span>
        <div className="w-px h-10 bg-signal-amber/50 animate-pulse" />
      </div>
    </section>
  );
}
