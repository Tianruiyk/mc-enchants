import React, { useRef, useState } from 'react';
import { spriteSVG } from '../sprites.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

// deterministic pseudo-random sparkle placement per card
const SPARK_POS = [
  [14, 18], [78, 12], [22, 72], [70, 66], [48, 28], [86, 44],
];
function Sparkles({ seed }) {
  return Array.from({ length: 3 }, (_, i) => {
    const p = SPARK_POS[(seed + i * 2) % SPARK_POS.length];
    const cls = (seed + i) % 2 ? 'spark s-white' : 'spark';
    return <span key={i} className={cls} style={{ left: `${p[0]}%`, top: `${p[1]}%`, animationDelay: `${((seed * 0.7 + i) % 2.8).toFixed(2)}s` }} />;
  });
}

function SlotSprites({ sprites }) {
  const n = sprites.length;
  const size = n === 1 ? 130 : n === 2 ? 92 : n <= 3 ? 72 : n <= 5 ? 60 : n <= 8 ? 50 : 38;
  return (
    <div className="relative flex flex-wrap items-center justify-center gap-1 px-3"
      dangerouslySetInnerHTML={{ __html: sprites.map(s => spriteSVG(s, size)).join('') }} />
  );
}

export default function Card({ ench, seed, tint, catLabel, isLiked, onLike }) {
  const { slug, name, maxLevel: max, items, description, source, treasure, curse, javaOnly, sprites, likes } = ench;
  // hold-hover: 1.2s → description fades in; 1.8s → tooltip expands to full details
  const [descShow, setDescShow] = useState(false);
  const [tipFull, setTipFull] = useState(false);
  const timers = useRef([]);

  const enter = () => {
    timers.current = [
      setTimeout(() => setDescShow(true), 1200),
      setTimeout(() => setTipFull(true), 1800),
    ];
  };
  const leave = () => {
    timers.current.forEach(clearTimeout);
    setDescShow(false);
    setTipFull(false);
  };

  const lvl = max > 1 ? ' ' + ROMAN[max - 1] : '';
  const tipLevels = max > 1 ? `${name} ${ROMAN[max - 1]}` : name;

  return (
    <article className={`ecard relative p-4 flex flex-col${descShow ? ' desc-show' : ''}${tipFull ? ' tip-full' : ''}`}
      onMouseEnter={enter} onMouseLeave={leave}>
      <div className="slot relative h-48 mb-4 flex items-center justify-center" style={{ '--tint': tint }}>
        <div className="aura"></div>
        <SlotSprites sprites={sprites} />
        <div className="glint absolute inset-0"></div>
        <Sparkles seed={seed} />
        <span className={`absolute top-2 right-2 badge ${curse ? 'text-[#ff5555]' : treasure ? 'text-gilded' : 'text-fog/60'}`}>
          {curse ? 'CURSE' : treasure ? 'TREASURE' : ''}
        </span>
      </div>
      <div className="mc-tip" role="tooltip">
        <div className="t-name">{tipLevels}</div>
        <div className="t-gray">{items}</div>
        {treasure && <div className="t-gold">Treasure enchantment</div>}
        {curse && <div className="t-red">Cursed</div>}
        <div className="t-dark">minecraft:{slug}</div>
        <div className="t-dark tip-hint">Hold for details…</div>
        <div className="t-more">
          <div className="t-gray">{description}</div>
          <div className="t-blue">Max level: {ROMAN[max - 1]}</div>
          <div className="t-blue">Category: {catLabel}</div>
          {javaOnly && <div className="t-blue">Java Edition only</div>}
          <div className="t-gold">Source: {source}</div>
        </div>
      </div>
      <h3 className="text-lg font-bold leading-snug">{name}{lvl && <span className="text-fog font-normal">{lvl}</span>}</h3>
      <p className="text-sm text-grassbright/90 mb-1.5">{items}{javaOnly && ' · Java only'}</p>
      <p className="e-desc text-sm text-fog leading-[1.7] mb-3">{description}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <p className="text-xs text-fog/60">Source: {source}</p>
        <button className="like-btn tab badge px-2.5 py-1.5 shrink-0" aria-pressed={isLiked}
          title={isLiked ? 'You marked this helpful' : 'Mark this enchantment as helpful'}
          onClick={() => onLike(slug)}>
          ✦ <span className="like-n">{likes ?? 0}</span>
        </button>
      </div>
    </article>
  );
}
