'use server';

/**
 * @fileOverview This file defines a Genkit flow for aligning text segments from two different sources based on semantic similarity.
 *
 * - alignTextSegments - A function that takes two text strings as input and returns an alignment of the segments.
 * - AlignTextSegmentsInput - The input type for the alignTextSegments function.
 * - AlignedTextSegmentsOutput - The output type for the alignTextSegments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const AlignTextSegmentsInputSchema = z.object({
  text1: z.string().describe('The first text to align.'),
  text2: z.string().describe('The second text to align.'),
});
export type AlignTextSegmentsInput = z.infer<typeof AlignTextSegmentsInputSchema>;

const AlignedTextSegmentSchema = z.object({
  segment1: z.string().describe('A segment from the first text.'),
  segment2: z.string().describe('The corresponding segment from the second text.'),
  similarityScore: z.number().describe('A score between 0 and 1 indicating the semantic similarity between the two segments.'),
});

const AlignedTextSegmentsOutputSchema = z.array(AlignedTextSegmentSchema);
export type AlignedTextSegmentsOutput = z.infer<typeof AlignedTextSegmentsOutputSchema>;

export async function alignTextSegments(input: AlignTextSegmentsInput): Promise<AlignedTextSegmentsOutput> {
  return alignTextSegmentsFlow(input);
}

const alignmentPrompt = ai.definePrompt({
    name: 'alignmentPrompt',
    input: { schema: AlignTextSegmentsInputSchema },
    output: { schema: AlignedTextSegmentsOutputSchema },
    prompt: `You are an expert in computational linguistics. Your task is to align semantically similar sentences or segments from two provided texts.\n\n    Split each text into meaningful segments (like sentences or short paragraphs).\n    For each segment in Text 1, find the most semantically similar segment in Text 2.\n    Calculate a similarity score between 0.0 (completely different) and 1.0 (identical).\n    Return an array of aligned segment pairs with their similarity scores.\n\n    Text 1:\n    {{{text1}}}\n    \n    Text 2:\n    {{{text2}}}\n    `,
});

const alignTextSegmentsFlow = ai.defineFlow(
  {
    name: 'alignTextSegmentsFlow',
    inputSchema: AlignTextSegmentsInputSchema,
    outputSchema: AlignedTextSegmentsOutputSchema,
  },
  async (input) => {
    const { output } = await alignmentPrompt(input);
    return output || [];
  }
);
