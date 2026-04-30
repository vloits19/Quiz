interface ResultScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export default function ResultScreen({ score, total, onRestart }: ResultScreenProps) {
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
      
      <div className="action-buttons animate-in" style={{ animationDelay: '0.5s' }}>
        <button className="btn-primary" onClick={onRestart}>
          Main Lagi
        </button>
      </div>
    </div>
  );
}
