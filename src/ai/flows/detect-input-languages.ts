'use server';

/**
 * @fileOverview This file defines a Genkit flow to detect the languages of two input texts.
 *
 * The flow takes two text inputs and returns the detected language of each.
 * It exports the `detectInputLanguages` function, the `DetectInputLanguagesInput` type, and the `DetectInputLanguagesOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const DetectInputLanguagesInputSchema = z.object({
  text1: z.string().describe('The first input text.'),
  text2: z.string().describe('The second input text.'),
});
export type DetectInputLanguagesInput = z.infer<typeof DetectInputLanguagesInputSchema>;

const DetectInputLanguagesOutputSchema = z.object({
  language1: z.string().describe('The detected language of the first text.'),
  language2: z.string().describe('The detected language of the second text.'),
});
export type DetectInputLanguagesOutput = z.infer<typeof DetectInputLanguagesOutputSchema>;

export async function detectInputLanguages(input: DetectInputLanguagesInput): Promise<DetectInputLanguagesOutput> {
  return detectInputLanguagesFlow(input);
}

const detectLanguagesPrompt = ai.definePrompt({
  name: 'detectLanguagesPrompt',
  input: {schema: DetectInputLanguagesInputSchema},
  output: {schema: DetectInputLanguagesOutputSchema},
  prompt: `You are an expert linguist. Determine the language of each input text.\n\nText 1: {{{text1}}}\n\nText 2: {{{text2}}}\n\nRespond with the language of each text.\n`,
});

const detectInputLanguagesFlow = ai.defineFlow(
  {
    name: 'detectInputLanguagesFlow',
    inputSchema: DetectInputLanguagesInputSchema,
    outputSchema: DetectInputLanguagesOutputSchema,
  },
  async input => {
    const {output} = await detectLanguagesPrompt(input);
    return output!;
  }
);
