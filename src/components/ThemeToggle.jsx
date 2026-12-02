import { useEffect, useState } from 'react';

const read = () => {
  try { return localStorage.getItem('theme'); } catch { return null; }
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => read() || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#10120F' : '#ECE6D6');
  }, [theme]);

  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable: theme still applies */ }
  };

  return (
    <button type="button" className="theme" aria-pressed={theme === 'dark'} onClick={flip}>
      <i aria-hidden="true" />
      Dark theme
    </button>
  );
}
