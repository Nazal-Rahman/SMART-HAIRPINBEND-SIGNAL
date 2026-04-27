import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Lightbulb, TestTube2 } from 'lucide-react';

const YearSection = ({ year, title, narrative, lesson, children, reverse=false }: { year: string, title: string, narrative: string, lesson: string, children?: React.ReactNode, reverse?: boolean }) => (
  <div className="relative md:grid md:grid-cols-2 md:gap-16 items-center">
    <div className={`absolute top-0 ${reverse ? 'right-0' : 'left-0'} font-headline font-bold text-[20vw] md:text-[15vw] text-text-primary/5 -z-10 select-none`}>{year}</div>
    <div className={`md:col-start-${reverse ? 2 : 1}`}>
      <InView>
        <h3 className="font-headline font-bold text-4xl text-text-accent mb-6">{title}</h3>
        <div className="font-body text-lg text-text-secondary space-y-6 leading-relaxed">
          {narrative.split('... ').map((p, i) => <p key={i}>{p}{narrative.split('... ').length -1 !== i && '...'}</p>)}
        </div>
      </InView>
    </div>
    <div className={`md:col-start-${reverse ? 1 : 2} row-start-1 mt-12 md:mt-0`}>
      <InView delay={200}>
        <div className="glass-card p-8 border-signal-amber/20">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="h-7 w-7 text-signal-amber" />
            <h4 className="font-headline text-2xl text-text-primary uppercase">The Lesson of {year}</h4>
          </div>
          <p className="font-body text-text-secondary">{lesson}</p>
        </div>
        {children}
      </InView>
    </div>
  </div>
);


export function OriginStorySection() {
  const { year2022, year2023 } = content.originStory;

  return (
    <section id="story" className="py-20 md:py-32 bg-bg-deep overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        <YearSection year="2022" title={year2022.title} narrative={year2022.narrative} lesson={year2022.lesson} />
        <YearSection year="2023" title={year2023.title} narrative={year2023.narrative} lesson={year2023.lesson} reverse={true}>
          <div className="mt-8 glass-card p-6 border-signal-green/20">
            <div className="flex items-center gap-3 mb-4">
              <TestTube2 className="h-7 w-7 text-signal-green" />
              <h4 className="font-headline text-2xl text-text-primary uppercase">Critical Innovation</h4>
            </div>
            <p className="font-body text-text-secondary"><span className="text-signal-green font-bold">3-Second Safety Hold:</span> Signal stays RED for 3 seconds after detection clears. Prevents premature entry and accounts for large vehicles like buses partially occupying the bend.</p>
          </div>
        </YearSection>
      </div>
    </section>
  );
}
