'use client';

import { useState } from 'react';
import type { AlignedResult } from '@/app/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Download, Languages, List, TableIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { downloadData } from '@/lib/client-utils';

type ResultsSectionProps = {
  isLoading: boolean;
  result: AlignedResult | null;
};

export function ResultsSection({ isLoading, result }: ResultsSectionProps) {
  const [viewMode, setViewMode] = useState<'table' | 'list'>('table');

  const handleDownload = () => {
    if (!result) return;
    downloadData(result);
  };

  const renderTableSkeletons = () => (
    Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-8 w-full" /></TableCell>
        <TableCell><Skeleton className="h-8 w-full" /></TableCell>
      </TableRow>
    ))
  );

  const renderListSkeletons = () => (
    Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="py-4 border-b last:border-b-0">
        <Skeleton className="h-5 w-1/4 mb-2" />
        <Skeleton className="h-8 w-full mb-4" />
        <Skeleton className="h-5 w-1/4 mb-2" />
        <Skeleton className="h-8 w-full" />
      </div>
    ))
  );

  return (
    <div className="animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
        <Card className="shadow-lg">
            <CardHeader>
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                <h3 className="text-2xl font-headline">Alignment Results</h3>
                <p className="text-sm text-muted-foreground">
                    {result ? `Aligned text segments shown below.` : 'Awaiting alignment process to complete.'}
                </p>
                </div>
                {(isLoading || result) && (
                <div className="flex w-full flex-col items-start gap-4 md:w-auto md:flex-row md:items-center">
                    {result && (
                      <div className="flex items-center gap-2 rounded-md border bg-card p-2 text-sm font-medium">
                          <Languages className="h-5 w-5 text-primary"/>
                          <span>{result.languages.language1.toUpperCase()}</span>
                          <span>→</span>
                          <span>{result.languages.language2.toUpperCase()}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1 rounded-md border bg-background p-1">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant={viewMode === 'table' ? 'secondary' : 'ghost'}
                              size="sm"
                              onClick={() => setViewMode('table')}
                              className="p-2"
                              aria-label="Table View"
                            >
                              <TableIcon className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Table View</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                              size="sm"
                              onClick={() => setViewMode('list')}
                              className="p-2"
                              aria-label="List View"
                            >
                              <List className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>List View</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    {result && (
                      <Button onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Download .txt
                      </Button>
                    )}
                </div>
                )}
            </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'table' ? (
                <div className="max-h-[600px] overflow-auto rounded-md border">
                  <Table>
                  <TableHeader className="sticky top-0 bg-muted/50 backdrop-blur-sm">
                      <TableRow>
                      <TableHead className="w-1/2 font-bold text-foreground">
                          {isLoading ? <Skeleton className="h-5 w-24" /> : result?.languages.language1 ? `Source 1 (${result.languages.language1.toUpperCase()})` : "Source 1"}
                      </TableHead>
                      <TableHead className="w-1/2 font-bold text-foreground">
                          {isLoading ? <Skeleton className="h-5 w-24" /> : result?.languages.language2 ? `Source 2 (${result.languages.language2.toUpperCase()})` : "Source 2"}
                      </TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {isLoading ? renderTableSkeletons() : (
                      result?.alignedSegments.map((segment, index) => (
                          <TableRow key={index} className="transition-colors hover:bg-primary/5">
                          <TableCell className="align-top" style={{ whiteSpace: 'pre-wrap' }}>
                              {segment.segment1}
                          </TableCell>
                          <TableCell className="align-top" style={{ whiteSpace: 'pre-wrap' }}>
                              {segment.segment2}
                          </TableCell>
                          </TableRow>
                      ))
                      )}
                      {!isLoading && (!result || result.alignedSegments.length === 0) && (
                          <TableRow>
                              <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
                                  No results to display. Start by aligning content above.
                              </TableCell>
                          </TableRow>
                      )}
                  </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="max-h-[600px] overflow-auto rounded-md border">
                  <div className="p-4">
                    {isLoading ? renderListSkeletons() : 
                      result?.alignedSegments.map((segment, index) => (
                        <div key={index} className="relative py-4 border-b last:border-b-0">
                          <div className="absolute top-4 right-4">
                              <Badge variant="secondary">Score: {segment.similarityScore.toFixed(3)}</Badge>
                          </div>
                          <div className="space-y-4">
                            <div className="space-y-1 pr-28">
                              <h4 className="font-bold text-sm text-primary">{`Source 1 (${result.languages.language1.toUpperCase()})`}</h4>
                              <p className="whitespace-pre-wrap text-foreground">{segment.segment1}</p>
                            </div>
                            <div className="space-y-1 pr-28">
                              <h4 className="font-bold text-sm text-primary">{`Source 2 (${result.languages.language2.toUpperCase()})`}</h4>
                              <p className="whitespace-pre-wrap text-foreground">{segment.segment2}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                    {!isLoading && (!result || result.alignedSegments.length === 0) && (
                        <div className="h-24 flex items-center justify-center text-center text-muted-foreground">
                            No results to display. Start by aligning content above.
                        </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
        </Card>
    </div>
  );
}
