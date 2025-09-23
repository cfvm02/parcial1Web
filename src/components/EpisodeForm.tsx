"use client";

import { useState } from "react";

export default function EpisodeForm({
  onAdd,
}: {
  onAdd: (title: string, characters: number[]) => void;
}) {
  const [title, setTitle] = useState("");
  const [chars, setChars] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.trim().length < 6) return;

    // exactamente 5 ids: d-d-d-d-d
    const valid = /^(\d+-){4}\d+$/.test(chars.trim());
    if (!valid) return;

    const ids = chars
      .split("-")
      .map((n) => parseInt(n, 10))
      .filter(Boolean)
      .slice(0, 5);

    onAdd(title.trim(), ids);
    setTitle("");
    setChars("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título (min 6)"
        className="border p-2 w-full"
        required
        minLength={6}
      />
      <input
        value={chars}
        onChange={(e) => setChars(e.target.value)}
        placeholder="Ids: 1-2-3-4-5"
        className="border p-2 w-full"
        required
        pattern="^(\d+-){4}\d+$"
        title="Formato: 5 ids separados por guiones. Ej: 10-2-35-12-15"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Agregar episodio
      </button>
    </form>
  );
}
