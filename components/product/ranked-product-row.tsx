import Image from "next/image"
import Link from "next/link"
import { QuickAddButton } from "@/components/product/quick-add-button"
import { Rating } from "@/components/product/rating"
import { getVendorById } from "@/data/vendors"
import { formatPrice, percentOff } from "@/lib/format"
import type { Product } from "@/types/catalog"

interface RankedProductRowProps {
  product: Product
  rank: number
}

export function RankedProductRow({ product, rank }: RankedProductRowProps) {
  const vendor = getVendorById(product.vendorId)
  const discount = percentOff(product.price, product.compareAtPrice)

  return (
    <article className="group flex gap-4 border-b border-border py-6 sm:gap-6">
      <span className="w-6 shrink-0 pt-0.5 font-display text-sm font-semibold tracking-[0.08em] text-brand">
        <span className="sr-only">Ranked </span>
        {String(rank).padStart(2, "0")}
      </span>

      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-surface-strong focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none sm:size-32"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 640px) 128px, 96px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          {vendor?.name}
        </p>
        <h3 className="mt-1 font-display text-lg leading-snug font-medium tracking-[-0.015em] sm:text-xl">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-brand"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Rating rating={product.rating} reviewCount={product.reviewCount} />
          {product.soldThisMonth && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {product.soldThisMonth.toLocaleString("en-US")}
              </span>{" "}
              sold this month
            </p>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-[-0.01em] tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted-foreground tabular-nums line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-xs font-medium text-brand">Save {discount}%</span>
            )}
          </div>
          <QuickAddButton product={product} variant="compact" />
        </div>
      </div>
    </article>
  )
}
