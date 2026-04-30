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
    messageClass = "text-gradient";
    if (difficulty === 'very-easy') message = "Sempurna! Langkah awal yang sangat baik 🚀";
    else if (difficulty === 'easy') message = "Hebat! Kamu menguasai materi dasar 🚀";
    else if (difficulty === 'normal') message = "Luar Biasa! Pengetahuan IT kamu mumpuni 🚀";
    else message = "Sempurna! Kamu pantas dijuluki Master IT 🏆";
  } else if (percentage >= 70) {
    messageClass = "text-main";
    if (difficulty === 'very-easy') message = "Bagus! Kamu sudah paham dasar-dasarnya 👏";
    else if (difficulty === 'easy') message = "Bagus Sekali! Pengetahuanmu mulai solid 👏";
    else if (difficulty === 'normal') message = "Keren! Kamu mengerti banyak tentang software 👏";
    else message = "Mengesankan! Soal sulit pun bisa diatasi 👏";
  } else if (percentage >= 50) {
    messageClass = "text-main";
    if (difficulty === 'very-easy') message = "Lumayan! Pelajari lagi alat-alat komputernya 👍";
    else if (difficulty === 'easy') message = "Cukup baik! Sedikit lagi kamu akan mahir 👍";
    else if (difficulty === 'normal') message = "Lumayan! Masih ada ruang untuk berkembang 👍";
    else message = "Tangguh! Kamu bertahan di mode tersulit 👍";
  } else {
    messageClass = "text-muted";
    if (difficulty === 'very-easy') message = "Jangan menyerah! Ayo pelajari dasarnya lagi 💪";
    else if (difficulty === 'easy') message = "Ayo belajar lagi! Pasti bisa 💪";
    else if (difficulty === 'normal') message = "Terus semangat! Tingkatkan belajarmu 💪";
    else message = "Memang sulit! Jangan patah semangat 💪";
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
