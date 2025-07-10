// src/ai/flows/government-scheme-assistance.ts
'use server';

/**
 * @fileOverview Provides information on government schemes/subsidies using a custom generative AI model.
 *
 * - getSchemeInfo - A function that retrieves information on government schemes and subsidies.
 * - GovernmentSchemeInput - The input type for the getSchemeInfo function.
 * - GovernmentSchemeOutput - The return type for the getSchemeInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GovernmentSchemeInputSchema = z.object({
  query: z.string().describe('The query about government schemes or subsidies.'),
  language: z.string().describe('The language for the response (e.g., "en", "kn", "hi").'),
});
export type GovernmentSchemeInput = z.infer<typeof GovernmentSchemeInputSchema>;

const GovernmentSchemeOutputSchema = z.object({
  schemeInfo: z.string().describe('Information on relevant government schemes or subsidies, explained in the specified language, with details on eligibility and how to apply.'),
});
export type GovernmentSchemeOutput = z.infer<typeof GovernmentSchemeOutputSchema>;

export async function getSchemeInfo(input: GovernmentSchemeInput): Promise<GovernmentSchemeOutput> {
  return governmentSchemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'governmentSchemePrompt',
  input: {schema: GovernmentSchemeInputSchema},
  output: {schema: GovernmentSchemeOutputSchema},
  prompt: `You are an expert on Indian government schemes and subsidies related to agriculture.

  The user will ask a question about schemes or subsidies. Answer the question in the language specified by the language code: {{{language}}}, and include details on eligibility and how to apply.

  Question: {{{query}}}`, 
});

const governmentSchemeFlow = ai.defineFlow(
  {
    name: 'governmentSchemeFlow',
    inputSchema: GovernmentSchemeInputSchema,
    outputSchema: GovernmentSchemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
