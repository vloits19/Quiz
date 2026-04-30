import type { Difficulty } from '../data/questions';

interface ResultScreenProps {
  score: number;
  total: number;
  difficulty: Difficulty;
  onRestart: () => void;
  onNextLevel: (next: Difficulty) => void;
}

export default function ResultScreen({ score, total, difficulty, onRestart, onNextLevel }: ResultScreenProps) {
  const percentage = Math.round((score / total) * 100);
  
  let message: string;
  let messageClass: string;
  
  if (percentage >= 90) {
    message = "Luar Biasa! Kamu ahli IT 🚀";
    messageClass = "text-gradient";
  } else if (percentage >= 70) {
    message = "Bagus Sekali! Pengetahuanmu solid 👏";
    messageClass = "text-main";
  } else if (percentage >= 50) {
    message = "Lumayan! Masih bisa ditingkatkan lagi 👍";
    messageClass = "text-main";
  } else {
    message = "Ayo belajar lagi! Jangan menyerah 💪";
    messageClass = "text-muted";
  }

  const getNextDifficulty = (current: Difficulty): Difficulty | null => {
    if (current === 'very-easy') return 'easy';
    if (current === 'easy') return 'normal';
    if (current === 'normal') return 'hard';
    return null; // 'hard' has no next
  };

  const nextDiff = getNextDifficulty(difficulty);
  const diffLabels: Record<string, string> = {
    'very-easy': 'Very Easy',
    'easy': 'Easy',
    'normal': 'Normal',
    'hard': 'Hard'
  };

  return (
    <div className="result-container animate-in">
      <h2 className="result-title">Quiz Selesai!</h2>
      
      <div className="score-circle pop-in" style={{ animationDelay: '0.2s' }}>
        <div className="score-number">{score}</div>
        <div className="score-total">dari {total}</div>
      </div>
      
      <p className={`result-message ${messageClass} animate-in`} style={{ animationDelay: '0.4s' }}>
        {message}
      </p>
      
      <div className="action-buttons animate-in" style={{ animationDelay: '0.5s', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
        {nextDiff && percentage >= 50 && (
          <div style={{ marginBottom: '1rem', width: '100%', background: 'var(--card-hover)', padding: '20px', borderRadius: '16px' }}>
             <p style={{marginBottom: '1rem', color: 'var(--text-main)', fontSize: '1.05rem'}}>Kamu telah menyelesaikan mode <strong>{diffLabels[difficulty]}</strong>. Mau menantang diri lanjut ke mode <strong>{diffLabels[nextDiff]}</strong>?</p>
             <button className="btn-primary" style={{width: '100%', padding: '14px'}} onClick={() => onNextLevel(nextDiff)}>
               Lanjut ke Mode {diffLabels[nextDiff]}
             </button>
          </div>
        )}
        <button className="btn-outline" style={{width: '100%', padding: '14px'}} onClick={onRestart}>
          Kembali ke Menu Utama
        </button>
      </div>
    </div>
  );
}
