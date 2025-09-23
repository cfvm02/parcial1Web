"use client";
import { Episode } from "@/models/Episode";
import EpisodeCard from "./EpisodeCard";

export default function Favorites({ favorites, onToggleFav }: { favorites: Episode[]; onToggleFav: (id: string) => void }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Favoritos</h2>
      <ul className="grid gap-3">
        {favorites.length ? (
          favorites.map(ep => <EpisodeCard key={ep.id} ep={ep} onToggleFav={onToggleFav} />)
        ) : (
          <p>Vacío.</p>
        )}
      </ul>
    </div>
  );
}
