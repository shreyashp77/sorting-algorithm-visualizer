let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioContext;
}

interface SoundConfig {
  frequency: number;
  duration: number;
  volume: number;
  type: OscillatorType;
}

const soundMap: Record<string, SoundConfig> = {
  compare: { frequency: 440, duration: 0.08, volume: 0.08, type: 'sine' },
  swap: { frequency: 330, duration: 0.12, volume: 0.12, type: 'triangle' },
  sorted: { frequency: 660, duration: 0.1, volume: 0.08, type: 'sine' },
  done: { frequency: 880, duration: 0.25, volume: 0.15, type: 'sine' },
};

export function playSound(stepType: string, enabled: boolean): void {
  if (!enabled) return;

  const config = soundMap[stepType];
  if (!config) return;

  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = config.type;
    oscillator.frequency.value = config.frequency;

    gainNode.gain.setValueAtTime(config.volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + config.duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + config.duration);
  } catch {
    // Silently fail if audio is not available
  }
}
