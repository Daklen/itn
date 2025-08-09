"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import React, { useState } from "react";

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  className?: string;
  iconSize?: number;
  isEditable?: boolean;
}

export function StarRating({ rating, setRating, className, iconSize = 20, isEditable = false }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number>(0);

  const finalRating = hoverRating || rating;

  return (
    <div className={cn("flex items-center", className)}>
      {[...Array(5)].map((_, i) => {
        const starValue = i + 1;
        return (
          <button
            type="button"
            key={starValue}
            disabled={!isEditable}
            onClick={() => setRating && setRating(starValue)}
            onMouseEnter={() => isEditable && setHoverRating(starValue)}
            onMouseLeave={() => isEditable && setHoverRating(0)}
            className="disabled:cursor-default"
            aria-label={`Rate ${starValue} stars`}
          >
            <Star
              className={cn(
                "transition-colors",
                starValue <= finalRating ? "text-amber-400 fill-amber-400" : "text-gray-300"
              )}
              style={{ width: iconSize, height: iconSize }}
            />
          </button>
        );
      })}
    </div>
  );
}
