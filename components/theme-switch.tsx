'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <button
      onClick={toggle}
      className="rounded-full border border-emerald-400/40 bg-[var(--card)] p-2 transition hover:scale-105"
      aria-label="Changer le thème"
    >
      {dark ? <Sun className="h-5 w-5 text-emerald-300" /> : <Moon className="h-5 w-5 text-emerald-600" />}
    </button>
  );
}
