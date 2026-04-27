import { InView } from '@/components/motion/in-view';
import { content } from '@/lib/content';

export function PreHeader() {
  return (
    <InView
      className="bg-bg-deep text-center text-xs text-muted-foreground p-2 font-code"
    >
      {content.preHeader}
    </InView>
  );
}
