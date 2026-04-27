import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';

export function ComponentTimelineSection() {
  const years = Object.keys(content.componentTimeline);

  return (
    <section id="timeline" className="py-20 md:py-32 bg-bg-deep overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InView className="text-center">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider">
            Generation-wise Evolution
          </h2>
          <p className="mt-4 font-body text-xl text-text-secondary">From a simple circuit to an intelligent system.</p>
        </InView>
        
        <InView className="mt-16">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="relative flex p-4">
              {/* Timeline line */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border/20 -translate-y-1/2" />
              
              {years.map((year, i) => (
                <div key={year} className="relative inline-block w-full md:w-1/3 flex-shrink-0 px-4">
                  {/* Timeline Node */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-signal-amber border-2 border-bg-deep z-10" />

                  <div className="text-center mb-4">
                    <span className="font-headline text-5xl font-bold text-text-secondary">{year}</span>
                  </div>
                  
                  <div className="glass-card p-6 min-h-[300px] flex flex-col justify-between">
                    <div>
                      <Badge variant={i === 0 ? "destructive" : "secondary"} className={cn("font-code", i === 0 ? 'bg-red-800/80' : 'bg-green-800/80')}>
                        {content.componentTimeline[year as keyof typeof content.componentTimeline].label}
                      </Badge>
                      <ul className="mt-4 space-y-2 list-disc list-inside">
                        {content.componentTimeline[year as keyof typeof content.componentTimeline].components.map(comp => (
                          <li key={comp} className="font-body text-text-secondary">{comp}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4">
                      {content.componentTimeline[year as keyof typeof content.componentTimeline].flaw && (
                        <Badge variant="destructive" className="whitespace-normal h-auto py-1">
                          {content.componentTimeline[year as keyof typeof content.componentTimeline].flaw}
                        </Badge>
                      )}
                      {content.componentTimeline[year as keyof typeof content.componentTimeline].achievement && (
                        <Badge variant="default" className="whitespace-normal h-auto py-1 bg-signal-green text-black">
                          {content.componentTimeline[year as keyof typeof content.componentTimeline].achievement}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </InView>
      </div>
    </section>
  );
}
