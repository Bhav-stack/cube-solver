# **App Name**: Cube Solver

## Core Features:

- Cube Input: Input all sides of a Rubik's Cube through a user-friendly interface. Represent each face of the cube as a 3x3 grid where users can select the color for each square.
- Solution Generation: Utilize an LLM as a reasoning tool that decides when and how to incorporate external functions into the output based on the input cube state. If the LLM determines that a solution path exists (ie: the cube configuration provided as input is not impossible) use functions that run Kociemba's algorithm to find an efficient solution path and returns a sequence of moves.
- Solution Display: Display the solution steps in a clear, step-by-step format. Provide visual aids like animated cube rotations to help the user understand and execute each move.
- Reset: Ability to reset the cube input to start a new solve.

## Style Guidelines:

- Primary color: A vibrant blue (#4285F4) to evoke intelligence, problem-solving, and trust.
- Background color: A very light, desaturated blue (#F0F4FF).
- Accent color: A contrasting orange (#FF9800) to draw attention to interactive elements and calls to action.
- Font: 'Inter' sans-serif, for both headlines and body text. Inter is a grotesque-style sans-serif with a modern, machined, objective, neutral look, ensuring legibility and a clean aesthetic.
- Use simple, geometric icons to represent cube rotations (e.g., R, L, U, D, F, B). Icons should be consistent and easily recognizable.
- Design a clean, intuitive layout with a focus on ease of use. The cube input should be prominent and easy to interact with. The solution steps should be clearly separated and visually distinct.
- Use subtle animations for cube rotations and transitions between steps to enhance user engagement without being distracting. Focus on smooth, performant animations.