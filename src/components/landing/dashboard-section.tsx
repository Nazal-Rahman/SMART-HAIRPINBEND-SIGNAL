import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { cn } from '@/lib/utils';

export function DashboardSection() {
  const statusColor = {
    green: 'text-signal-green',
    amber: 'text-signal-amber',
    red: 'text-destructive',
  };

  return (
    <section id="status" className="py-20 md:py-32 bg-bg-deep">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InView className="max-w-4xl mx-auto glass-card p-6 md:p-8 font-code text-sm md:text-base">
          <p className="text-text-secondary">{content.dashboard.title}</p>
          <p className="text-text-secondary">{content.dashboard.subtitle}</p>
          <div className="mt-6 space-y-2">
            {content.dashboard.statuses.map((s, i) => (
              <div key={i} className="flex justify-between items-baseline">
                <p className="text-text-primary">
                  <span className={cn("mr-2", statusColor[s.color as keyof typeof statusColor])}>
                    {s.color === 'green' ? '✓' : s.color === 'amber' ? '●' : '✗'}
                  </span>
                  {s.item}
                  <span className="text-text-secondary hidden md:inline"> ....................................................................................</span>
                </p>
                <p className={cn(statusColor[s.color as keyof typeof statusColor], 'font-bold')}>{s.status}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-text-secondary">{content.dashboard.footer}</p>
          <p className="text-text-secondary">{'>'} <span className="w-2 h-4 bg-signal-amber animate-pulse inline-block" /></p>
        </InView>
      </div>
    </section>
  );
}
