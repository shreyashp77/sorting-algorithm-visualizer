import type { Algorithm } from '../types';

interface AlgorithmSelectorProps {
  algorithm: Algorithm;
  onAlgorithmChange: (algorithm: Algorithm) => void;
  disabled: boolean;
}

const algorithms = [
  { value: 'bubble' as Algorithm, label: '🫧 Bubble Sort', description: 'Bubbles the biggest to the top!' },
  { value: 'selection' as Algorithm, label: '🔍 Selection Sort', description: 'Finds the smallest, puts it first!' },
  { value: 'insertion' as Algorithm, label: '🃏 Insertion Sort', description: 'Like sorting playing cards!' },
];

export default function AlgorithmSelector({ algorithm, onAlgorithmChange, disabled }: AlgorithmSelectorProps) {
  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
      {algorithms.map(algo => (
        <button
          key={algo.value}
          onClick={() => onAlgorithmChange(algo.value)}
          disabled={disabled}
          style={{
            padding: '10px 16px',
            fontSize: '14px',
            borderRadius: '8px',
            border: algorithm === algo.value ? '3px solid #F5A623' : '2px solid #34495E',
            backgroundColor: algorithm === algo.value ? '#0F3460' : '#16213E',
            color: 'white',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.5 : 1,
            transition: 'all 0.2s ease',
            textAlign: 'center',
            minWidth: '160px',
          }}
          title={algo.description}
        >
          <div style={{ fontWeight: 'bold' }}>{algo.label}</div>
        </button>
      ))}
    </div>
  );
}
