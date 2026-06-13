export default function Legend() {
  const items = [
    { color: '#4A90D9', label: 'Unsorted' },
    { color: '#F5A623', label: 'Comparing' },
    { color: '#E74C3C', label: 'Swapping' },
    { color: '#2ECC71', label: 'Sorted ✅' },
  ];

  return (
    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', padding: '10px' }}>
      {items.map(item => (
        <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div
            style={{
              width: '16px',
              height: '16px',
              backgroundColor: item.color,
              borderRadius: '3px',
            }}
          />
          <span style={{ color: '#ccc', fontSize: '13px' }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
