"use client"

import { Check, Plus } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { cn } from "@/lib/utils"
import type { Product } from "@/types/catalog"

interface QuickAddButtonProps {
  product: Product
  variant?: "compact" | "icon"
  className?: string
}

export function QuickAddButton({ product, variant = "compact", className }: QuickAddButtonProps) {
  const { addItem, quantityInCart } = useStore()
  const inBag = quantityInCart(product.id)

  const label = inBag > 0 ? `In bag · ${inBag}` : "Add to bag"
  const ariaLabel =
    inBag > 0 ? `${product.name} is in your bag — add another` : `Add ${product.name} to bag`

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => addItem(product.id)}
        aria-label={ariaLabel}
        className={cn(
          "relative flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition hover:border-foreground hover:bg-ink hover:text-ink-foreground focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none",
          className,
        )}
      >
        {inBag > 0 ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Plus className="size-4" aria-hidden />
        )}
        {inBag > 0 && (
          <span
            aria-hidden
            className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] leading-none font-semibold text-white"
          >
            {inBag}
          </span>
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => addItem(product.id)}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition hover:border-foreground hover:bg-ink hover:text-ink-foreground focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none",
        className,
      )}
    >
      {inBag > 0 ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {label}
    </button>
  )
}
