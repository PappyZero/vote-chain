// This file implements the Genkit flow for verifying the integrity of election documents using generative AI.

'use server';

/**
 * @fileOverview Verifies the integrity of official election documents using generative AI.
 *
 * - verifyElectionDocumentIntegrity - A function that handles the document verification process.
 * - VerifyElectionDocumentIntegrityInput - The input type for the verifyElectionDocumentIntegrity function.
 * - VerifyElectionDocumentIntegrityOutput - The return type for the verifyElectionDocumentIntegrity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyElectionDocumentIntegrityInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "The official election document (e.g., EC8A) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  metadata: z.string().describe('The metadata record associated with the election document.'),
});
export type VerifyElectionDocumentIntegrityInput = z.infer<typeof VerifyElectionDocumentIntegrityInputSchema>;

const VerifyElectionDocumentIntegrityOutputSchema = z.object({
  assessment: z.string().describe('An assessment of the document integrity, highlighting potential tampering, forgery, or anomalies.'),
  isTampered: z.boolean().describe('Whether or not the document has been tampered with.'),
});
export type VerifyElectionDocumentIntegrityOutput = z.infer<typeof VerifyElectionDocumentIntegrityOutputSchema>;

export async function verifyElectionDocumentIntegrity(input: VerifyElectionDocumentIntegrityInput): Promise<VerifyElectionDocumentIntegrityOutput> {
  return verifyElectionDocumentIntegrityFlow(input);
}

const verifyElectionDocumentIntegrityPrompt = ai.definePrompt({
  name: 'verifyElectionDocumentIntegrityPrompt',
  input: {schema: VerifyElectionDocumentIntegrityInputSchema},
  output: {schema: VerifyElectionDocumentIntegrityOutputSchema},
  prompt: `You are an expert in election document verification.

You will receive an official election document and its associated metadata.
Your task is to analyze the document's content and compare it against the metadata to identify any discrepancies, inconsistencies, or anomalies that may indicate tampering or forgery.

Based on your analysis, provide a clear and concise assessment of the document's integrity, highlighting any potential issues.

Document:
{{media url=documentDataUri}}

Metadata:
{{metadata}}

Is the document tampered with? Set the isTampered boolean to true or false.

Assessment:`, 
});

const verifyElectionDocumentIntegrityFlow = ai.defineFlow(
  {
    name: 'verifyElectionDocumentIntegrityFlow',
    inputSchema: VerifyElectionDocumentIntegrityInputSchema,
    outputSchema: VerifyElectionDocumentIntegrityOutputSchema,
  },
  async input => {
    const {output} = await verifyElectionDocumentIntegrityPrompt(input);
    return output!;
  }
);
