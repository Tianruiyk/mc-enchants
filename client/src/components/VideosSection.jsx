import React from 'react';

const EMBEDS = [
  ['2zKYCFQlwww', 'The Ultimate Minecraft 1.21 Enchanting Guide', 'The Ultimate Enchanting Guide — Anvil, Enchants & Table Explained', 'Eyecraftmc'],
  ['7wAJhE0zfkQ', 'Ultimate Enchanting Guide Minecraft 1.21/26.2+', 'Ultimate Enchanting Guide — Minecraft 1.21 / 26.2+', 'BlazedMC'],
  ['yucggU0rG8o', 'Best Enchantments For All Armor and Items in Minecraft', 'Best Enchantments for All Armor and Items', 'Shulkercraft'],
  ['KN4QvuDVPy0', 'Every Enchantment Explained (Ultimate Guide)', 'Every Enchantment Explained', 'ReytGood'],
];

export default function VideosSection() {
  return (
    <section id="videos" className="border-t border-line/60">
      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
        <h2 className="heading-px text-center text-[28px] md:text-[40px] mb-3">Extra Information</h2>
        <p className="text-center text-fog max-w-2xl mx-auto leading-[1.7] mb-12">Want to go deeper? These community guides cover enchanting strategy, anvil mechanics, and the best builds per item — plus the wiki pages worth bookmarking.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-12">
          {EMBEDS.map(([id, iframeTitle, heading, channel]) => (
            <div key={id} className="ecard p-4 flex flex-col">
              <div className="aspect-video mb-4 bg-black">
                <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}`} title={iframeTitle}
                  loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen></iframe>
              </div>
              <h3 className="font-bold leading-snug mb-1">{heading}</h3>
              <p className="text-sm text-fog">{channel}</p>
            </div>
          ))}
          <div className="ecard p-4 flex flex-col">
            <a href="https://www.youtube.com/watch?v=lCzGIJ8LzDQ" target="_blank" rel="noopener noreferrer"
              className="relative block aspect-video mb-4 bg-black group" aria-label="Watch on YouTube: Anvil Enchanting Done Right">
              <img className="w-full h-full object-cover" src="https://img.youtube.com/vi/lCzGIJ8LzDQ/hqdefault.jpg" alt="Video thumbnail" loading="lazy" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="btn-mc font-bold uppercase text-[12px] tracking-[0.08em] px-4 py-2 group-hover:bg-grass transition-colors">▶ Watch on YouTube</span>
              </span>
            </a>
            <h3 className="font-bold leading-snug mb-1">Anvil Enchanting Done Right — Avoiding “Too Expensive”</h3>
            <p className="text-sm text-fog">Sword, pickaxe &amp; bow walkthroughs · embedding disabled by the creator</p>
          </div>
          <div className="ecard p-6 flex flex-col justify-center">
            <h3 className="font-bold text-lg mb-3">Bookmark the wiki</h3>
            <ul className="text-fog leading-[1.9]">
              <li><a className="text-grassbright hover:underline" href="https://minecraft.wiki/w/Enchanting" target="_blank" rel="noopener noreferrer">Enchanting — full mechanics</a></li>
              <li><a className="text-grassbright hover:underline" href="https://minecraft.wiki/w/Anvil_mechanics" target="_blank" rel="noopener noreferrer">Anvil mechanics — cost math</a></li>
              <li><a className="text-grassbright hover:underline" href="https://minecraft.wiki/w/Enchanting_mechanics" target="_blank" rel="noopener noreferrer">Enchanting table probabilities</a></li>
              <li><a className="text-grassbright hover:underline" href="https://minecraft.wiki/w/Lunge" target="_blank" rel="noopener noreferrer">Lunge &amp; the new spear</a></li>
            </ul>
          </div>
        </div>

        <p className="text-center text-fog/70 text-sm">Videos are embedded from YouTube and belong to their creators.</p>
      </div>
    </section>
  );
}
