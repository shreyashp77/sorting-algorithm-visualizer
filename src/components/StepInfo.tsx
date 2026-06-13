interface StepInfoProps {
  text: string;
  stepCount: number;
  currentStep: number;
}

export default function StepInfo({ text, stepCount, currentStep }: StepInfoProps) {
  return (
    <div
      style={{
        backgroundColor: '#0F3460',
        padding: '16px 24px',
        borderRadius: '10px',
        margin: '10px 0',
        textAlign: 'center',
        minWidth: '300px',
      }}
    >
      <div style={{ fontSize: '18px', color: '#F5A623', fontWeight: 'bold', marginBottom: '4px' }}>
        Step {currentStep + 1} of {stepCount}
      </div>
      <div style={{ fontSize: '16px', color: '#eee', lineHeight: '1.4' }}>{text}</div>
    </div>
  );
}
