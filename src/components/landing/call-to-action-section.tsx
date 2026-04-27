"use client";

import { useState } from 'react';
import { InView } from '../motion/in-view';
import { content } from '@/lib/content';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Briefcase, Building, DollarSign } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { ContactForm } from '../contact-form';


const icons = [
  <Briefcase key={1} className="h-6 w-6" />,
  <Building key={2} className="h-6 w-6" />,
  <DollarSign key={3} className="h-6 w-6" />,
]

export function CallToActionSection() {
  const [openDialog, setOpenDialog] = useState<string | null>(null);

  return (
    <section id="contact" className="py-20 md:py-32 bg-bg-void relative text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-deep to-bg-void" />
      <div className="absolute inset-0 w-full h-full bg-destructive/5 blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <InView>
          <h2 className="font-headline font-bold text-4xl md:text-6xl text-text-primary uppercase tracking-wider leading-tight">
            {content.cta.title}
          </h2>
          <p className="mt-6 font-body text-xl italic text-text-secondary max-w-3xl mx-auto">{content.cta.body}</p>
        </InView>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {content.cta.buttons.map((item, i) => (
             <Dialog key={item.for} open={openDialog === item.for} onOpenChange={(isOpen) => setOpenDialog(isOpen ? item.for : null)}>
              <InView delay={i * 150}>
                <Card className="glass-card h-full text-left hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                  <CardHeader>
                    <CardTitle className="font-code text-sm uppercase text-signal-amber flex items-center gap-2">
                      {icons[i]}
                      {item.for}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col justify-between flex-grow">
                    <p className="font-body text-text-secondary">{item.text}</p>
                    <DialogTrigger asChild>
                      <Button className="mt-6 w-full">{item.cta}</Button>
                    </DialogTrigger>
                  </CardContent>
                </Card>
              </InView>
               <DialogContent className="glass-card max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl text-text-accent">Contact the Team</DialogTitle>
                  <DialogDescription>
                    Your message will be sent to the HBSS project lead.
                  </DialogDescription>
                </DialogHeader>
                <ContactForm 
                  subject={item.for} 
                  onSuccess={() => setOpenDialog(null)}
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
