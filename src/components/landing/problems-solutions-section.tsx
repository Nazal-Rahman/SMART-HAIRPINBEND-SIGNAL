import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export function ProblemsSolutionsSection() {
  return (
    <section id="problems" className="py-20 md:py-32 bg-bg-void relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-bg-deep to-transparent" />
      <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 bg-destructive/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <InView className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider leading-tight">
            Real Engineering Problems Solved
          </h2>
          <p className="mt-4 font-body text-xl text-text-secondary">Constraints are not excuses. They are the terms of real engineering.</p>
        </InView>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.problemsSolutions.map((item, i) => (
            <InView key={i} delay={i * 100}>
              <Card className="glass-card h-full border-border/10">
                <CardHeader>
                  <CardTitle className="font-headline text-lg text-destructive-foreground flex items-start gap-3">
                    <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                    <span className="text-destructive">{item.problem}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-t border-border/20 pt-4 flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-signal-green flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-signal-green font-bold">Solution</h4>
                      <p className="font-body text-sm text-text-secondary mt-1">{item.solution}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
