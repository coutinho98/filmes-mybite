"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import FavoriteButton from "./FavoriteButton";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="group gap-0 overflow-hidden p-0 py-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        <Image
          src={movie.imagem}
          alt={`Poster do filme ${movie.titulo}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-2 top-2">
          <FavoriteButton />
        </div>
      </div>

      <CardContent className="space-y-2 p-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{movie.ano}</Badge>
          <Badge variant="outline">{movie.genero}</Badge>
        </div>
        <h3 className="line-clamp-2 font-semibold leading-snug">
          {movie.titulo}
        </h3>
      </CardContent>

      <CardFooter className="px-4 pb-4">
        <Button asChild variant="secondary" className="w-full">
          <Link href={`/filme/${movie.id}`}>Saiba mais</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
