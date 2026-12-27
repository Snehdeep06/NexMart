import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BadgeCheck, MapPin, Star } from "lucide-react"
import { SectionHeading } from "@/components/home/section-heading"
import { vendors } from "@/data/vendors"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function FeaturedVendors() {
  return (
    <section id="makers" className="scroll-mt-32 bg-background">
      <div className={cn(SHELL, "py-16 lg:py-24")}>
        <SectionHeading
          eyebrow="Featured makers"
          title="Independent studios, hand-picked for you."
          description="Every seller on NexMart is vetted for craft, materials and service — so you can buy with confidence."
          action={{ label: "View all makers", href: "/vendors" }}
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {vendors.map((vendor) => (
            <li key={vendor.id}>
              <Link
                href={`/vendors/${vendor.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_18px_40px_-24px_rgba(27,25,22,0.35)] focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={vendor.image}
                    alt={vendor.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {vendor.name}
                    </h3>
                    <BadgeCheck
                      role="img"
                      aria-label="Verified maker"
                      className="size-[18px] shrink-0 text-brand"
                    />
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" aria-hidden />
                    {vendor.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {vendor.story}
                  </p>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-border pt-3.5">
                      <p className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-medium text-foreground">
                          <Star className="size-3.5 fill-brand text-brand" aria-hidden />
                          {vendor.rating.toFixed(1)}
                        </span>
                        <span aria-hidden>·</span>
                        <span>{vendor.productCount} products</span>
                      </p>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
