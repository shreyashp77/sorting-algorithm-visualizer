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
        transition: 'height 0.3s ease, background-color 0.2s ease',
        animation:
          isSwapping
            ? 'barBounce 0.35s ease'
            : isSorted
              ? 'barGlow 1.2s ease-in-out infinite'
              : 'none',
        boxShadow:
          isComparing
            ? '0 0 12px rgba(245, 166, 35, 0.5)'
            : isSwapping
              ? '0 0 14px rgba(231, 76, 60, 0.6)'
              : isSorted
                ? '0 0 6px rgba(46, 204, 113, 0.4)'
                : 'none',
      }}
      title={`${value}`}
    />
  );
}
