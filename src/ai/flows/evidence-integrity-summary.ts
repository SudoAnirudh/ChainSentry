'use server';

/**
 * @fileOverview A flow to generate a short AI-powered summary of an uploaded piece of evidence.
 *
 * - evidenceIntegritySummary - A function that handles the evidence integrity summary generation.
 * - EvidenceIntegritySummaryInput - The input type for the evidenceIntegritySummary function.
 * - EvidenceIntegritySummaryOutput - The return type for the evidenceIntegritySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvidenceIntegritySummaryInputSchema = z.object({
  evidenceDataUri: z
    .string()
    .describe(
      "A file of evidence, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the evidence.'),
});
export type EvidenceIntegritySummaryInput = z.infer<typeof EvidenceIntegritySummaryInputSchema>;

const EvidenceIntegritySummaryOutputSchema = z.object({
  summary: z.string().describe('A short AI-powered summary of the evidence integrity.'),
});
export type EvidenceIntegritySummaryOutput = z.infer<typeof EvidenceIntegritySummaryOutputSchema>;

export async function evidenceIntegritySummary(input: EvidenceIntegritySummaryInput): Promise<EvidenceIntegritySummaryOutput> {
  return evidenceIntegritySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evidenceIntegritySummaryPrompt',
  input: {schema: EvidenceIntegritySummaryInputSchema},
  output: {schema: EvidenceIntegritySummaryOutputSchema},
  prompt: `You are an AI assistant that analyzes evidence files and generates a short summary of their integrity.

  Description: {{{description}}}
  File: {{media url=evidenceDataUri}}

  Generate a short summary highlighting any potential issues or confirming its integrity.`,
});

const evidenceIntegritySummaryFlow = ai.defineFlow(
  {
    name: 'evidenceIntegritySummaryFlow',
    inputSchema: EvidenceIntegritySummaryInputSchema,
    outputSchema: EvidenceIntegritySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
