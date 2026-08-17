import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const initial = window.localStorage.getItem('theme') === 'dark';
    setDark(initial);
    document.documentElement.classList.toggle('dark', initial);
  }, []);

  const handleToggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    window.localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button onClick={handleToggle} className="fixed bottom-6 right-6 z-50 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-bakery shadow-soft transition hover:bg-cream dark:bg-[#2b1f1a] dark:text-cream">
      {dark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ThemeToggle;
