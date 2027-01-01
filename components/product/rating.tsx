import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingProps {
  rating: number
  reviewCount: number
  className?: string
}

export function Rating({ rating, reviewCount, className }: RatingProps) {
  return (
    <div
      role="img"
      aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}
      className={cn("flex items-center gap-1.5 text-xs text-muted-foreground", className)}
    >
      <Star className="size-3.5 fill-brand text-brand" aria-hidden />
      <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
      <span aria-hidden>({reviewCount.toLocaleString("en-US")})</span>
    </div>
  )
}
