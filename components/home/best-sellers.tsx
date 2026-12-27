import { SectionHeading } from "@/components/home/section-heading"
import { RankedProductRow } from "@/components/product/ranked-product-row"
import { getBestSellerProducts } from "@/data/products"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function BestSellers() {
  const products = getBestSellerProducts()

  return (
    <section id="best-sellers" className="scroll-mt-32 bg-surface">
      <div className={cn(SHELL, "py-16 lg:py-24")}>
        <SectionHeading
          eyebrow="Best sellers"
          title={"The pieces our community can't stop reordering."}
          description="Ranked by verified purchases over the last 30 days."
          action={{ label: "See the top 50", href: "/products?sort=best-selling" }}
        />

        <div className="mt-10 grid gap-x-12 border-t border-border lg:mt-12 lg:grid-cols-2">
          {products.map((product) => (
            <RankedProductRow
              key={product.id}
              product={product}
              rank={product.bestSellerRank ?? 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
