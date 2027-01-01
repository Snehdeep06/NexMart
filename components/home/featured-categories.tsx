import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/home/section-heading"
import { categories } from "@/data/categories"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function FeaturedCategories() {
  return (
    <section id="categories" className="scroll-mt-32 bg-background">
      <div className={cn(SHELL, "py-16 lg:py-24")}>
        <SectionHeading
          eyebrow="Shop by department"
          title="Six departments, one considered edit."
          description="From studio-tuned audio to hand-thrown stoneware — explore the corners of the marketplace our editors keep coming back to."
          action={{ label: "Browse all products", href: "/products" }}
        />

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-x-5">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products?category=${category.slug}`}
                className="group flex flex-col focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none rounded-xl"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {category.productCount} products
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground transition group-hover:text-brand"
                    aria-hidden
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
