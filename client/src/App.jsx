import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import AnvilSection from './components/AnvilSection.jsx';
import EnchantSection from './components/EnchantSection.jsx';
import BooksSection from './components/BooksSection.jsx';
import BasicsSection from './components/BasicsSection.jsx';
import VideosSection from './components/VideosSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [cats, setCats] = useState(null);
  const [data, setData] = useState([]);
  const [anvil, setAnvil] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);
  // one "helpful" vote per enchantment per browser
  const [liked, setLiked] = useState(() => new Set(JSON.parse(localStorage.getItem('mc-liked') ?? '[]')));

  useEffect(() => {
    (async () => {
      try {
        const [ench, anvilData] = await Promise.all([
          fetch('/api/enchantments').then(r => r.json()),
          fetch('/api/anvil').then(r => r.json()),
        ]);
        setCats(ench.categories);
        setData(ench.enchantments);
        setAnvil(anvilData);
      } catch {
        setError(true);
      }
      try {
        if (!sessionStorage.getItem('mc-visited')) {
          sessionStorage.setItem('mc-visited', '1');
          await fetch('/api/visit', { method: 'POST' });
        }
        setStats(await fetch('/api/stats').then(r => r.json()));
      } catch { /* stats are decorative */ }
    })();
  }, []);

  const onLike = async (slug) => {
    if (liked.has(slug)) return;
    const next = new Set(liked).add(slug);
    setLiked(next);
    localStorage.setItem('mc-liked', JSON.stringify([...next]));
    setData(d => d.map(e => e.slug === slug ? { ...e, likes: (e.likes ?? 0) + 1 } : e));
    try {
      const res = await fetch(`/api/enchantments/${slug}/like`, { method: 'POST' });
      const body = await res.json();
      if (typeof body.likes === 'number') {
        setData(d => d.map(e => e.slug === slug ? { ...e, likes: body.likes } : e));
      }
    } catch { /* offline — the optimistic count stands until next load */ }
  };

  return (
    <>
      <Header />
      <AnvilSection anvil={anvil} />
      {error ? (
        <p className="text-center text-fog py-16 font-mono8 text-2xl">The chunk failed to load. Refresh to try again.</p>
      ) : cats && (
        <EnchantSection cats={cats} data={data} liked={liked} onLike={onLike} />
      )}
      <BooksSection />
      <BasicsSection />
      <VideosSection />
      <Footer stats={stats} />
    </>
  );
}
