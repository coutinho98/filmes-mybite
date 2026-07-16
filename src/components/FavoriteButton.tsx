"use client";

import { HeartIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function FavoriteButton(){
  const [isFavorite, setIsFavorite] = useState(false);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      onClick={handleToggleFavorite}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      className="rounded-full shadow-sm backdrop-blur"
    >
      <HeartIcon
        weight={isFavorite ? "fill" : "regular"}
        className={isFavorite ? "text-rose-500" : "text-muted-foreground"}
      />
    </Button>
  );
}
