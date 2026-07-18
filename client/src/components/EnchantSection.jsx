import React, { useMemo, useState } from 'react';
import Card from './Card.jsx';

export default function EnchantSection({ cats, data, liked, onLike }) {
  const [activeCat, setActiveCat] = useState('all');
  const [q, setQ] = useState('');

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return data.filter(d =>
      (activeCat === 'all' || d.category === activeCat) &&
      (!needle || d.name.toLowerCase().includes(needle) || d.description.toLowerCase().includes(needle) || d.items.toLowerCase().includes(needle))
    );
  }, [data, activeCat, q]);

  const tabs = [['all', `All (${data.length})`],
    ...Object.entries(cats).map(([k, v]) => [k, `${v.label} (${data.filter(d => d.category === k).length})`])];

  return (
    <main id="enchantments" className="border-t border-line/60">
      <div className="max-w-7xl mx-auto px-5 pt-14 md:pt-20 pb-16">
        <p className="badge text-grassbright text-center mb-3">UPDATED FOR CHAOS CUBED · JAVA 26.2 · ALL 43</p>
        <h1 className="heading-px text-center text-[28px] md:text-[42px] mb-4">All Enchantments</h1>
        <p className="text-center text-fog max-w-2xl mx-auto leading-[1.7] mb-10">Every enchantment in Minecraft: Java Edition 26.2, on the gear it belongs to — including Lunge for the new spear. Click a category or search by name — and hover any card for its in-game tooltip.</p>

        <div className="flex flex-col gap-4 mb-10">
          <div className="no-scrollbar flex gap-2 overflow-x-auto -mx-5 px-5 pb-1 md:mx-0 md:px-0 md:flex-wrap md:justify-center md:overflow-visible"
            role="group" aria-label="Filter by category">
            {tabs.map(([k, label]) => (
              <button key={k} className="tab shrink-0 whitespace-nowrap px-4 py-2 text-[12px] font-bold uppercase tracking-[0.06em]"
                aria-pressed={k === activeCat} onClick={() => setActiveCat(k)}>{label}</button>
            ))}
          </div>
          <div className="flex justify-center">
            <input id="search" type="search" placeholder="Search enchantments… (try “mending”)"
              className="w-full max-w-md bg-panel border-2 border-line px-4 py-3 text-white placeholder-fog/70 focus:border-grass focus:outline-none"
              aria-label="Search enchantments" value={q} onChange={e => setQ(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {shown.map((d, i) => (
            <Card key={d.slug} ench={d} seed={i} tint={cats[d.category].tint} catLabel={cats[d.category].label}
              isLiked={liked.has(d.slug)} onLike={onLike} />
          ))}
        </div>
        {shown.length === 0 && (
          <p className="text-center text-fog py-16 font-mono8 text-2xl">No enchantments found. The librarian shrugs.</p>
        )}
      </div>
    </main>
  );
}
