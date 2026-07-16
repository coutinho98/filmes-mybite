"use client";

import { useState } from "react";
import moviesDataRaw from "@/data/movies.json";
import { Movie } from "@/types";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import GenreFilter from "@/components/GenreFilter";

const moviesData = moviesDataRaw as Movie[];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");

  const genres = Array.from(new Set(moviesData.map((m) => m.genero)));

  const filtered = moviesData.filter((m) => {
    const matchesSearch = m.titulo
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "Todos" || m.genero === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-6 border-b pb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Cine MyBite</h1>
          </div>
          <div className="w-full md:max-w-sm">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>

        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />
      </header>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm text-muted-foreground">
          Nenhum filme encontrado para &quot;{searchQuery}&quot;.
        </p>
      )}
    </div>
  );
}
