'use client';

import { Moon, Sun } from 'lucide-react';

// The visible icon is driven purely by CSS ([data-theme] on <html>), so the server
// and client render identical markup and there is no hydration mismatch or flash.
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable (private mode) – theme still applies for this visit */
    }
  };

  return (
    <button type="button" onClick={toggle} className="icon-btn" aria-label="Switch between light and dark theme">
      <Sun size={18} className="theme-icon-sun" aria-hidden />
      <Moon size={18} className="theme-icon-moon" aria-hidden />
    </button>
  );
}
