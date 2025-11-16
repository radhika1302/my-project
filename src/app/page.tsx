import { Header } from '@/components/bhasha-align/header';
import { AlignmentTool } from '@/components/bhasha-align/alignment-tool';

export default function BhashaAlignPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background text-foreground">
      <Header />
      <main className="container w-full max-w-7xl flex-1 px-4 py-8 md:py-12">
        <AlignmentTool />
      </main>
      <footer className="w-full py-6">
        <div className="text-center text-sm text-muted-foreground">
          Built with ❤️ for a multilingual India.
        </div>
      </footer>
    </div>
  );
}
