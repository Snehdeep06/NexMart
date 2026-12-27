import { SectionHeading } from "@/components/home/section-heading"
import { ProductCard } from "@/components/product/product-card"
import { getTrendingProducts } from "@/data/products"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function TrendingProducts() {
  const products = getTrendingProducts()

  return (
    <section id="trending" className="scroll-mt-32 bg-surface">
      <div className={cn(SHELL, "py-16 lg:py-24")}>
        <SectionHeading
          eyebrow="Trending now"
          title={"What everyone's adding to their bag this week."}
          action={{ label: "Shop all products", href: "/products" }}
        />

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  )
}
