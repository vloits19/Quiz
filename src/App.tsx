import { useState } from 'react';
import './App.css';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import ThemeToggler from './components/ThemeToggler';
import { questions, type Question, type Difficulty } from './data/questions';

type GameState = 'start' | 'playing' | 'result';

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('normal');
  const [selectedCount, setSelectedCount] = useState<number>(10);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);

  const startGame = (difficulty: Difficulty, count: number) => {
    // Filter questions by difficulty
    const filtered = questions.filter(q => q.difficulty === difficulty);
    
    // Shuffle array
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    
    // Get requested count (or max available)
    const selected = shuffled.slice(0, count);
    
    // If not enough questions in this difficulty, pad with others
    if (selected.length < count) {
       const remainingCount = count - selected.length;
       const otherQuestions = questions.filter(q => q.difficulty !== difficulty);
       const shuffledOthers = [...otherQuestions].sort(() => 0.5 - Math.random());
       selected.push(...shuffledOthers.slice(0, remainingCount));
       
       // Shuffle again to mix the difficulties
       selected.sort(() => 0.5 - Math.random());
    }
    
    setSelectedDifficulty(difficulty);
    setSelectedCount(count);
    setActiveQuestions(selected);
    setScore(0);
    setGameState('playing');
  };

  const handleQuizEnd = (finalScore: number) => {
    setScore(finalScore);
    setGameState('result');
  };

  const restartGame = () => {
    setGameState('start');
  };

  const handleNextLevel = (nextDifficulty: Difficulty) => {
    startGame(nextDifficulty, selectedCount);
  };

  return (
    <div className="app-container">
      <ThemeToggler />
      <div className="glass-panel main-card pop-in">
        {gameState === 'start' && (
          <>
            <div className="app-header animate-in">
              <h1 className="app-title text-gradient">IT Quiz</h1>
              <p className="app-subtitle">Uji Pengetahuan IT Software Kamu!</p>
            </div>
            <StartScreen onStart={startGame} />
          </>
        )}
        
        {gameState === 'playing' && (
          <QuizScreen 
            difficulty={selectedDifficulty}
            questions={activeQuestions} 
            onEnd={handleQuizEnd} 
          />
        )}
        
        {gameState === 'result' && (
          <ResultScreen 
            score={score} 
            total={activeQuestions.length} 
            difficulty={selectedDifficulty}
            onRestart={restartGame} 
            onNextLevel={handleNextLevel}
          />
        )}
      </div>
    </div>
  );
}

export default App;
