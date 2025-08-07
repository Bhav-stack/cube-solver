
'use client';

import { useState } from 'react';
import { Cuboid, RefreshCw, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getSolution } from '@/app/actions';
import { ColorPicker } from '@/components/cube/color-picker';
import { CubeInput } from '@/components/cube/cube-input';
import { INITIAL_CUBE_STATE, type FaceName, REVERSE_NOTATION_MAP, type LongFaceName, SOLVED_CUBE_STATE } from '@/lib/constants';
import { SolutionDisplay } from '@/components/cube/solution-display';

// The AI model expects the cube state string in U, R, F, D, L, B order.
const FACE_ORDER_FOR_SOLVER: FaceName[] = ['U', 'R', 'F', 'D', 'L', 'B'];

export default function Home() {
  const [cubeState, setCubeState] = useState(INITIAL_CUBE_STATE);
  const [selectedColor, setSelectedColor] = useState<LongFaceName>('Up');
  const [solution, setSolution] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleReset = () => {
    setCubeState(SOLVED_CUBE_STATE);
    setSolution(null);
    toast({
      title: 'Cube Reset',
      description: 'The cube has been returned to its solved state.',
    });
  };

  const convertCubeStateToString = () => {
    return FACE_ORDER_FOR_SOLVER.map(face => cubeState[face].flat().join('')).join('');
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setSolution(null);
    const cubeString = convertCubeStateToString();

    try {
      const result = await getSolution(cubeString);

      if (result.success && result.solution) {
        setSolution(result.solution);
        toast({
          title: 'Solution Found!',
          description: "Here are the steps to solve your cube.",
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Could not generate a solution.',
        });
      }
    } catch (e) {
       toast({
          variant: 'destructive',
          title: 'An Unexpected Error Occurred',
          description: 'Please check the console for details and try again.',
        });
    }

    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex items-center gap-3">
          <Cuboid className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight font-headline">Cube Solver</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-2 border-transparent hover:border-primary/20 transition-all duration-300">
              <CardHeader>
                <CardTitle className="font-headline">Cube Configuration</CardTitle>
                <CardDescription>
                  Select a color, then click the squares to paint your scrambled cube. A color can be used a maximum of 9 times.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CubeInput
                  cubeState={cubeState}
                  setCubeState={setCubeState}
                  selectedColor={REVERSE_NOTATION_MAP[selectedColor]}
                  disabled={isLoading}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <ColorPicker
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                  cubeState={cubeState}
                />
                <div className="flex flex-col gap-3 pt-6 border-t">
                  <Button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base"
                  >
                    {isLoading ? (
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Solve Cube
                  </Button>
                  <Button
                    onClick={handleReset}
                    disabled={isLoading}
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            {isLoading && (
                 <Card className="w-full animate-pulse">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline">
                          <Wand2 className="w-6 h-6 text-primary" />
                           Generating Solution...
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center p-10">
                       <RefreshCw className="w-10 h-10 text-primary animate-spin" />
                    </CardContent>
                </Card>
            )}

            {solution && !isLoading && (
              <SolutionDisplay solution={solution} />
            )}
          </div>
        </div>
        <footer className="text-center text-sm text-muted-foreground pt-8">
          Powered by AI. Built with Next.js and Firebase.
        </footer>
      </div>
    </main>
  );
}
