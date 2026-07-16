"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeftIcon,
  CalendarIcon,
  FilmReelIcon,
} from "@phosphor-icons/react";
import { Movie } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function FilmDetail({ movie }: { movie: Movie }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
        <Link href="/">
          <ArrowLeftIcon weight="bold" />
          Voltar
        </Link>
      </Button>

      <div className="flex flex-col gap-8 sm:flex-row">
        <div className="mx-auto w-full max-w-[220px] flex-shrink-0 overflow-hidden rounded-lg border bg-muted sm:mx-0">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={movie.imagem}
              alt={`Poster de ${movie.titulo}`}
              fill
              sizes="220px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <div className="space-y-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {movie.titulo}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <CalendarIcon size={12} />
                {movie.ano}
              </Badge>
              <Badge variant="outline">{movie.genero}</Badge>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/40 p-4">
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <FilmReelIcon size={16} />
              Sinopse
            </h2>
            <p className="text-sm leading-relaxed text-foreground">
              {movie.sinopse}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
