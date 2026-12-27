export type CategorySlug = "audio" | "home-living" | "furniture" | "lighting" | "apparel" | "outdoors"

export interface Category {
  slug: CategorySlug
  name: string
  blurb: string
  image: string
  imageAlt: string
  productCount: number
}

export interface Vendor {
  id: string
  slug: string
  name: string
  location: string
  specialty: string
  story: string
  image: string
  imageAlt: string
  rating: number
  reviewCount: number
  productCount: number
  since: number
}

export type ProductBadge = "New" | "Handmade" | "Editor's pick" | "Bestseller"

export interface Product {
  id: string
  slug: string
  name: string
  category: CategorySlug
  vendorId: string
  price: number
  compareAtPrice?: number
  rating: number
  reviewCount: number
  image: string
  imageAlt: string
  badge?: ProductBadge
  summary: string
  inStock: boolean
  isTrending?: boolean
  isBestSeller?: boolean
  bestSellerRank?: number
  soldThisMonth?: number
}
