import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Mail } from 'lucide-react';

export function TeamSection() {
  return (
    <section id="team" className="py-20 md:py-32 bg-bg-void">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InView className="text-center">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider">
            The Team
          </h2>
        </InView>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {content.team.members.map((member, i) => (
            <InView key={member.name} delay={i * 150}>
              <Card className="glass-card h-full text-center p-8">
                <CardHeader>
                  <p className="font-code text-sm uppercase text-signal-amber">{member.role}</p>
                  <CardTitle className="font-headline text-4xl text-text-primary uppercase mt-2">{member.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-text-secondary">{member.description}</p>
                  <a href={`mailto:${member.contact}`} className="inline-flex items-center gap-2 mt-6 font-code text-text-accent hover:text-signal-amber">
                    <Mail className="h-4 w-4" /> {member.contact}
                  </a>
                </CardContent>
              </Card>
            </InView>
          ))}
        </div>
        
        <InView className="mt-16 text-center">
          <p className="font-code text-sm text-text-secondary">{content.team.credits}</p>
        </InView>
      </div>
    </section>
  );
}
