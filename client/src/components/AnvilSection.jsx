import React from 'react';
import Sprite from './Sprite.jsx';

export default function AnvilSection({ anvil }) {
  return (
    <section id="anvil" className="top-bg grain">
      <div className="max-w-7xl mx-auto px-5 pt-14 md:pt-20 pb-16 md:pb-24">
        <h2 className="heading-px text-center text-[28px] md:text-[40px] mb-3">Optimal Anvil Order</h2>
        <p className="text-center text-fog max-w-3xl mx-auto leading-[1.7] mb-12">
          Anvil costs grow every time an item is worked, so <em>order matters</em>. Combine books with each other first (pair up, then pair the pairs), and put the expensive result onto the gear last. The loadouts below follow the community-verified cheapest order — total cost in the purple chip.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {anvil.map(({ title, totalLevels, sprite, order }) => (
            <div key={title} className="ecard p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Sprite name={sprite} size={34} className="shrink-0" />
                  <h3 className="font-bold text-lg truncate">{title}</h3>
                </div>
                <span className="lvl-chip px-3 py-1.5 text-sm shrink-0">{totalLevels === null ? 'NEW' : `${totalLevels} LVLS`}</span>
              </div>
              <ol className="text-fog">
                {order.map((e, i) => (
                  <li key={e} className="order-row flex items-baseline gap-3 py-2">
                    <span className="font-mono8 text-xl text-grassbright w-5 text-right shrink-0">{i + 1}</span>
                    <span>{e}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="text-center text-fog/70 text-sm mt-10">Order compiled by Deego, based on BKraker’s optimal anvil math. Levels assume fresh Unbreaking-included books at a village librarian’s prices.</p>
      </div>
    </section>
  );
}
