import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="bg-surface">
      <div
        className={cn(
          SHELL,
          "grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20",
        )}
      >
        <div className="flex flex-col items-start lg:col-span-6">
          <p className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-brand uppercase">
            <span className="h-px w-8 bg-brand/70" aria-hidden />
            The Winter Edit · 2026
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl xl:text-[4.35rem]">
            Objects <span className="text-brand">worth keeping</span>, from makers worth knowing.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Eighty-four independent studios, one thoughtful marketplace. Small-batch audio,
            stoneware, furniture and workwear — made to be used for years, not seasons.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/products">
                Shop the edit
                <ArrowRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-foreground/15 bg-transparent hover:bg-background"
            >
              <Link href="/vendors">Meet the makers</Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex items-center gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-brand text-brand" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">4.9 average</span> from 12,400+ verified
              reviews
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-surface-strong lg:aspect-[5/6] lg:max-w-none">
            <Image
              src="/images/hero/hero-still-life.png"
              alt="Matte black headphones, a stoneware vase with a dried branch and a brass table lamp arranged on a travertine plinth"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <Link
            href="/products/aria-wireless-headphones"
            className="group absolute bottom-4 left-4 right-4 flex items-center gap-3.5 rounded-xl border border-border/70 bg-background/95 p-3 shadow-lg shadow-black/5 backdrop-blur-sm transition hover:border-brand/40 focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none sm:right-auto sm:bottom-6 sm:left-6 sm:w-[340px] lg:left-8"
          >
            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-surface">
              <Image
                src="/images/products/aria-headphones.png"
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                Northwind Audio
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-foreground">
                Aria Wireless Headphones
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">$249</p>
            </div>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-ink-foreground transition group-hover:bg-brand">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
