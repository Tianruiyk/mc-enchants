import React, { useState } from 'react';
import Sprite from './Sprite.jsx';
import { SUN_ICON, MOON_ICON } from '../sprites.js';

const NAV_LINKS = [
  ['#anvil', 'Anvil Order'],
  ['#enchantments', 'Enchantments'],
  ['#books', 'Books'],
  ['#basics', 'How It Works'],
  ['#videos', 'Videos'],
];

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
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-panel/95 backdrop-blur-sm border-b border-black/60">
      <div className="max-w-7xl mx-auto px-4 md:px-5 h-[60px] md:h-[72px] flex items-center gap-3 md:gap-8 min-w-0">
        <a href="#top" className="flex items-center gap-2.5 md:gap-3 shrink min-w-0" aria-label="Home">
          <Sprite name="grass" size={30} className="leading-none shrink-0" />
          <span className="font-pixel font-bold text-sm md:text-lg leading-none tracking-tight truncate">MINECRAFT ENCHANTS</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-[0.08em] text-white">
          {NAV_LINKS.map(([href, label]) => <a key={href} className="nav-link" href={href}>{label}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 md:gap-4 shrink-0">
          <span className="hidden lg:inline badge text-fog border border-line px-2 py-1">JAVA 26.2</span>
          <ThemeToggle />
          <a href="#enchantments" className="hidden sm:inline-block btn-mc font-bold uppercase text-[13px] tracking-[0.08em] px-5 py-2.5">Browse All 43</a>
          <button className="theme-btn md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
            <svg className="px" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
              {menuOpen ? (
                <g fill="currentColor"><rect x="2" y="2" width="3" height="3"/><rect x="5" y="5" width="2" height="2"/><rect x="7" y="7" width="2" height="2"/><rect x="9" y="9" width="2" height="2"/><rect x="11" y="11" width="3" height="3"/><rect x="11" y="2" width="3" height="3"/><rect x="9" y="5" width="2" height="2"/><rect x="5" y="9" width="2" height="2"/><rect x="2" y="11" width="3" height="3"/></g>
              ) : (
                <g fill="currentColor"><rect x="1" y="3" width="14" height="2"/><rect x="1" y="7" width="14" height="2"/><rect x="1" y="11" width="14" height="2"/></g>
              )}
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="md:hidden border-t border-line/60 bg-panel/95 px-4 py-2" aria-label="Mobile navigation">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              className="nav-link block py-3 text-[13px] font-bold uppercase tracking-[0.08em] border-b border-line/40 last:border-b-0">{label}</a>
          ))}
          <a href="#enchantments" onClick={() => setMenuOpen(false)}
            className="nav-link block py-3 text-[13px] font-bold uppercase tracking-[0.08em] text-grassbright sm:hidden">Browse All 43 →</a>
        </nav>
      )}
    </header>
  );
}
