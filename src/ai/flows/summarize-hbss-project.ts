'use server';
/**
 * @fileOverview A Genkit flow that summarizes sections of the HBSS project documentation
 * or answers specific questions based on the provided content.
 *
 * - summarizeHbssProject - A function that handles the summarization or question answering process.
 * - SummarizeHbssProjectInput - The input type for the summarizeHbssProject function.
 * - SummarizeHbssProjectOutput - The return type for the summarizeHbssProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHbssProjectInputSchema = z.object({
  query: z.string().describe('The user\'s question or request for a summary.'),
  projectContent: z
    .string()
    .describe(
      'The full content of the HBSS project documentation to be used as context.'
    ),
});
export type SummarizeHbssProjectInput = z.infer<
  typeof SummarizeHbssProjectInputSchema
>;

const SummarizeHbssProjectOutputSchema = z.object({
  summary: z.string().describe('The AI-generated summary or answer.'),
});
export type SummarizeHbssProjectOutput = z.infer<
  typeof SummarizeHbssProjectOutputSchema
>;

const hbssSummaryPrompt = ai.definePrompt({
  name: 'hbssSummaryPrompt',
  input: {schema: SummarizeHbssProjectInputSchema},
  output: {schema: SummarizeHbssProjectOutputSchema},
  prompt: `You are an expert on the "SMART HAIRPIN BEND SAFETY SYSTEM (HBSS)" project.
Your task is to answer user questions or provide summaries based ONLY on the provided project content.
Do not make up any information. If the answer is not in the provided content, state that you don't have enough information.

Project Content:
{{{projectContent}}}

User Query:
{{{query}}}

Please provide a concise and accurate response based on the above.`,
});

const summarizeHbssProjectFlow = ai.defineFlow(
  {
    name: 'summarizeHbssProjectFlow',
    inputSchema: SummarizeHbssProjectInputSchema,
    outputSchema: SummarizeHbssProjectOutputSchema,
  },
  async input => {
    const {output} = await hbssSummaryPrompt(input);
    return output!;
  }
);

export async function summarizeHbssProject(
  input: SummarizeHbssProjectInput
): Promise<SummarizeHbssProjectOutput> {
  return summarizeHbssProjectFlow(input);
}
