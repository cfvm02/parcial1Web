"use client";
import { Episode } from "@/models/Episode";
import EpisodeCard from "./EpisodeCard";

export default function EpisodeList({
  episodes,
  onToggleFav,
}: {
  episodes: Episode[];
  onToggleFav: (id: string) => void;
}) {
  return (
    <ul className="grid gap-3">
      {episodes.map((ep) => (
        <EpisodeCard key={ep.id} ep={ep} onToggleFav={onToggleFav} />
      ))}
    </ul>
  );
}
