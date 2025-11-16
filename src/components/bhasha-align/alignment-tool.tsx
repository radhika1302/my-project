'use client';

import { useState, useTransition } from 'react';
import { Loader2 } from 'lucide-react';

import { AlignedResult, processAndAlign } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { SourceInput } from './source-input';
import { ResultsSection } from './results-section';

export function AlignmentTool() {
  const [source1Type, setSource1Type] = useState<'url' | 'file'>('url');
  const [source1Content, setSource1Content] = useState('');
  const [source2Type, setSource2Type] = useState<'url' | 'file'>('url');
  const [source2Content, setSource2Content] = useState('');

  const [result, setResult] = useState<AlignedResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAlign = () => {
    if (!source1Content || !source2Content) {
      toast({
        variant: 'destructive',
        title: 'Missing Input',
        description: 'Please provide content for both sources.',
      });
      return;
    }

    setResult(null);

    startTransition(async () => {
      try {
        const alignmentResult = await processAndAlign({
          source1Type,
          source1Content,
          source2Type,
          source2Content,
        });
        setResult(alignmentResult);
      } catch (error: any) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Alignment Failed',
          description: error.message || 'An unknown error occurred.',
        });
        setResult(null);
      }
    });
  };

  const isLoading = isPending;

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <div className="p-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <SourceInput
              title="Source 1"
              sourceType={source1Type}
              setSourceType={setSource1Type}
              content={source1Content}
              setContent={setSource1Content}
            />
            <SourceInput
              title="Source 2"
              sourceType={source2Type}
              setSourceType={setSource2Type}
              content={source2Content}
              setContent={setSource2Content}
            />
          </div>
          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              onClick={handleAlign}
              disabled={isLoading}
              className="w-full max-w-md bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Aligning...' : 'Align Content'}
            </Button>
          </div>
        </div>
      </Card>

      {(isLoading || result) && (
        <ResultsSection isLoading={isLoading} result={result} />
      )}
    </div>
  );
}
