import { useEffect, useRef } from 'react';
import type { SortStep } from '../types';
import { playSound } from '../utils/sound';

export function useSoundEffect(
  steps: SortStep[],
  currentStep: number,
  soundEnabled: boolean
): void {
  const prevStepRef = useRef(currentStep);

  useEffect(() => {
    if (
      soundEnabled &&
      currentStep !== prevStepRef.current &&
      currentStep >= 0 &&
      currentStep < steps.length
    ) {
      playSound(steps[currentStep].type, soundEnabled);
    }
    prevStepRef.current = currentStep;
  }, [currentStep, steps, soundEnabled]);
}
