import { useState, useCallback, useRef, useEffect } from 'react';
import type { SortStep, Algorithm } from '../types';
import { bubbleSort } from '../algorithms/bubbleSort';
import { selectionSort } from '../algorithms/selectionSort';
import { insertionSort } from '../algorithms/insertionSort';

export function useSort() {
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300);
  const [isRunning, setIsRunning] = useState(false);

  const speedRef = useRef(speed);
  speedRef.current = speed;
  const isRunningRef = useRef(false);
  isRunningRef.current = isRunning;

  const play = useCallback(() => {
    if (isRunningRef.current) return;
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => setIsPlaying(false), []);

  const stepForward = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const stepBack = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, -1));
  }, []);

  const runSort = useCallback(
    async (algorithm: Algorithm, arr: number[]) => {
      // Guard against double-runs
      if (isRunningRef.current) return;

      const allSteps: SortStep[] = [];
      const yieldStep = (step: SortStep) => allSteps.push(step);

      setIsRunning(true);
      setCurrentStep(-1);
      setSteps([]);
      setIsPlaying(false);

      switch (algorithm) {
        case 'bubble':
          await bubbleSort(yieldStep, arr, 0);
          break;
        case 'selection':
          await selectionSort(yieldStep, arr, 0);
          break;
        case 'insertion':
          await insertionSort(yieldStep, arr, 0);
          break;
      }

      // All steps collected synchronously (delay=0), now start playback
      setSteps(allSteps);
      setCurrentStep(0);
      setIsPlaying(true);
      setIsRunning(false);
    },
    []
  );

  // Auto-play loop — only runs when isPlaying is true and sort has steps
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    if (currentStep >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setCurrentStep(prev => prev + 1);
    }, speedRef.current);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length]);

  return {
    steps,
    currentStep,
    isPlaying,
    speed,
    setSpeed,
    isRunning,
    play,
    pause,
    stepForward,
    stepBack,
    runSort,
  };
}
