'use client';

import type { AlignedResult } from '@/app/actions';

export const downloadData = (result: AlignedResult) => {
  if (!result) return;
  
  const dataString = result.alignedSegments.map(
    s => `--- Segment (Similarity: ${s.similarityScore.toFixed(4)}) ---\n\n[${result.languages.language1}]:\n${s.segment1}\n\n[${result.languages.language2}]:\n${s.segment2}\n`
  ).join('\n\n');

  const blob = new Blob([dataString], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bhasha-align-results.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
