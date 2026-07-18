import React from 'react';
import { spriteSVG } from '../sprites.js';

// Renders one pixel-art sprite as inline SVG.
export default function Sprite({ name, size, className }) {
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: spriteSVG(name, size) }} />;
}
