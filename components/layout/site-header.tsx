"use client"

import Link from "next/link"
import { Heart, LayoutGrid, Search, ShoppingBag, User } from "lucide-react"
import { MobileNav } from "@/components/layout/mobile-nav"
import { useStore } from "@/components/providers/store-provider"
import { categories } from "@/data/categories"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

const iconButton =
  "relative flex size-10 items-center justify-center rounded-lg text-foreground/80 transition hover:bg-surface hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"

function SearchForm({
  id,
  className,
  placeholder = "Search headphones, ceramics, makers…",
}: {
  id: string
  className?: string
  placeholder?: string
}) {
  return (
    <form action="/products" method="get" role="search" className={cn("relative w-full", className)}>
      <label htmlFor={id} className="sr-only">
        Search products, categories and makers
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <input
        id={id}
        name="q"
        type="search"
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-border bg-surface/70 pr-24 pl-10 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-foreground/25 focus:bg-background focus:ring-2 focus:ring-brand/15"
      />
      <button
        type="submit"
        className="absolute top-1.5 right-1.5 bottom-1.5 rounded-md bg-ink px-4 text-xs font-medium tracking-[0.08em] text-ink-foreground uppercase transition hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
      >
        Search
      </button>
    </form>
  )
}

function CountBadge({ count }: { count: number }) {
  return (
    <span className="absolute top-1 right-0.5 flex size-[18px] items-center justify-center rounded-full bg-brand text-[10px] leading-none font-semibold text-white">
      {count}
    </span>
  )
}

export function SiteHeader() {
  const { cartCount, wishlist, setCartOpen } = useStore()

  return (
    <header className="relative z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:sticky lg:top-0">
      <div className={cn(SHELL, "flex h-16 items-center gap-2 lg:h-[76px] lg:gap-6")}>
        <MobileNav />

        <Link
          href="/"
          aria-label="NexMart home"
          className="font-display text-[26px] leading-none font-semibold tracking-[-0.045em] text-foreground"
        >
          NexMart<span className="text-brand">.</span>
        </Link>

        <div className="hidden flex-1 justify-center lg:flex">
          <SearchForm id="site-search" className="max-w-xl" />
        </div>

        <div className="ml-auto flex items-center gap-0.5 lg:ml-0 lg:gap-1">
          <Link href="/account" aria-label="Your account" className={cn(iconButton, "hidden sm:flex")}>
            <User className="size-5" strokeWidth={1.75} aria-hidden />
          </Link>
          <Link
            href="/account/wishlist"
            aria-label={wishlist.length > 0 ? `Wishlist, ${wishlist.length} saved` : "Wishlist"}
            className={iconButton}
          >
            <Heart className="size-5" strokeWidth={1.75} aria-hidden />
            {wishlist.length > 0 && <CountBadge count={wishlist.length} />}
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={cartCount > 0 ? `Open bag, ${cartCount} items` : "Open bag"}
            className={iconButton}
          >
            <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden />
            {cartCount > 0 && <CountBadge count={cartCount} />}
          </button>
        </div>
      </div>

      <div className={cn(SHELL, "pb-3 lg:hidden")}>
        <SearchForm id="site-search-mobile" placeholder="Search products and makers" />
      </div>

      <nav aria-label="Departments" className="hidden border-t border-border lg:block">
        <div
          className={cn(
            SHELL,
            "flex h-11 items-center justify-between gap-6 text-[13px] xl:text-sm",
          )}
        >
          <ul className="flex items-center gap-5 xl:gap-7">
            <li>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 font-medium text-foreground transition hover:text-brand"
              >
                <LayoutGrid className="size-4" strokeWidth={1.75} aria-hidden />
                Shop all
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-muted-foreground transition hover:text-foreground"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href="/vendors"
                className="text-muted-foreground transition hover:text-foreground"
              >
                Featured makers
              </Link>
            </li>
            <li>
              <Link
                href="/products?collection=makers-edit"
                className="font-medium text-brand transition hover:text-brand-hover"
              >
                The Makers Edit
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
