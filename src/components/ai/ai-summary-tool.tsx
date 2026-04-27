"use client";

import { useState } from 'react';
import { Bot, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { getAiSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';

export function AiSummaryTool() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setSummary('');

    const result = await getAiSummary(query);

    if (result.success) {
      setSummary(result.summary);
    } else {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: result.error || 'Could not generate summary.',
      });
    }

    setIsLoading(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg shadow-primary/30 animate-pulse"
        >
          <Bot className="h-7 w-7" />
          <span className="sr-only">Ask AI about this project</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl text-text-accent">Ask AI About HBSS</SheetTitle>
          <SheetDescription className="font-body">
            Get a quick summary of a section or ask a specific question about the project. The AI will answer based on the content of this page.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col flex-grow gap-4 py-4">
          <Textarea
            placeholder="e.g., 'Summarize the problems with existing solutions' or 'What is the 3-second hold?'"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-grow min-h-[100px] font-body bg-background"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !query.trim()}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Ask Question
              </>
            )}
          </Button>
        </form>
        
        {(isLoading || summary) && (
          <div className="flex-grow border-t border-border/20 pt-4 overflow-hidden">
            <h3 className="text-lg font-headline text-text-accent mb-2">AI Response:</h3>
            <ScrollArea className="h-full pr-4">
              {isLoading && !summary && (
                <div className="space-y-2">
                  <div className="h-4 w-full animate-pulse rounded-md bg-muted/50" />
                  <div className="h-4 w-5/6 animate-pulse rounded-md bg-muted/50" />
                  <div className="h-4 w-full animate-pulse rounded-md bg-muted/50" />
                </div>
              )}
              {summary && <p className="font-body text-sm whitespace-pre-wrap">{summary}</p>}
            </ScrollArea>
          </div>
        )}

        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
