import type { Category, CategorySlug } from "@/types/catalog"

export const categories: Category[] = [
  {
    slug: "audio",
    name: "Audio & Tech",
    blurb: "Headphones, speakers and desk gear built to last.",
    image: "/images/categories/audio.png",
    imageAlt: "Matte black headphones and a walnut speaker on a plaster-backed desk",
    productCount: 128,
  },
  {
    slug: "home-living",
    name: "Home & Living",
    blurb: "Stoneware, linens and quiet objects for daily rituals.",
    image: "/images/categories/home-living.png",
    imageAlt: "Handmade speckled stoneware vases arranged on a linen-covered table",
    productCount: 214,
  },
  {
    slug: "furniture",
    name: "Furniture",
    blurb: "Solid timber pieces that age well with your home.",
    image: "/images/categories/furniture.png",
    imageAlt: "Walnut side table beside a linen lounge chair in a sunlit room",
    productCount: 76,
  },
  {
    slug: "lighting",
    name: "Lighting",
    blurb: "Warm, considered light for every corner.",
    image: "/images/categories/lighting.png",
    imageAlt: "Brass table lamp glowing on a dark walnut sideboard",
    productCount: 58,
  },
  {
    slug: "apparel",
    name: "Apparel",
    blurb: "Natural fibres, honest cuts, made in small runs.",
    image: "/images/categories/apparel.png",
    imageAlt: "Linen overshirt and waxed canvas jacket hanging on wooden hangers",
    productCount: 186,
  },
  {
    slug: "outdoors",
    name: "Outdoors",
    blurb: "Waxed canvas and weathered leather for open air.",
    image: "/images/categories/outdoors.png",
    imageAlt: "Waxed canvas daypack resting on a sandstone rock in morning light",
    productCount: 94,
  },
]

export function getCategory(slug: CategorySlug) {
  return categories.find((category) => category.slug === slug)
}
