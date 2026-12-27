"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, Menu } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { categories } from "@/data/categories"
import { discoverLinks } from "@/data/navigation"

const linkRow =
  "flex items-center justify-between border-b border-border/70 py-3.5 text-[15px] text-foreground transition hover:text-brand"

export function MobileNav() {
  const { wishlist } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="flex size-10 items-center justify-center rounded-lg text-foreground transition hover:bg-surface focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none lg:hidden"
        >
          <Menu className="size-5" strokeWidth={1.75} aria-hidden />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="gap-0 p-0 data-[side=left]:w-[86%] data-[side=left]:sm:max-w-sm"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="font-display text-xl font-semibold tracking-[-0.04em]">
            NexMart<span className="text-brand">.</span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Browse departments, discover links and account shortcuts.
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-5">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Departments
          </p>
          <ul className="mt-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <SheetClose asChild>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className={`${linkRow} font-medium`}
                  >
                    {category.name}
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Discover
          </p>
          <ul className="mt-2">
            <li>
              <SheetClose asChild>
                <Link href="/products" className={linkRow}>
                  Shop all products
                  <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </SheetClose>
            </li>
            {discoverLinks.map((link) => (
              <li key={link.label}>
                <SheetClose asChild>
                  <Link href={link.href} className={linkRow}>
                    {link.label}
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Account
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <SheetClose asChild>
              <Link
                href="/account"
                className="rounded-lg border border-border px-4 py-3 text-center text-sm font-medium transition hover:border-foreground/30"
              >
                Sign in
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                href="/account/orders"
                className="rounded-lg border border-border px-4 py-3 text-center text-sm font-medium transition hover:border-foreground/30"
              >
                My orders
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                href="/account/wishlist"
                className="col-span-2 rounded-lg border border-border px-4 py-3 text-center text-sm font-medium transition hover:border-foreground/30"
              >
                Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ""}
              </Link>
            </SheetClose>
          </div>
        </nav>

        <SheetFooter className="border-t border-border bg-surface px-5 py-4">
          <p className="text-sm text-muted-foreground">
            Need a hand?{" "}
            <a
              href="mailto:hello@nexmart.com"
              className="font-medium text-foreground underline underline-offset-4"
            >
              hello@nexmart.com
            </a>
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
