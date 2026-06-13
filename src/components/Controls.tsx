interface ControlsProps {
  isPlaying: boolean;
  isRunning: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  soundEnabled: boolean;
  onSoundToggle: () => void;
}

export default function Controls({
  isPlaying,
  isRunning,
  onPlay,
  onPause,
  onStepForward,
  onStepBack,
  speed,
  onSpeedChange,
  soundEnabled,
  onSoundToggle,
}: ControlsProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
      {/* Play/Pause/Step controls */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <button
          onClick={onStepBack}
          disabled={isRunning}
          style={getButtonStyle('secondary', isRunning)}
          title="Step Back"
        >
          ⏮
        </button>
        <button
          onClick={isPlaying ? onPause : onPlay}
          disabled={isRunning}
          style={getButtonStyle(isPlaying ? 'warning' : 'primary', isRunning)}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '⏸' : '▶️'}
        </button>
        <button
          onClick={onStepForward}
          disabled={isRunning}
          style={getButtonStyle('secondary', isRunning)}
          title="Step Forward"
        >
          ⏭
        </button>
      </div>

      {/* Sound toggle */}
      <button
        onClick={onSoundToggle}
        disabled={isRunning}
        style={{
          padding: '6px 14px',
          fontSize: '14px',
          borderRadius: '6px',
          border: 'none',
          cursor: isRunning ? 'not-allowed' : 'pointer',
          opacity: isRunning ? 0.5 : 1,
          backgroundColor: soundEnabled ? '#6C5CE7' : '#34495E',
          color: 'white',
          transition: 'all 0.2s ease',
        }}
        title={soundEnabled ? 'Mute sound' : 'Enable sound'}
      >
        {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
      </button>

      {/* Speed control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '200px' }}>
        <span style={{ fontSize: '14px' }}>🐢</span>
        <input
          type="range"
          min="50"
          max="800"
          step="50"
          value={850 - speed} // Invert so right = faster
          onChange={e => onSpeedChange(850 - Number(e.target.value))}
          style={{ flex: 1, cursor: 'pointer' }}
        />
        <span style={{ fontSize: '14px' }}>🐇</span>
      </div>
      <span style={{ fontSize: '12px', color: '#888' }}>
        {speed >= 700 ? 'Slow (learning mode)' : speed >= 400 ? 'Medium' : 'Fast'}
      </span>
    </div>
  );
}

function getButtonStyle(type: 'primary' | 'secondary' | 'warning', disabled: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    padding: '10px 20px',
    fontSize: '18px',
    borderRadius: '8px',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s ease',
  };

  switch (type) {
    case 'primary':
      return { ...base, backgroundColor: '#2ECC71', color: 'white' };
    case 'warning':
      return { ...base, backgroundColor: '#F5A623', color: 'white' };
    case 'secondary':
      return { ...base, backgroundColor: '#34495E', color: 'white' };
  }
}
