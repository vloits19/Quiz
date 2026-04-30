interface ProgressProps {
  value: number;
  className?: string;
}

export default function Progress({ value, className = '' }: ProgressProps) {
  // Clamp value between 0 and 100
  const safeValue = Math.min(100, Math.max(0, value));
  
  return (
    <div className={`progress-root ${className}`}>
      <div 
        className="progress-indicator" 
        style={{ transform: `translateX(-${100 - safeValue}%)` }} 
      />
    </div>
  );
}
