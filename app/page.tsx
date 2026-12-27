import { BestSellers } from "@/components/home/best-sellers"
import { FeaturedCategories } from "@/components/home/featured-categories"
import { FeaturedVendors } from "@/components/home/featured-vendors"
import { Hero } from "@/components/home/hero"
import { MakersEditPromo } from "@/components/home/makers-edit-promo"
import { NewsletterSignup } from "@/components/home/newsletter-signup"
import { TrendingProducts } from "@/components/home/trending-products"
import { ValueProps } from "@/components/home/value-props"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <FeaturedCategories />
      <TrendingProducts />
      <MakersEditPromo />
      <BestSellers />
      <FeaturedVendors />
      <NewsletterSignup />
    </>
  )
}
