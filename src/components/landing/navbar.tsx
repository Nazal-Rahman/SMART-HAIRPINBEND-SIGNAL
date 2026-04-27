"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { content } from '@/lib/content';
import { Button } from '../ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = content.navbar.links.map(link => (
    <a
      key={link}
      href={`#${link.toLowerCase()}`}
      className="font-headline tracking-widest text-sm uppercase text-text-secondary hover:text-text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-full after:bg-signal-amber after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100"
    >
      {link}
    </a>
  ));

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      "bg-transparent border-b border-border/10 backdrop-blur-lg",
      isScrolled && "bg-[hsl(var(--bg-void)/0.9)] border-border/20"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col">
            <span className="font-headline font-bold text-2xl text-signal-amber">{content.navbar.brand}</span>
            <span className="font-code text-xs text-text-secondary -mt-1">{content.navbar.subBrand}</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks}
          </nav>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-text-primary" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-bg-deep border-l-border/20">
                <nav className="flex flex-col items-center justify-center h-full space-y-8">
                  {content.navbar.links.map(link => (
                    <SheetClose key={link} asChild>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="font-headline tracking-widest text-xl uppercase text-text-secondary hover:text-text-primary transition-colors"
                      >
                        {link}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
