import Bar from './Bar';

interface VisualizerProps {
  array: number[];
  currentStep: number;
  steps: import('../types').SortStep[];
}

export default function Visualizer({ array, currentStep, steps }: VisualizerProps) {
  // Use the array state from the latest step for correct bar positions
  const currentStepData =
    currentStep >= 0 && currentStep < steps.length ? steps[currentStep] : null;
  const displayArray = currentStepData?.array ?? array;

  const maxValue = Math.max(...displayArray);

  // Determine colors from the CURRENT step only (not accumulated)
  const sortedIndices = new Set<number>();
  const comparingIndices = new Set<number>();
  const swappingIndices = new Set<number>();

  if (currentStep >= 0 && currentStep < steps.length) {
    const step = steps[currentStep];
    if (step.type === 'sorted') {
      sortedIndices.add(step.index);
    } else if (step.type === 'compare') {
      comparingIndices.add(step.indices[0]);
      comparingIndices.add(step.indices[1]);
    } else if (step.type === 'swap') {
      swappingIndices.add(step.indices[0]);
      swappingIndices.add(step.indices[1]);
    }
  }

  // If we're at the done step, mark everything sorted
  if (
    currentStep >= steps.length - 1 &&
    steps.length > 0 &&
    steps[steps.length - 1].type === 'done'
  ) {
    displayArray.forEach((_, i) => sortedIndices.add(i));
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: '2px',
        height: '350px',
        padding: '20px 10px',
        backgroundColor: '#16213E',
        borderRadius: '12px',
        margin: '20px 0',
        border: '2px solid #0F3460',
        width: '100%',
        maxWidth: '700px',
        overflowX: 'auto',
      }}
    >
      {displayArray.map((value, index) => (
        <Bar
          key={index}
          value={value}
          maxValue={maxValue}
          isComparing={comparingIndices.has(index)}
          isSwapping={swappingIndices.has(index)}
          isSorted={sortedIndices.has(index)}
        />
      ))}
    </div>
  );
}
