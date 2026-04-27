import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

export function UseCasesSection() {
  const images = Object.fromEntries(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <section id="use-cases" className="py-20 md:py-32 bg-bg-deep overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InView className="text-center">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider">
            Real-World Use Cases
          </h2>
          <p className="mt-4 font-body text-xl text-text-secondary">Where this system can save lives, today.</p>
        </InView>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.useCases.map((useCase, i) => {
            const image = images[useCase.imageId];
            return (
              <InView key={useCase.title} delay={i * 150}>
                <Card className="glass-card h-full overflow-hidden group">
                  <CardHeader className="p-0">
                    <div className="aspect-video relative">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <Badge variant="outline" className={cn("border-signal-amber text-signal-amber", {
                      "border-destructive text-destructive": useCase.urgency === "CRITICAL"
                    })}>
                      {useCase.urgency}
                    </Badge>
                    <h3 className="font-headline text-xl text-text-primary uppercase mt-4">{useCase.title}</h3>
                    <p className="font-body text-sm text-text-secondary mt-2">{useCase.risk}</p>
                  </CardContent>
                </Card>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
