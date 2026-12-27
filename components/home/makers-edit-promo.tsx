import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function MakersEditPromo() {
  return (
    <section id="makers-edit" className="scroll-mt-32 bg-background">
      <div className={cn(SHELL, "py-16 lg:py-24")}>
        <div className="grid overflow-hidden rounded-2xl bg-ink text-ink-foreground lg:grid-cols-2">
          <div className="relative min-h-64 lg:min-h-[500px]">
            <Image
              src="/images/promo/makers-edit.png"
              alt="Waxed canvas, a leather tool roll and a stoneware cup arranged on a maker's workbench"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16">
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-brand-soft uppercase">
              <span className="h-px w-7 bg-brand" aria-hidden />
              Limited time · Ends Sunday
            </p>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.06]">
              The Makers Edit — up to 30% off studio favorites.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-foreground/70">
              A seasonal selection marked down by the people who make them. Stoneware, canvas,
              brass and walnut while the workshop shelves last.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="bg-ink-foreground text-ink hover:bg-ink-foreground/90">
                <Link href="/products?collection=makers-edit">
                  Shop the edit
                  <ArrowRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-ink-foreground/25 bg-transparent text-ink-foreground hover:border-ink-foreground/50 hover:bg-ink-foreground/10 hover:text-ink-foreground"
              >
                <Link href="/vendors">Meet the makers</Link>
              </Button>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground/65">
              <span className="rounded-md border border-dashed border-ink-foreground/30 px-2.5 py-1 font-mono text-xs tracking-[0.12em] text-ink-foreground uppercase">
                MAKERS30
              </span>
              Use the code at checkout
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
