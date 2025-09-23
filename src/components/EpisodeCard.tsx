"use client";
import { useEffect, useState } from "react";
import { Episode } from "@/models/Episode";

type CharMini = { id: number; name: string; image: string };

export default function EpisodeCard({
  ep,
  onToggleFav,
}: {
  ep: Episode;
  onToggleFav: (id: string) => void;
}) {
  const [chars, setChars] = useState<CharMini[]>([]);

  useEffect(() => {
    if (!ep.characters?.length) return;

    const fetchChars = async () => {
      try {
        // solo 5 personajes
        const ids = ep.characters.slice(0, 5);
        const url = `https://rickandmortyapi.com/api/character/${ids.join(",")}`;
        const res = await fetch(url);
        const data = await res.json();
        const arr = Array.isArray(data) ? data : [data];

        setChars(
          arr.map((c: { id: number; name: string; image: string }) => ({
            id: c.id,
            name: c.name,
            image: c.image,
          }))
        );
      } catch (err) {
        console.error("Error cargando personajes", err);
      }
    };

    fetchChars();
  }, [ep.characters]);

  return (
    <li className="border rounded p-3 space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{ep.title}</h3>
        <span className="text-xs text-gray-500">
          {new Date(ep.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className="flex gap-2">
        {chars.map((c) => (
          <div key={c.id} className="flex flex-col items-center text-xs w-16">
            <img src={c.image} alt={c.name} className="w-12 h-12 rounded-full" />
            <span className="truncate">{c.name}</span>
          </div>
        ))}
      </div>

      <button
        className={`px-2 py-1 rounded mt-2 ${
          ep.favorite ? "bg-yellow-400" : "bg-gray-200"
        }`}
        onClick={() => onToggleFav(ep.id)}
      >
        {ep.favorite ? "Quitar favorito" : "Agregar a favoritos"}
      </button>
    </li>
  );
}
