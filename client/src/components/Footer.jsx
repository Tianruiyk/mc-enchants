import React from 'react';
import Sprite from './Sprite.jsx';

export default function Footer({ stats }) {
  return (
    <footer className="bg-[#0f0f0f] border-t border-line/60">
      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Sprite name="grass" size={28} className="leading-none" />
              <span className="font-pixel font-bold">MINECRAFT ENCHANTS</span>
            </div>
            <p className="text-fog/70 text-sm leading-[1.7]">
              A fan-made reference for Minecraft: Java Edition 26.2 (Chaos Cubed). Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
            </p>
          </div>
          <div>
            <h3 className="badge text-fog mb-4">OFFICIAL SOURCES</h3>
            <ul className="text-sm text-fog/80 leading-[2]">
              <li><a className="hover:text-grassbright transition-colors" href="https://www.minecraft.net" target="_blank" rel="noopener noreferrer">Minecraft.net</a> <span className="text-fog/50">(official site)</span></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://help.minecraft.net/hc/en-us/articles/360058730912-Minecraft-List-of-Enchantments" target="_blank" rel="noopener noreferrer">Official List of Enchantments</a> <span className="text-fog/50">(help.minecraft.net)</span></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://www.minecraft.net/en-us/updates" target="_blank" rel="noopener noreferrer">Game drops &amp; updates hub</a></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://feedback.minecraft.net/hc/en-us/sections/360001186971-Release-Changelogs" target="_blank" rel="noopener noreferrer">Release changelogs</a> <span className="text-fog/50">(feedback.minecraft.net)</span></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://www.minecraft.net/en-us/article/minecraft-snapshot-25w43a" target="_blank" rel="noopener noreferrer">Snapshot notes — spear &amp; Lunge</a></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://www.minecraft.net/en-us/download" target="_blank" rel="noopener noreferrer">Official launcher &amp; downloads</a></li>
            </ul>
          </div>
          <div>
            <h3 className="badge text-fog mb-4">COMMUNITY SOURCES</h3>
            <ul className="text-sm text-fog/80 leading-[2]">
              <li><a className="hover:text-grassbright transition-colors" href="https://minecraft.wiki/w/Enchanting" target="_blank" rel="noopener noreferrer">Minecraft Wiki — Enchanting</a> <span className="text-fog/50">(all enchantment data)</span></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://minecraft.wiki/w/Anvil_mechanics" target="_blank" rel="noopener noreferrer">Minecraft Wiki — Anvil mechanics</a></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://minecraft.wiki/w/Lunge" target="_blank" rel="noopener noreferrer">Minecraft Wiki — Lunge &amp; the spear</a></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://minecraft.wiki/w/Java_Edition_26.2" target="_blank" rel="noopener noreferrer">Minecraft Wiki — Java Edition 26.2</a></li>
              <li><a className="hover:text-grassbright transition-colors" href="https://www.reddit.com/r/Minecraft/comments/pd9pfw/optimal_enchant_order_for_anvils_i_compiled_this/" target="_blank" rel="noopener noreferrer">Optimal anvil order chart</a> <span className="text-fog/50">by Deego, after BKraker</span></li>
            </ul>
          </div>
          <div>
            <h3 className="badge text-fog mb-4">ART &amp; DESIGN CREDITS</h3>
            <ul className="text-sm text-fog/80 leading-[2]">
              <li>Item pixel art transcribed from <a className="hover:text-grassbright transition-colors" href="https://github.com/misode/mcmeta" target="_blank" rel="noopener noreferrer">vanilla game textures (misode/mcmeta mirror)</a></li>
              <li>Block renders after <a className="hover:text-grassbright transition-colors" href="https://minecraft.wiki" target="_blank" rel="noopener noreferrer">Minecraft Wiki sprites</a></li>
              <li>Layout inspired by <a className="hover:text-grassbright transition-colors" href="https://www.minecraft.net" target="_blank" rel="noopener noreferrer">minecraft.net</a></li>
              <li>Textures © Mojang / Microsoft — used here as a non-commercial fan reference</li>
              <li>Embedded videos belong to their YouTube creators</li>
            </ul>
          </div>
        </div>
        <p className="text-fog/50 text-xs leading-[1.7] border-t border-line/40 pt-6">
          “Minecraft” is a trademark of Mojang Synergies AB. Data current as of Java Edition 26.2 — spot something outdated? The wiki links above are the source of truth.
          {stats && (
            <span className="block mt-2 font-mono8 text-base text-fog/60">
              ⛏ {stats.visits.toLocaleString()} adventurers have visited · ✦ {stats.totalLikes.toLocaleString()} helpful votes cast
            </span>
          )}
        </p>
      </div>
    </footer>
  );
}
