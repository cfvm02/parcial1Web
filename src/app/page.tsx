"use client";

import { useEffect, useState } from "react";
import { Episode } from "@/models/Episode";
import EpisodeList from "@/components/EpisodeList";
import Favorites from "@/components/Favorites";
import EpisodeForm from "@/components/EpisodeForm";

const LS_KEY = "rm_episodes_favs";

export default function Page() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);

  // carga de datos con la API (U)
  useEffect(() => {
    (async () => {
      const res = await fetch("https://rickandmortyapi.com/api/episode");
      const data = await res.json();

      type ApiEpisode = {
        id: number;
        name: string;
        created: string;
        characters: string[];
      };

      const mapped: Episode[] = (data.results || []).map((e: ApiEpisode) => ({
        id: String(e.id),
        title: e.name,
        createdAt: new Date(e.created).toISOString(),
        characters: e.characters
          .slice(0, 5)
          .map((u) => Number(u.split("/").pop() || 0))
          .filter(Boolean),
        favorite: false,
      }));

      // devolver favoritos
      const raw = localStorage.getItem(LS_KEY);
      const favIds = raw ? (JSON.parse(raw) as string[]) : [];
      const withFavs = mapped.map((ep) =>
        favIds.includes(ep.id) ? { ...ep, favorite: true } : ep
      );

      setEpisodes(withFavs);
    })();
  }, []);

  // persistencia en localStorage
  useEffect(() => {
    const favIds = episodes.filter((e) => e.favorite).map((e) => e.id);
    localStorage.setItem(LS_KEY, JSON.stringify(favIds));
  }, [episodes]);

  // crear episodio localmente
  const handleAdd = (title: string, characters: number[]) => {
    const newEp: Episode = {
      id: crypto.randomUUID(),
      title,
      characters,
      createdAt: new Date().toISOString(),
      favorite: false,
    };
    setEpisodes((prev) => [newEp, ...prev]);
  };

  // faavorito
  const handleToggleFav = (id: string) => {
    setEpisodes((prev) =>
      prev.map((ep) => (ep.id === id ? { ...ep, favorite: !ep.favorite } : ep))
    );
  };

  const favorites = episodes.filter((e) => e.favorite);
  const nonFavorites = episodes.filter((e) => !e.favorite);

  return (
    <main className="container mx-auto p-6 grid lg:grid-cols-[2fr_1fr] gap-6">
      <section className="border rounded p-4">
        <h2 className="text-xl font-semibold mb-4">Lista desde API</h2>
        <EpisodeList episodes={nonFavorites} onToggleFav={handleToggleFav} />
      </section>

      <div className="grid grid-rows-2 gap-6">
        <section className="border rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Crear recurso</h2>
          <EpisodeForm onAdd={handleAdd} />
        </section>

        <section className="border rounded p-4">
          <Favorites favorites={favorites} onToggleFav={handleToggleFav} />
        </section>
      </div>
    </main>
  );
}
