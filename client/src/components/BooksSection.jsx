import React from 'react';
import Sprite from './Sprite.jsx';

const RUNES = [
  ['ᔑ', 'text-2xl', '16%', '50%', '0s'],
  ['∷', 'text-xl', '28%', '66%', '1.6s'],
  ['⍊', 'text-3xl', '72%', '56%', '0.8s'],
  ['⌇', 'text-xl', '82%', '38%', '2.4s'],
  ['ᒲ', 'text-2xl', '58%', '74%', '3.2s'],
  ['⚍', 'text-xl', '40%', '34%', '4.1s'],
  ['∴', 'text-2xl', '50%', '20%', '5s'],
];

export default function BooksSection() {
  return (
    <section id="books" className="book-bg grain relative overflow-hidden border-t border-line/60">
      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center relative">
        <div className="relative h-[300px] md:h-[400px] flex items-center justify-center order-2 md:order-1" aria-hidden="true">
          <div className="glow-ring"></div>
          {RUNES.map(([ch, size, left, top, delay]) => (
            <span key={ch} className={`rune ${size}`} style={{ left, top, animationDelay: delay }}>{ch}</span>
          ))}
          <div className="floaty relative">
            <Sprite name="book" size={270} />
            <div className="glint absolute inset-4" style={{ opacity: 1 }}></div>
            <span className="spark" style={{ left: '-14px', top: '30%', animationDelay: '.3s' }}></span>
            <span className="spark s-white" style={{ right: '-10px', top: '18%', animationDelay: '1.4s' }}></span>
            <span className="spark" style={{ right: '-18px', bottom: '22%', animationDelay: '2.2s' }}></span>
            <span className="spark s-white" style={{ left: '-8px', bottom: '10%', animationDelay: '.9s' }}></span>
          </div>
        </div>
        <div className="relative z-10 order-1 md:order-2">
          <p className="badge text-gilded mb-3">TREASURE IN PAPER FORM</p>
          <h2 className="heading-px text-[26px] md:text-[34px] leading-[1.15] mb-4">The Enchanted Book</h2>
          <p className="text-fog leading-[1.7] mb-4">Any enchantment can live on a book — and books are how you get the good stuff exactly where you want it. Fish them up, trade emeralds to a librarian, raid a stronghold library, or crack an ominous vault.</p>
          <p className="text-fog leading-[1.7] mb-6">Slap a book on your gear with an anvil. Books are also the <em>cheap</em> way to combine: two books merge for less XP than two tools ever will. Pair up books first, then apply the finished result in one hit.</p>
          <a href="#anvil" className="btn-mc inline-block font-bold uppercase text-[13px] tracking-[0.08em] px-6 py-3">See the cheapest order</a>
        </div>
      </div>
    </section>
  );
}
