import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

export function ImplementationSection() {
  return (
    <section id="roadmap" className="py-20 md:py-32 bg-bg-deep">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InView className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider">
            {content.implementation.title}
          </h2>
        </InView>

        <div className="mt-16 max-w-2xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-border/20 -translate-x-1/2" />
            
            <div className="space-y-16">
              {content.implementation.phases.map((phase, i) => (
                <InView key={phase.name} className="relative">
                  <div className="absolute left-4 md:left-1/2 top-1 w-4 h-4 rounded-full bg-bg-deep border-2 -translate-x-1/2 z-10" style={{ borderColor: phase.status === 'CURRENT' ? 'hsl(var(--signal-green))' : 'hsl(var(--signal-amber))' }} />
                  <div className="md:grid md:grid-cols-2 md:gap-8 items-start">
                    <div className={cn("md:text-right", i % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2')}>
                      <h3 className="font-headline text-2xl text-text-primary uppercase pl-10 md:pl-0 md:pr-0">
                        <span className={cn(phase.status === "CURRENT" ? "text-signal-green" : "text-signal-amber")}>Phase {i+1}: </span> 
                        {phase.name}
                      </h3>
                      <Badge className={cn("mt-2", phase.status === "CURRENT" ? "bg-signal-green text-black" : "bg-signal-amber text-black")}>
                        {phase.status}
                      </Badge>
                    </div>
                    <div className={cn("mt-4 md:mt-0 pl-10 md:pl-0", i % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:text-right')}>
                      <ul className="space-y-1">
                        {phase.details.map(detail => (
                          <li key={detail} className="font-body text-text-secondary">{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </InView>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
