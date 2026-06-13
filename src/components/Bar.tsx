interface BarProps {
  value: number;
  maxValue: number;
  isComparing: boolean;
  isSwapping: boolean;
  isSorted: boolean;
}

export default function Bar({ value, maxValue, isComparing, isSwapping, isSorted }: BarProps) {
  const heightPercent = (value / maxValue) * 100;

  let color: string;
  if (isComparing) color = '#F5A623';
  else if (isSwapping) color = '#E74C3C';
  else if (isSorted) color = '#2ECC71';
  else color = '#4A90D9';

  return (
    <div
      style={{
        flex: '1 1 0',
        minWidth: '4px',
        height: `${heightPercent}%`,
        backgroundColor: color,
        borderRadius: '4px 4px 0 0',
        transition: 'height 0.3s ease, background-color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease',
        boxShadow: isComparing || isSwapping ? '0 0 12px rgba(255,255,255,0.4)' : 'none',
        transform: isSwapping ? 'scaleY(0.95)' : 'scaleY(1)',
      }}
      title={`${value}`}
    />
  );
}
