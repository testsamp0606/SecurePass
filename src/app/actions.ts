'use server';

import {
  generateEncryptionTool,
  type GenerateEncryptionToolInput,
} from '@/ai/flows/generate-encryption-tool';

export async function suggestEncryptionTool(prevState: any, formData: FormData) {
  const input: GenerateEncryptionToolInput = {
    securityRequirements: formData.get('securityRequirements') as string,
  };

  if (!input.securityRequirements) {
    return { success: false, error: 'Security requirements are required.' };
  }

  try {
    const result = await generateEncryptionTool(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate suggestion. Please try again later.' };
  }
}
