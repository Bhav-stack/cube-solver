// src/ai/flows/generate-solution.ts
'use server';
/**
 * @fileOverview A Rubik's Cube solution generator.
 * 
 * - generateSolution - A function that generates a solution for a given Rubik's Cube configuration.
 * - GenerateSolutionInput - The input type for the generateSolution function.
 * - GenerateSolutionOutput - The return type for the generateSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CubeStateSchema = z.string().describe('A string representing the state of the Rubik\'s Cube.');

const GenerateSolutionInputSchema = z.object({
  cubeState: CubeStateSchema.describe('The current state of the Rubik\'s Cube as a string.'),
});
export type GenerateSolutionInput = z.infer<typeof GenerateSolutionInputSchema>;

const GenerateSolutionOutputSchema = z.object({
  solution: z.string().describe('A space-separated sequence of moves to solve the Rubik\'s Cube (e.g., "R U R\' F2").'),
});
export type GenerateSolutionOutput = z.infer<typeof GenerateSolutionOutputSchema>;

export async function generateSolution(input: GenerateSolutionInput): Promise<GenerateSolutionOutput> {
  return generateSolutionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSolutionPrompt',
  input: {schema: GenerateSolutionInputSchema},
  output: {schema: GenerateSolutionOutputSchema},
  prompt: `You are a Rubik's Cube expert. Your task is to provide a step-by-step solution to solve the cube based on its current state.

The cube's state is represented by a 54-character string. Each character corresponds to a sticker on the cube, starting with the Up face, then Right, Front, Down, Left, and finally Back face. Each face is read from top to bottom, left to right.

- U: Up face (White)
- R: Right face (Red)
- F: Front face (Green)
- D: Down face (Yellow)
- L: Left face (Orange)
- B: Back face (Blue)

Given the following cube state, generate a valid, space-separated sequence of moves using standard notation to solve it.

Cube State: {{{cubeState}}}
`,
});

const generateSolutionFlow = ai.defineFlow(
  {
    name: 'generateSolutionFlow',
    inputSchema: GenerateSolutionInputSchema,
    outputSchema: GenerateSolutionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
