"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useStore } from "@/components/providers/store-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { FREE_SHIPPING_THRESHOLD, MAX_LINE_QUANTITY } from "@/lib/constants"
import { formatPrice } from "@/lib/format"

const stepperButton =
  "flex size-8 items-center justify-center text-foreground/80 transition hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"

export function CartDrawer() {
  const { cartItems, cartCount, subtotal, cartOpen, setCartOpen, setQuantity, removeItem } =
    useStore()

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="font-display text-lg font-semibold tracking-[-0.02em]">
            Your bag
            {cartCount > 0 && (
              <span className="ml-1.5 font-sans text-sm font-normal text-muted-foreground">
                ({cartCount} {cartCount === 1 ? "item" : "items"})
              </span>
            )}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review the items in your shopping bag, adjust quantities and see your subtotal.
          </SheetDescription>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-surface text-foreground">
              <ShoppingBag className="size-6" strokeWidth={1.5} aria-hidden />
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                Your bag is empty
              </p>
              <p className="mx-auto max-w-[26ch] text-sm leading-relaxed text-muted-foreground">
                Pieces you add from independent makers will show up here.
              </p>
            </div>
            <SheetClose asChild>
              <Button asChild className="mt-2 px-5">
                <Link href="/#trending">Start shopping</Link>
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="border-b border-border bg-surface px-5 py-4">
              <p className="text-sm text-foreground">
                {remaining > 0 ? (
                  <>
                    Add <span className="font-semibold">{formatPrice(remaining)}</span> more for
                    complimentary shipping
                  </>
                ) : (
                  <>You&apos;ve unlocked complimentary shipping</>
                )}
              </p>
              <div
                role="progressbar"
                aria-label="Progress toward complimentary shipping"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-strong"
              >
                <div
                  className="h-full rounded-full bg-brand transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {cartItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{product.name}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {formatPrice(product.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-surface hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                      <div className="flex items-center rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          aria-label={
                            quantity === 1
                              ? `Remove ${product.name} from bag`
                              : `Decrease quantity of ${product.name}`
                          }
                          className={`${stepperButton} rounded-l-lg`}
                        >
                          <Minus className="size-3.5" aria-hidden />
                        </button>
                        <span
                          aria-label={`Quantity: ${quantity}`}
                          className="w-7 text-center text-sm font-medium tabular-nums"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          disabled={quantity >= MAX_LINE_QUANTITY}
                          aria-label={`Increase quantity of ${product.name}`}
                          className={`${stepperButton} rounded-r-lg`}
                        >
                          <Plus className="size-3.5" aria-hidden />
                        </button>
                      </div>
                      <p className="text-sm font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <SheetFooter className="mt-0 gap-3 border-t border-border px-5 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-xl font-semibold tracking-[-0.02em] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Shipping and taxes are calculated at checkout. Every order ships directly from the
                maker.
              </p>
              <Button asChild className="h-12 w-full rounded-lg text-[15px]">
                <Link href="/checkout">Continue to checkout</Link>
              </Button>
              <SheetClose asChild>
                <Link
                  href="/cart"
                  className="text-center text-sm font-medium text-foreground underline underline-offset-4 transition hover:text-brand"
                >
                  View full bag
                </Link>
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
