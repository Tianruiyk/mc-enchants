import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { SPRITES } from './sprites.js';
import './styles.css';

// favicon: rebuilt from the isometric grass block sprite
{
  const g = SPRITES.grass;
  let rects = '';
  g.rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !g.pal[ch]) { x++; continue; }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${g.pal[ch]}"/>`;
      x += w;
    }
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">${rects}</svg>`;
  document.querySelector('link[rel="icon"]').href = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

createRoot(document.getElementById('root')).render(<App />);
