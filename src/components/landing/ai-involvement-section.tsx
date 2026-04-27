import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { BrainCircuit, Cpu } from 'lucide-react';

export function AiInvolvementSection() {
  return (
    <section id="ai" className="py-20 md:py-32 bg-bg-void">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <InView>
            <div className="flex items-center gap-4">
              <BrainCircuit className="h-10 w-10 text-signal-amber" />
              <h3 className="font-headline text-3xl text-text-primary uppercase">The Idea Was Always Human</h3>
            </div>
            <p className="mt-6 font-body text-lg text-text-secondary leading-relaxed">{content.aiInvolvement.humanSide}</p>
          </InView>
          <InView delay={200}>
            <div className="flex items-center gap-4">
              <Cpu className="h-10 w-10 text-cyan-400" />
              <h3 className="font-headline text-3xl text-text-primary uppercase">Where AI Helped</h3>
            </div>
            <p className="mt-6 font-body text-lg text-text-secondary leading-relaxed">{content.aiInvolvement.aiSide}</p>
          </InView>
        </div>
        <InView className="mt-16 text-center">
          <p className="font-body text-2xl italic text-signal-amber">{content.aiInvolvement.conclusion}</p>
        </InView>
      </div>
    </section>
  );
}
