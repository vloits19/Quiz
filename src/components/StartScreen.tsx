import { useState } from 'react';
import type { Difficulty } from '../data/questions';

interface StartScreenProps {
  onStart: (difficulty: Difficulty, count: number) => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [count, setCount] = useState<number>(10);

  const difficulties: { value: Difficulty; label: string; icon: string }[] = [
    { value: 'very-easy', label: 'Very Easy', icon: '🌱' },
    { value: 'easy', label: 'Easy', icon: '⭐' },
    { value: 'normal', label: 'Normal', icon: '🔥' },
    { value: 'hard', label: 'Hard', icon: '💀' }
  ];

  const counts = [5, 10, 20, 50];

  return (
    <div className="screen-container animate-in" style={{ animationDelay: '0.1s' }}>
      <div className="setting-group">
        <h3>Tingkat Kesulitan</h3>
        <div className="options-grid">
          {difficulties.map(d => (
            <button
              key={d.value}
              className={`option-card ${difficulty === d.value ? 'active' : ''}`}
              onClick={() => setDifficulty(d.value)}
            >
              <span className="option-icon">{d.icon}</span>
              <span className="option-label">{d.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="setting-group">
        <h3>Jumlah Soal</h3>
        <div className="options-grid">
          {counts.map(c => (
            <button
              key={c}
              className={`option-card ${count === c ? 'active' : ''}`}
              onClick={() => setCount(c)}
            >
              <span className="option-label">{c} Soal</span>
            </button>
          ))}
        </div>
      </div>

      <div className="start-btn-container">
        <button 
          className="btn-start"
          onClick={() => onStart(difficulty, count)}
        >
          Mulai Petualangan
        </button>
      </div>
    </div>
  );
}
