
'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AnimatedCube } from './animated-cube';
import { Play, Pause, ChevronLeft, ChevronRight, RefreshCcw, Lightbulb } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface SolutionDisplayProps {
  solution: string;
}

export function SolutionDisplay({ solution }: SolutionDisplayProps) {
  const moves = useMemo(() => solution.split(' ').filter(Boolean), [solution]);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animatedMove, setAnimatedMove] = useState<string | null>(null);
  const [key, setKey] = useState(0);

  const handleNext = useCallback(() => {
    if (currentMoveIndex < moves.length - 1) {
      setCurrentMoveIndex(prev => prev + 1);
    } else {
      setIsPlaying(false);
    }
  }, [currentMoveIndex, moves.length]);

  const handlePrev = () => {
    if (currentMoveIndex > 0) {
      setCurrentMoveIndex(prev => prev - 1);
    }
  };
  
  const handleReset = () => {
    setCurrentMoveIndex(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(prev => !prev);
  };

  useEffect(() => {
    if (moves.length > 0) {
      setAnimatedMove(moves[currentMoveIndex]);
      setKey(prev => prev + 1);
    }
  }, [currentMoveIndex, moves]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && moves.length > 0) {
      interval = setInterval(() => {
        handleNext();
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, handleNext, moves.length]);
  
  if (!solution) {
    return null;
  }

  return (
    <Card className="w-full shadow-lg overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Lightbulb className="w-6 h-6 text-primary" />
          Solution Steps
        </CardTitle>
        <CardDescription>Follow the steps to solve your cube. Click play or use the arrows.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="w-full h-64 flex items-center justify-center">
            <AnimatedCube move={animatedMove} key={key} />
        </div>
        <div className="w-full text-center space-y-4">
            <div className='h-16 flex flex-col items-center justify-center'>
                <p className="text-sm text-muted-foreground">
                    Step {currentMoveIndex + 1} of {moves.length}
                </p>
                <p className="text-4xl font-bold font-headline text-primary">
                    {moves[currentMoveIndex]}
                </p>
            </div>
            <div className="flex justify-center items-center gap-2">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={handlePrev} disabled={currentMoveIndex === 0}>
                                <ChevronLeft className="h-6 w-6" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Previous Move</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                         <TooltipTrigger asChild>
                            <Button variant="default" size="icon" onClick={handlePlayPause} className="w-14 h-14 bg-accent hover:bg-accent/90 rounded-full shadow-lg">
                                {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7" />}
                            </Button>
                        </TooltipTrigger>
                         <TooltipContent>
                            <p>{isPlaying ? "Pause" : "Play"}</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                         <TooltipTrigger asChild>
                           <Button variant="ghost" size="icon" onClick={handleNext} disabled={currentMoveIndex === moves.length - 1}>
                                <ChevronRight className="h-6 w-6" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Next Move</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
             <Button variant="outline" size="sm" onClick={handleReset} className="mt-2">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Reset Animation
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
