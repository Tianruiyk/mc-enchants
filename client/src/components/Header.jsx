import React, { useState } from 'react';
import Sprite from './Sprite.jsx';
import { SUN_ICON, MOON_ICON } from '../sprites.js';

function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'));
  const toggle = () => {
    const next = document.documentElement.classList.toggle('light');
    localStorage.setItem('mc-theme', next ? 'light' : 'dark');
    setLight(next);
  };
  return (
    <button className="theme-btn" onClick={toggle}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      title="Toggle light / dark mode"
      dangerouslySetInnerHTML={{ __html: light ? MOON_ICON : SUN_ICON }} />
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-panel/95 backdrop-blur-sm border-b border-black/60">
      <div className="max-w-7xl mx-auto px-5 h-[72px] flex items-center gap-8">
        <a href="#top" className="flex items-center gap-3 shrink-0" aria-label="Home">
          <Sprite name="grass" size={36} className="leading-none" />
          <span className="font-pixel font-bold text-lg leading-none tracking-tight">MINECRAFT ENCHANTS</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white">
          <a className="nav-link" href="#anvil">Anvil Order</a>
          <a className="nav-link" href="#enchantments">Enchantments</a>
          <a className="nav-link" href="#books">Books</a>
          <a className="nav-link" href="#basics">How It Works</a>
          <a className="nav-link" href="#videos">Videos</a>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <span className="hidden sm:inline badge text-fog border border-line px-2 py-1">JAVA 26.2</span>
          <ThemeToggle />
          <a href="#enchantments" className="btn-mc font-bold uppercase text-[13px] tracking-[0.08em] px-5 py-2.5">Browse All 43</a>
        </div>
      </div>
    </header>
  );
}
