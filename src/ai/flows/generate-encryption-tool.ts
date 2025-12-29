'use server';

/**
 * @fileOverview A flow for suggesting the most effective end-to-end encryption tool based on the organization's security requirements.
 *
 * - generateEncryptionTool - A function that suggests the most effective encryption tool.
 * - GenerateEncryptionToolInput - The input type for the generateEncryptionTool function.
 * - GenerateEncryptionToolOutput - The return type for the generateEncryptionTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEncryptionToolInputSchema = z.object({
  securityRequirements: z
    .string()
    .describe(
      'A detailed description of the organization security requirements, including compliance standards, data sensitivity levels, and threat model.'
    ),
});
export type GenerateEncryptionToolInput = z.infer<typeof GenerateEncryptionToolInputSchema>;

const GenerateEncryptionToolOutputSchema = z.object({
  toolName: z.string().describe('The name of the recommended encryption tool.'),
  justification: z
    .string()
    .describe(
      'A detailed explanation of why the tool is the most effective choice, based on the provided security requirements.'
    ),
});
export type GenerateEncryptionToolOutput = z.infer<typeof GenerateEncryptionToolOutputSchema>;

export async function generateEncryptionTool(
  input: GenerateEncryptionToolInput
): Promise<GenerateEncryptionToolOutput> {
  return generateEncryptionToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEncryptionToolPrompt',
  input: {schema: GenerateEncryptionToolInputSchema},
  output: {schema: GenerateEncryptionToolOutputSchema},
  prompt: `You are an expert in data encryption and security.
  Based on the organization's security requirements, you will suggest the most effective end-to-end encryption tool and justify your recommendation.

  Security Requirements: {{{securityRequirements}}}

  Tool Name: 
  Justification:`, // Ensure the LLM returns the tool name and justification.
});

const generateEncryptionToolFlow = ai.defineFlow(
  {
    name: 'generateEncryptionToolFlow',
    inputSchema: GenerateEncryptionToolInputSchema,
    outputSchema: GenerateEncryptionToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
