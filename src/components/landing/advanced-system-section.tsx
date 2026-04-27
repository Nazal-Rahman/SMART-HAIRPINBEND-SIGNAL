import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Cloud, Sun, Moon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { cn } from '@/lib/utils';

const icons = {
  "MODE 0": <Sun className="h-8 w-8 text-yellow-400" />,
  "MODE 1": <Cloud className="h-8 w-8 text-blue-400" />,
  "MODE 2": <Moon className="h-8 w-8 text-slate-400" />,
};

const signalColors: Record<string, string> = {
  GREEN: 'bg-signal-green',
  RED: 'bg-signal-red',
  ORANGE: 'bg-signal-amber'
};

const signalTextColors: Record<string, string> = {
  GREEN: 'text-signal-green',
  RED: 'text-signal-red',
  ORANGE: 'text-signal-amber'
};


const TrafficLightIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-12 h-12 text-black/50"
    >
      <path d="M16,3H8A4,4,0,0,0,4,7V17a4,4,0,0,0,4,4h8a4,4,0,0,0,4-4V7A4,4,0,0,0,16,3Zm-4,3a2,2,0,1,1-2,2A2,2,0,0,1,12,6Zm0,6a2,2,0,1,1-2,2A2,2,0,0,1,12,12Zm0,6a2,2,0,1,1-2,2A2,2,0,0,1,12,18Z" />
    </svg>
);


export function AdvancedSystemSection() {
  return (
    <section id="advanced-system" className="py-20 md:py-32 bg-bg-deep relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-void via-bg-deep to-bg-void" />
      <div className="absolute top-0 left-0 -ml-48 -mt-48 w-96 h-96 bg-signal-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 -mr-48 -mb-48 w-96 h-96 bg-signal-amber/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <InView className="max-w-3xl">
          <p className="font-code text-sm text-signal-amber uppercase tracking-widest mb-4">The Evolution Continues</p>
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider leading-tight">
            {content.advancedSystem.title}
          </h2>
          <p className="mt-6 font-body text-lg text-text-secondary leading-relaxed">
            {content.advancedSystem.narrative}
          </p>
        </InView>

        <div className="mt-16">
          <h3 className="font-headline text-3xl text-center text-text-accent mb-8">Adaptive Multi-Sensor System</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.advancedSystem.detectionModes.map((mode, i) => (
              <InView key={mode.title} delay={i * 150}>
                <Card className="glass-card h-full text-center hover:border-signal-amber/50 transition-colors duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center bg-bg-elevated mb-4">
                      {icons[mode.title.substring(0,6) as keyof typeof icons]}
                    </div>
                    <CardTitle className="font-headline text-xl text-text-primary uppercase">{mode.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-text-secondary"><strong className="text-text-primary">Active:</strong> {mode.activeSensor}</p>
                    <p className="font-body text-sm text-muted-foreground mt-2">{mode.reason}</p>
                  </CardContent>
                </Card>
              </InView>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-headline text-3xl text-center text-text-accent mb-8">Three-Signal Logic System</h3>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.advancedSystem.signalLogic.map((signal, i) => (
              <InView key={signal.color} delay={i * 150}>
                 <div className="flex flex-col items-center text-center">
                  <div className={cn("w-24 h-24 rounded-full flex items-center justify-center animate-pulse", signalColors[signal.color])}>
                    <TrafficLightIcon />
                  </div>
                  <h4 className={cn("font-headline text-2xl uppercase mt-4", signalTextColors[signal.color])}>{signal.color}</h4>
                  <p className="font-body text-lg text-text-primary mt-2">{signal.title}</p>
                  <p className="font-body text-sm text-text-secondary mt-1">{signal.behavior}</p>
                </div>
              </InView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
