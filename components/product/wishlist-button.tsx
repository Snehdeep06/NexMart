"use client"

import { Heart } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { cn } from "@/lib/utils"

interface WishlistButtonProps {
  productId: string
  className?: string
}

export function WishlistButton({ productId, className }: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist } = useStore()
  const saved = isWishlisted(productId)

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      onClick={() => toggleWishlist(productId)}
      className={cn(
        "flex size-9 items-center justify-center rounded-full border border-border/70 bg-background/95 text-foreground/70 shadow-xs backdrop-blur-sm transition hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none",
        saved && "border-brand/30 text-brand",
        className,
      )}
    >
      <Heart className={cn("size-4 transition-transform", saved && "scale-110 fill-brand")} aria-hidden />
    </button>
  )
}
