"use client"

import Image from "next/image"
import Link from "next/link"
import { QuickAddButton } from "@/components/product/quick-add-button"
import { Rating } from "@/components/product/rating"
import { WishlistButton } from "@/components/product/wishlist-button"
import { getVendorById } from "@/data/vendors"
import { formatPrice, percentOff } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Product } from "@/types/catalog"

interface ProductCardProps {
  product: Product
  priority?: boolean
  className?: string
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const vendor = getVendorById(product.vendorId)
  const discount = percentOff(product.price, product.compareAtPrice)

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 block focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-inset focus-visible:outline-none"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.badge && (
            <span className="rounded-md bg-background/95 px-2 py-1 text-[11px] leading-none font-medium tracking-[0.06em] text-foreground uppercase shadow-xs backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-md bg-brand px-2 py-1 text-[11px] leading-none font-medium tracking-wide text-white">
              −{discount}%
            </span>
          )}
        </div>

        <WishlistButton productId={product.id} className="absolute top-2.5 right-2.5" />
      </div>

      <div className="mt-3.5 flex flex-col">
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {vendor?.name}
        </p>
        <h3 className="mt-1 text-[15px] leading-snug font-medium text-foreground">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-brand"
          >
            {product.name}
          </Link>
        </h3>
        <Rating rating={product.rating} reviewCount={product.reviewCount} className="mt-1.5" />
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[-0.01em] tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted-foreground tabular-nums line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          <QuickAddButton product={product} variant="icon" />
        </div>
      </div>
    </article>
  )
}
