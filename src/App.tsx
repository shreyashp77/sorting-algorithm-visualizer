import { useState, useCallback, useMemo } from 'react';
import type { Algorithm, SortStep } from './types';
import { useArray } from './hooks/useArray';
import { useSort } from './hooks/useSort';
import { useSoundEffect } from './hooks/useSoundEffect';
import Visualizer from './components/Visualizer';
import Controls from './components/Controls';
import AlgorithmSelector from './components/AlgorithmSelector';
import ArrayGenerator from './components/ArrayGenerator';
import Legend from './components/Legend';
import StepInfo from './components/StepInfo';

const getStepText = (
  algorithm: Algorithm,
  arr: number[],
  step: SortStep
): string => {
  const val = (i: number) => arr[i];

  switch (step.type) {
    case 'compare': {
      const [i, j] = step.indices;
      if (algorithm === 'bubble') {
        return `🫧 Comparing ${val(i)} and ${val(j)} — neighbors checking in!`;
      }
      if (algorithm === 'selection') {
        return `🔍 Checking if ${val(j)} is smaller than current minimum ${val(i)}...`;
      }
      return `🃏 Comparing ${val(i)} with the card in hand (${val(j)})...`;
    }
    case 'swap': {
      if (algorithm === 'bubble') {
        return `🫧 ${val(step.indices[0])} > ${val(step.indices[1])} — swapping! 🔄`;
      }
      if (algorithm === 'selection') {
        return `🔍 Found new minimum! Swapping ${val(step.indices[0])} with ${val(step.indices[1])} 🔄`;
      }
      return `🃏 Sliding ${val(step.indices[0])} right to make room 🔄`;
    }
    case 'sorted':
      if (algorithm === 'bubble') {
        return `✅ ${val(step.index)} bubbled to its home! 🎈`;
      }
      if (algorithm === 'selection') {
        return `✅ ${val(step.index)} is the smallest remaining — locked in place! 🔒`;
      }
      return `✅ ${val(step.index)} slid into its perfect spot! 🎯`;
    case 'done':
      return '🎉 Sorting complete! All numbers in order!';
  }
};

export default function App() {
  const { array, arraySize, setArray, regenerate, updateSize, generateArray } = useArray(20);
  const {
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
  } = useSort();

  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleAlgorithmChange = useCallback(
    (newAlgorithm: Algorithm) => {
      pause();
      setAlgorithm(newAlgorithm);
      runSort(newAlgorithm, array);
    },
    [pause, runSort, array]
  );

  const handleGenerate = useCallback(() => {
    pause();
    // Generate the new array synchronously first
    const newArr = generateArray(arraySize);
    setArray(newArr);
    // Now run sort with the new array (passed directly, no stale closure)
    runSort(algorithm, newArr);
  }, [pause, regenerate, runSort, algorithm, generateArray, arraySize]);

  const handleSizeChange = useCallback(
    (size: number) => {
      pause();
      updateSize(size);
    },
    [pause, updateSize]
  );

  useSoundEffect(steps, currentStep, soundEnabled);

  const stepInfoText = useMemo(() => {
    if (currentStep < 0 || currentStep >= steps.length) {
      return 'Press Play to start! ▶️';
    }
    const step = steps[currentStep];
    // Use the array from the step for accurate value references
    const stepArray = step.array ?? array;
    return getStepText(algorithm, stepArray, step);
  }, [currentStep, steps, array]);

  return (
    <div style={styles.app}>
      <h1 style={styles.title}>🎓 Sorting Algorithm Visualizer</h1>
      <p style={styles.subtitle}>Watch how computers sort numbers — step by step!</p>

      {/* Algorithm selector */}
      <AlgorithmSelector
        algorithm={algorithm}
        onAlgorithmChange={handleAlgorithmChange}
        disabled={isRunning}
      />

      {/* Array controls */}
      <ArrayGenerator
        arraySize={arraySize}
        onSizeChange={handleSizeChange}
        onGenerate={handleGenerate}
        disabled={isRunning}
        style={{ marginTop: '16px' }}
      />

      {/* Visualization */}
      <Visualizer array={array} currentStep={currentStep} steps={steps} />

      {/* Step info */}
      <StepInfo text={stepInfoText} stepCount={steps.length} currentStep={currentStep} />

      {/* Controls */}
      <Controls
        isPlaying={isPlaying}
        isRunning={isRunning}
        onPlay={() => {
          const isSortDone = steps.length > 0 && currentStep >= steps.length - 1;
          if (steps.length === 0 || isSortDone) {
            runSort(algorithm, array);
          } else {
            play();
          }
        }}
        onPause={pause}
        onStepForward={stepForward}
        onStepBack={stepBack}
        speed={speed}
        onSpeedChange={setSpeed}
        soundEnabled={soundEnabled}
        onSoundToggle={() => setSoundEnabled(prev => !prev)}
      />

      {/* Legend */}
      <Legend />

      {/* Algorithm explanation */}
      <div style={styles.explanation}>
        {algorithm === 'bubble' && (
          <>
            <h3 style={{ margin: '0 0 8px 0', color: '#F5A623' }}>🫧 How Bubble Sort Works:</h3>
            <p style={{ margin: 0, color: '#aaa', lineHeight: '1.6' }}>
              Imagine bubbles in a glass of soda — the biggest bubbles float to the top!{' '}
              Bubble Sort compares two neighbors at a time and swaps them if they&apos;re in the wrong order.{' '}
              After each round, the biggest unsorted number &quot;bubbles up&quot; to its correct position.{' '}
              It keeps repeating until everything is in order!
            </p>
          </>
        )}
        {algorithm === 'selection' && (
          <>
            <h3 style={{ margin: '0 0 8px 0', color: '#F5A623' }}>🔍 How Selection Sort Works:</h3>
            <p style={{ margin: 0, color: '#aaa', lineHeight: '1.6' }}>
              Imagine you have a hand of playing cards! Selection Sort looks through all the unsorted numbers,{' '}
              finds the smallest one, and puts it in the first spot. Then it finds the next smallest and puts it
              in the second spot. It keeps going until everything is in order!
            </p>
          </>
        )}
        {algorithm === 'insertion' && (
          <>
            <h3 style={{ margin: '0 0 8px 0', color: '#F5A623' }}>🃏 How Insertion Sort Works:</h3>
            <p style={{ margin: 0, color: '#aaa', lineHeight: '1.6' }}>
              Think of sorting a deck of cards! Insertion Sort takes one card at a time and slides it into the
              correct position among the cards you&apos;ve already sorted. It builds the sorted list one piece at a time!
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#0A0A1A',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '30px 20px',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  title: {
    fontSize: '2rem',
    margin: '0 0 4px 0',
    background: 'linear-gradient(135deg, #6C5CE7, #F5A623)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    color: '#888',
    margin: '0 0 20px 0',
    fontSize: '1rem',
  },
  explanation: {
    backgroundColor: '#16213E',
    padding: '16px 24px',
    borderRadius: '10px',
    marginTop: '20px',
    maxWidth: '600px',
    width: '100%',
    border: '1px solid #0F3460',
  },
};
