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
  solution: z.string().describe('A sequence of moves to solve the Rubik\'s Cube.'),
});
export type GenerateSolutionOutput = z.infer<typeof GenerateSolutionOutputSchema>;

export async function generateSolution(input: GenerateSolutionInput): Promise<GenerateSolutionOutput> {
  return generateSolutionFlow(input);
}

const solveCube = ai.defineTool(
  {
    name: 'solveCube',
    description: 'Solves a Rubik\'s Cube given its current state using Kociemba\'s algorithm.',
    inputSchema: z.object({
      cubeState: z.string().describe('The current state of the Rubik\'s Cube.'),
    }),
    outputSchema: z.string(),
  },
  async input => {
    // TODO: Implement Kociemba's algorithm or call an external API/library here.
    // Placeholder implementation:
    return `R U R' U'`;
  }
);

const prompt = ai.definePrompt({
  name: 'generateSolutionPrompt',
  input: {schema: GenerateSolutionInputSchema},
  output: {schema: GenerateSolutionOutputSchema},
  tools: [solveCube],
  prompt: `You are a Rubik's Cube expert. Given the current state of the cube, provide a step-by-step solution to solve it. Use the solveCube tool to get the current price.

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
