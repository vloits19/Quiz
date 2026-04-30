import type { ReactNode } from 'react';

interface FlipButtonProps {
  isFlipped: boolean;
  frontContent: ReactNode;
  backContent: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  frontClass?: string;
  backClass?: string;
}

export default function FlipButton({
  isFlipped,
  frontContent,
  backContent,
  onClick,
  disabled,
  className = '',
  frontClass = '',
  backClass = ''
}: FlipButtonProps) {
  return (
    <div 
      className={`flip-btn-container ${className} ${disabled ? 'disabled' : ''}`}
      onClick={!disabled ? onClick : undefined}
    >
      <div className={`flip-btn-inner ${isFlipped ? 'flipped' : ''}`}>
        <div className={`flip-btn-front ${frontClass}`}>
          {frontContent}
        </div>
        <div className={`flip-btn-back ${backClass}`}>
          {backContent}
        </div>
      </div>
    </div>
  );
}
