/**
 * @fileOverview Extracts and preprocesses text content from a given URL or file data.
 *
 * - extractAndPreprocessContent - A function that handles the extraction and preprocessing of content.
 * - ExtractAndPreprocessContentInput - The input type for the extractAndPreprocessContent function.
 * - ExtractAndPreprocessContentOutput - The return type for the extractAndPreprocessContent function.
 */
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { JSDOM } from 'jsdom';

const ExtractAndPreprocessContentInputSchema = z.object({
  sourceType: z.enum(['url', 'file']).describe('The type of the content source: URL or file.'),
  sourceContent: z.string().describe('The URL or the content of the file as a string.'),
  language: z.string().optional().describe('The language of the content.').default('auto'),
});

export type ExtractAndPreprocessContentInput = z.infer<typeof ExtractAndPreprocessContentInputSchema>;

const ExtractAndPreprocessContentOutputSchema = z.object({
  extractedText: z.string().describe('The extracted and preprocessed text content.'),
});

export type ExtractAndPreprocessContentOutput = z.infer<typeof ExtractAndPreprocessContentOutputSchema>;

/**
 * Extracts and preprocesses text content from a given URL or file data.
 * @param input - The input containing the source type (URL or file) and the content.
 * @returns The extracted and preprocessed text content.
 */
export async function extractAndPreprocessContent(input: ExtractAndPreprocessContentInput): Promise<ExtractAndPreprocessContentOutput> {
  return extractAndPreprocessContentFlow(input);
}

const extractAndPreprocessContentPrompt = ai.definePrompt({
  name: 'extractAndPreprocessContentPrompt',
  input: {schema: z.object({ sourceContent: z.string() })},
  output: {schema: ExtractAndPreprocessContentOutputSchema},
  prompt: `You are an expert in extracting and preprocessing text content from various sources.

  Based on the source content provided, extract the main textual content, removing any HTML tags, irrelevant scripts, or styling.
  Ensure the extracted text is clean, readable, and free from any noise.
  
  Source Content: {{{sourceContent}}}

  Extracted Text:` // No Handlebars in the output
});

const extractAndPreprocessContentFlow = ai.defineFlow(
  {
    name: 'extractAndPreprocessContentFlow',
    inputSchema: ExtractAndPreprocessContentInputSchema,
    outputSchema: ExtractAndPreprocessContentOutputSchema,
  },
  async input => {
    let content = input.sourceContent;

    if (input.sourceType === 'url') {
      try {
        const response = await fetch(input.sourceContent);
        content = await response.text();

        // Extract text from HTML content using JSDOM
        const dom = new JSDOM(content);
        // Prioritize main content, but fall back to body
        const mainContent = dom.window.document.querySelector('main') || dom.window.document.body;
        content = mainContent.textContent || '';
      } catch (error) {
        console.error('Error fetching URL:', error);
        throw new Error(`Failed to fetch URL: ${input.sourceContent}`);
      }
    }

    const {output} = await extractAndPreprocessContentPrompt({ sourceContent: content });
    return output!;
  }
);