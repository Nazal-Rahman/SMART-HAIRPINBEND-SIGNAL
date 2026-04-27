import Link from 'next/link';
import { content } from '@/lib/content';

export function Footer() {
  return (
    <footer className="bg-bg-void border-t border-border/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="font-headline font-bold text-3xl text-signal-amber">{content.footer.brand}</h3>
            <p className="font-code text-xs text-text-secondary">{content.footer.subBrand}</p>
            <p className="mt-4 font-body text-text-secondary">{content.footer.motto}</p>
          </div>
          <div className="flex flex-col space-y-2">
            <h4 className="font-headline text-lg text-text-primary uppercase mb-2">Quick Links</h4>
            {content.navbar.links.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-body text-text-secondary hover:text-text-primary transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div>
            <h4 className="font-headline text-lg text-text-primary uppercase mb-2">Contact</h4>
            <p className="font-code text-sm text-text-secondary">{content.footer.contact}</p>
            <p className="font-code text-sm text-text-secondary">{content.footer.location}</p>
            <p className="font-code text-sm text-text-secondary mt-2">Active R&D — 2022 to Present</p>
          </div>
        </div>
        <div className="mt-16 border-t border-border/10 pt-8 text-center text-xs text-text-secondary font-code">
          <p>{content.footer.copyright}</p>
          <p className="mt-1">{content.team.credits}</p>
        </div>
      </div>
    </footer>
  );
}
