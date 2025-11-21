// src/lib/actions.ts
'use server';

import {
  verifyElectionDocumentIntegrity,
  type VerifyElectionDocumentIntegrityInput,
  type VerifyElectionDocumentIntegrityOutput,
} from '@/ai/flows/verify-election-document-integrity';
import { z } from 'zod';

const ActionInputSchema = z.object({
  documentDataUri: z.string(),
  metadata: z.string(),
});

type ActionResponse = {
  data?: VerifyElectionDocumentIntegrityOutput;
  error?: string;
};

export async function performVerification(
  input: VerifyElectionDocumentIntegrityInput
): Promise<ActionResponse> {
  const parsedInput = ActionInputSchema.safeParse(input);

  if (!parsedInput.success) {
    return { error: 'Invalid input data.' };
  }

  try {
    const result = await verifyElectionDocumentIntegrity(parsedInput.data);
    return { data: result };
  } catch (error) {
    console.error('Error in AI verification flow:', error);
    return {
      error:
        'Failed to communicate with the AI verification service. Please try again later.',
    };
  }
}
