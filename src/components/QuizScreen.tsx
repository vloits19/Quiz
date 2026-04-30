import { useState } from 'react';
import type { Question } from '../data/questions';
import Progress from './Progress';
import FlipButton from './FlipButton';

interface QuizScreenProps {
  difficulty: string;
  questions: Question[];
  onEnd: (score: number) => void;
}

export default function QuizScreen({ difficulty, questions, onEnd }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const isVeryEasy = difficulty === 'very-easy';

  const currentQuestion = questions[currentIndex];
  // Calculate progress properly based on 1-indexed value
  const progressValue = ((currentIndex) / questions.length) * 100;

  const handleSelect = (index: number) => {
    if (isAnswered || wrongAnswers.includes(index)) return;
    setSelectedAnswer(index);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;
    
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setIsAnswered(true);
      if (wrongAnswers.length === 0) {
        setScore(prev => prev + 1);
      }
    } else {
      if (isVeryEasy) {
        setWrongAnswers(prev => [...prev, selectedAnswer]);
      } else {
        setIsAnswered(true);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setWrongAnswers([]);
    } else {
      onEnd(score);
    }
  };

  if (!currentQuestion) return null;

  const isWrong = isAnswered && selectedAnswer !== currentQuestion.correctAnswer;
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="screen-container animate-in">
      <div className="quiz-header">
        <div className="quiz-progress">
          Pertanyaan {currentIndex + 1} / {questions.length}
        </div>
        <div className="quiz-score">
          Skor: {score}
        </div>
      </div>

      <Progress value={progressValue} />

      <div key={currentQuestion.id} className="animate-in" style={{ animationDuration: '0.3s' }}>
        <h2 className="question-text">{currentQuestion.text}</h2>

        <div className="answers-grid">
          {currentQuestion.options.map((option, index) => {
            let className = "answer-btn";
            
            if (isAnswered) {
              if (index === currentQuestion.correctAnswer) {
                className += " correct pop-in";
              } else if (index === selectedAnswer && !isVeryEasy) {
                className += " wrong";
              }
            } else {
              if (wrongAnswers.includes(index)) {
                className += " wrong";
              } else if (selectedAnswer === index) {
                 className += " active";
              }
            }

            return (
              <button
                key={index}
                className={className}
                onClick={() => handleSelect(index)}
                disabled={isAnswered || wrongAnswers.includes(index)}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && currentQuestion.explanation && (
        <div className="explanation-box animate-in" style={{ animationDelay: '0.2s' }}>
          <div className="explanation-title">Pembahasan:</div>
          <div>{currentQuestion.explanation}</div>
        </div>
      )}

      {selectedAnswer !== null && (
        <div className="next-btn-container animate-in" style={{ animationDelay: '0.1s', width: '100%', marginTop: '1.5rem' }}>
          {isVeryEasy ? (
            !isAnswered ? (
               <FlipButton 
                 isFlipped={selectedAnswer !== currentQuestion.correctAnswer}
                 frontContent={<div style={{width: '100%', padding: '16px', borderRadius: '8px'}} className="btn-primary" onClick={handleConfirm}>Konfirmasi Jawaban</div>}
                 backContent={<div style={{width: '100%', padding: '16px', borderRadius: '8px', cursor: 'not-allowed', opacity: 0.8}} className="btn-outline">Salah! Pilih jawaban lain</div>}
               />
            ) : (
               <button className="btn-primary" style={{width: '100%', padding: '16px'}} onClick={handleNext}>
                 {isLastQuestion ? 'Selesai! Lihat Hasil' : 'Benar! Lanjut ke Pertanyaan Berikutnya'}
               </button>
            )
          ) : (
            !isAnswered ? (
               <button className="btn-primary" style={{width: '100%', padding: '16px'}} onClick={handleConfirm}>
                 Konfirmasi Jawaban
               </button>
            ) : (
               <FlipButton 
                 isFlipped={isWrong}
                 onClick={handleNext}
                 frontContent={isLastQuestion ? 'Selesai! Lihat Hasil' : 'Benar! Lanjut ke Pertanyaan Berikutnya'}
                 backContent={isLastQuestion ? 'Salah! Lihat Hasil' : 'Jawaban Salah! Lanjut'}
               />
            )
          )}
        </div>
      )}
    </div>
  );
}
