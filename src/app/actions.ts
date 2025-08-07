'use server';

import { config } from 'dotenv';
config();

import { generateSolution } from '@/ai/flows/generate-solution';
import { z } from 'zod';

const cubeStateSchema = z.string().regex(/^[URFDLB]{54}$/, { message: "Cube state must be 54 characters long using only U, R, F, D, L, B."});

export async function getSolution(cubeState: string) {
  try {
    const validatedState = cubeStateSchema.parse(cubeState);
    const result = await generateSolution({ cubeState: validatedState });
    return { success: true, solution: result.solution };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors.map(e => e.message).join(', ') };
    }
    console.error('Error generating solution:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, error: `Failed to generate solution. ${errorMessage}` };
  }
}
