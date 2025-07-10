'use server';

/**
 * @fileOverview Market Price Analysis AI agent.
 *
 * - getMarketPriceAnalysis - A function that handles the market price analysis process.
 * - GetMarketPriceAnalysisInput - The input type for the getMarketPriceAnalysis function.
 * - GetMarketPriceAnalysisOutput - The return type for the getMarketPriceAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetMarketPriceAnalysisInputSchema = z.object({
  query: z.string().describe('The query about market price.'),
  language: z.string().describe('The language for the response (e.g., "en", "kn", "hi").'),
});
export type GetMarketPriceAnalysisInput = z.infer<typeof GetMarketPriceAnalysisInputSchema>;

const GetMarketPriceAnalysisOutputSchema = z.object({
  analysis: z.string().describe('The analysis of the market price.'),
});
export type GetMarketPriceAnalysisOutput = z.infer<typeof GetMarketPriceAnalysisOutputSchema>;

export async function getMarketPriceAnalysis(input: GetMarketPriceAnalysisInput): Promise<GetMarketPriceAnalysisOutput> {
  return getMarketPriceAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getMarketPriceAnalysisPrompt',
  input: {schema: GetMarketPriceAnalysisInputSchema},
  output: {schema: GetMarketPriceAnalysisOutputSchema},
  prompt: `You are an expert market analyst specializing in Indian agriculture.

You will use this information to analyze the market price, and any trends it has. You will provide guidance to farmers to make informed selling decisions.
Your response should be in the language specified by the language code: {{{language}}}.

Use the following as the primary source of information about the market price.

Query: {{{query}}}`,
});

const getMarketPriceAnalysisFlow = ai.defineFlow(
  {
    name: 'getMarketPriceAnalysisFlow',
    inputSchema: GetMarketPriceAnalysisInputSchema,
    outputSchema: GetMarketPriceAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
