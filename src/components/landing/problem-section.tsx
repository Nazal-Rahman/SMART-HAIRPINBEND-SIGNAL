"use client";
import { Circle, Triangle, Waves, Network } from 'lucide-react';
import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { CountUp } from '../motion/count-up';

const icons = [
  <Circle key="1" className="h-8 w-8 text-signal-amber" />,
  <Triangle key="2" className="h-8 w-8 text-signal-amber" />,
  <Waves key="3" className="h-8 w-8 text-signal-amber" />,
  <Network key="4" className="h-8 w-8 text-signal-amber" />,
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 md:py-32 bg-bg-deep relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-void to-transparent" />
      <div className="absolute bottom-0 right-0 -mr-48 -mb-48 w-96 h-96 bg-destructive/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <InView className="max-w-3xl">
          <p className="font-code text-sm text-signal-amber uppercase tracking-widest mb-4">{content.problem.tag}</p>
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider leading-tight">
            {content.problem.title}
          </h2>
        </InView>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.problem.stats.map((stat, i) => (
            <InView key={i} delay={i * 150} className="glass-card p-6 flex flex-col items-center text-center">
              <div className="font-headline font-bold text-6xl text-signal-amber">
                {typeof stat.value === 'string' && isNaN(parseFloat(stat.value)) ? (
                  stat.value
                ) : (
                  <CountUp end={parseFloat(stat.value)} suffix={stat.value.includes('M') ? 'M' : ''} decimals={stat.value.includes('.') ? 2 : 0} />
                )}
              </div>
              <p className="mt-2 font-body text-text-secondary">{stat.label}</p>
            </InView>
          ))}
        </div>

        <div className="mt-20 max-w-3xl mx-auto text-center">
          <InView>
            <p className="font-body text-lg md:text-xl text-text-secondary leading-relaxed">
              {content.problem.narrative}
            </p>
          </InView>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.problem.failedSolutions.map((solution, i) => (
            <InView key={solution.title} delay={i * 150} className="glass-card p-6">
              <div className="flex items-center gap-4">
                {icons[i]}
                <h3 className="font-headline text-xl text-text-primary uppercase">{solution.title}</h3>
              </div>
              <p className="mt-4 font-body text-sm text-text-secondary">
                {solution.problem}
              </p>
            </InView>
          ))}
        </div>
        <InView className="mt-12 text-center">
           <p className="font-body italic text-lg text-signal-amber">{content.problem.conclusion}</p>
        </InView>
      </div>
    </section>
  );
}
