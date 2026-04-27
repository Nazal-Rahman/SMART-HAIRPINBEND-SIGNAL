import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Cpu, MemoryStick, Radio, CircuitBoard } from 'lucide-react';

const icons = [
  <Cpu key={1} className="h-8 w-8 text-signal-amber" />,
  <MemoryStick key={2} className="h-8 w-8 text-signal-amber" />,
  <Radio key={3} className="h-8 w-8 text-signal-amber" />,
  <CircuitBoard key={4} className="h-8 w-8 text-signal-amber" />,
]

export function ArchitectureSection() {
  return (
    <section id="architecture" className="py-20 md:py-32 bg-bg-void relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-blue-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <InView className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline font-bold text-4xl md:text-5xl text-text-primary uppercase tracking-wider leading-tight">
            {content.architecture.title}
          </h2>
          <p className="mt-4 font-body text-xl text-text-secondary">{content.architecture.subtitle}</p>
        </InView>

        <InView delay={200} className="mt-16 max-w-5xl mx-auto">
          <div className="p-8 glass-card">
            <div className="font-code text-center text-text-accent mb-4">SHARED I2C BUS (SDA &lt;-&gt; SCL)</div>
            <div className="relative border-t-2 border-dashed border-text-accent/50">
              {/* Vertical lines */}
              <div className="absolute top-0 left-[16.66%] h-8 border-l-2 border-dashed border-text-accent/50" />
              <div className="absolute top-0 left-[50%] h-8 border-l-2 border-dashed border-text-accent/50" />
              <div className="absolute top-0 left-[83.33%] h-8 border-l-2 border-dashed border-text-accent/50" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                {content.architecture.controllers.slice(0, 3).map((controller, i) => (
                  <div key={controller.name} className="relative glass-card p-4 border-cyan-400/20 text-center h-full flex flex-col justify-between">
                    <div>
                      <h3 className="font-code text-lg text-cyan-400">{controller.name.split('—')[0]}</h3>
                      <p className="font-code text-xs text-text-secondary">{controller.name.split('—')[1]}</p>
                      <p className="mt-2 font-body text-sm text-text-secondary">{controller.role}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="relative mt-4 flex justify-center">
                 {/* Connecting line to ESP */}
                 <div className="absolute bottom-full left-1/2 w-px h-8 bg-text-accent/50" />
                 <div className="absolute bottom-full left-1/2 w-80 h-px bg-text-accent/50 hidden md:block" />
                 <div className="absolute bottom-full left-1/2 md:left-[83.33%] w-px h-8 bg-text-accent/50" />

                 <div className="glass-card p-4 border-purple-400/20 text-center mt-8 w-full md:w-1/3 md:ml-[66.66%]">
                    <h3 className="font-code text-lg text-purple-400">{content.architecture.controllers[3].name.split('—')[0]}</h3>
                    <p className="font-code text-xs text-text-secondary">{content.architecture.controllers[3].name.split('—')[1]}</p>
                    <p className="mt-2 font-body text-sm text-text-secondary">{content.architecture.controllers[3].role}</p>
                 </div>
              </div>
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
