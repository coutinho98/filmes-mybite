import { notFound } from "next/navigation";
import moviesDataRaw from "@/data/movies.json";
import { Movie } from "@/types";
import FilmDetail from "@/components/FilmDetail"

const moviesData = moviesDataRaw as Movie[];

export function generateStaticParams() {
  return moviesData.map((m) => ({ id: String(m.id) }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function FilmeDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const movie = moviesData.find((m) => String(m.id) === id);

  if (!movie) {
    notFound();
  }

  return <FilmDetail movie={movie} />;
}
