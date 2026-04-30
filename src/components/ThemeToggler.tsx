import { useState, useEffect } from 'react';

const getInitialTheme = (): 'light' | 'dark' => {
  const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
  if (savedTheme) return savedTheme;
  
  // Safe check for window since it runs in browser
  if (typeof window !== 'undefined') {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  }
  
  return 'dark';
};

export default function ThemeToggler() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <button className="theme-toggler" onClick={toggleTheme} aria-label="Toggle Theme">
      <div className={`toggler-icon ${theme}`}>
        {theme === 'light' ? '☀️' : '🌙'}
      </div>
    </button>
  );
}
