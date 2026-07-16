"use client";

import { Button } from "@/components/ui/button";

interface GenreFilterProps {
  genres: string[];
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
}

export default function GenreFilter({
  genres,
  selectedGenre,
  onSelectGenre,
}: GenreFilterProps) {
  const all = ["Todos", ...genres];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {all.map((genre) => (
        <Button
          key={genre}
          variant={selectedGenre === genre ? "default" : "outline"}
          size="sm"
          onClick={() => onSelectGenre(genre)}
        >
          {genre}
        </Button>
      ))}
    </div>
  );
}
