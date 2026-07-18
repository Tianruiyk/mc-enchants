import React from 'react';
import Sprite from './Sprite.jsx';

export default function BasicsSection() {
  return (
    <section id="basics" className="border-t border-line/60">
      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
        <h2 className="heading-px text-center text-[28px] md:text-[40px] mb-12">Three Ways to Enchant</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="ecard p-7">
            <div className="slot relative h-36 mb-5 flex items-center justify-center" style={{ '--tint': 'rgba(52,94,195,0.3)' }}>
              <div className="aura"></div>
              <Sprite name="table" size={84} />
              <div className="glint absolute inset-0"></div>
            </div>
            <h3 className="text-xl font-bold mb-2">Enchanting Table</h3>
            <p className="text-fog leading-[1.7]">Spend XP and lapis lazuli for randomized enchantments. Surround the table with 15 bookshelves for level-30 rolls. No treasure enchantments here.</p>
          </div>
          <div className="ecard p-7">
            <div className="slot relative h-36 mb-5 flex items-center justify-center" style={{ '--tint': 'rgba(120,120,120,0.28)' }}>
              <Sprite name="anvil" size={84} />
            </div>
            <h3 className="text-xl font-bold mb-2">Anvil + Books</h3>
            <p className="text-fog leading-[1.7]">Combine enchanted books onto gear, merge two enchanted items, or stack levels (Sharpness IV + Sharpness IV = V). Costs rise steeply with each prior work — see the order guide above.</p>
          </div>
          <div className="ecard p-7">
            <div className="slot relative h-36 mb-5 flex items-center justify-center" style={{ '--tint': 'rgba(23,201,92,0.22)' }}>
              <Sprite name="emerald" size={84} />
            </div>
            <h3 className="text-xl font-bold mb-2">Villagers &amp; Loot</h3>
            <p className="text-fog leading-[1.7]">Librarians sell any non-treasure book. Treasure enchantments — Mending, Frost Walker, Soul Speed, Swift Sneak, Wind Burst — come only from loot chests, fishing, trading, or vaults.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
