import { Languages } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-border/50 bg-background/80 py-4 backdrop-blur-sm">
      <div className="container mx-auto flex max-w-7xl items-center justify-center gap-3 text-center">
        <Languages className="h-10 w-10 text-primary" />
        <div>
          <h1 className="font-headline text-4xl font-bold tracking-wide text-primary">
            BhashaAlign
          </h1>
          <p className="mt-1 text-sm text-muted-foreground md:text-base">
            Seamlessly Align Multilingual Content from Web or Files
          </p>
        </div>
      </div>
    </header>
  );
}
