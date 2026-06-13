interface ArrayGeneratorProps {
  arraySize: number;
  onSizeChange: (size: number) => void;
  onGenerate: () => void;
  disabled: boolean;
  style?: React.CSSProperties;
}

export default function ArrayGenerator({ arraySize, onSizeChange, onGenerate, disabled, style }: ArrayGeneratorProps) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', ...style }}>
      <label style={{ color: '#ccc', fontSize: '14px' }}>
        Array Size: {arraySize}
        <input
          type="range"
          min="5"
          max="50"
          value={arraySize}
          onChange={e => onSizeChange(Number(e.target.value))}
          disabled={disabled}
          style={{ marginLeft: '10px', cursor: 'pointer' }}
        />
      </label>
      <button
        onClick={onGenerate}
        disabled={disabled}
        style={{
          padding: '10px 20px',
          fontSize: '14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#6C5CE7',
          color: 'white',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          transition: 'all 0.2s ease',
        }}
      >
        🎲 Generate New Array
      </button>
    </div>
  );
}
