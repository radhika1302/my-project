
'use server';

import { alignTextSegments, type AlignedTextSegmentsOutput } from '@/ai/flows/align-text-segments';
import { detectInputLanguages, type DetectInputLanguagesOutput } from '@/ai/flows/detect-input-languages';
import { extractAndPreprocessContent } from '@/ai/flows/extract-and-preprocess-content';
import { z } from 'zod';

const processSchema = z.object({
  source1Type: z.enum(['url', 'file']),
  source1Content: z.string().min(1, 'Source 1 is required.'),
  source2Type: z.enum(['url', 'file']),
  source2Content: z.string().min(1, 'Source 2 is required.'),
});

export type AlignedResult = {
  alignedSegments: AlignedTextSegmentsOutput;
  languages: DetectInputLanguagesOutput;
};

export async function processAndAlign(
  input: z.infer<typeof processSchema>
): Promise<AlignedResult> {
  const validation = processSchema.safeParse(input);
  if (!validation.success) {
    throw new Error(validation.error.issues.map(i => i.message).join(', '));
  }
  const { source1Type, source1Content, source2Type, source2Content } = validation.data;
  
  try {
    const [extracted1, extracted2] = await Promise.all([
      extractAndPreprocessContent({
        sourceType: source1Type, sourceContent: source1Content,
        language: ''
      }),
      extractAndPreprocessContent({
        sourceType: source2Type, sourceContent: source2Content,
        language: ''
      })
    ]);
    const text1 = extracted1.extractedText;
    const text2 = extracted2.extractedText;

    if (!text1 || !text2) {
      throw new Error("Could not extract text from one or both sources.");
    }
    
    const [languages, alignedSegments] = await Promise.all([
      detectInputLanguages({ text1, text2 }),
      alignTextSegments({ text1, text2 })
    ]);
    
    if (!alignedSegments || alignedSegments.length === 0) {
        throw new Error("Alignment process did not return any segments. The sources might be too different or empty.");
    }

    return { alignedSegments, languages };
  } catch (e: any) {
    console.error("Alignment failed:", e);
    throw new Error(e.message || 'An unknown error occurred during alignment.');
  }
}
