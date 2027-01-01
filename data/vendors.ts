import type { Vendor } from "@/types/catalog"

export const vendors: Vendor[] = [
  {
    id: "northwind-audio",
    slug: "northwind-audio",
    name: "Northwind Audio",
    location: "Portland, Oregon",
    specialty: "Audio & Tech",
    story: "Small-batch headphones and speakers, tuned by hand in a converted print shop.",
    image: "/images/vendors/northwind-audio.png",
    imageAlt: "Headphones and speaker prototypes on the workbench of Northwind Audio",
    rating: 4.9,
    reviewCount: 1840,
    productCount: 24,
    since: 2016,
  },
  {
    id: "sora-studio",
    slug: "sora-studio",
    name: "Sora Studio",
    location: "Kyoto, Japan",
    specialty: "Ceramics",
    story: "A family kiln making speckled stoneware in calm, usable forms.",
    image: "/images/vendors/sora-studio.png",
    imageAlt: "Shelves of drying stoneware pots inside the Sora Studio ceramics workshop",
    rating: 4.8,
    reviewCount: 1265,
    productCount: 38,
    since: 2012,
  },
  {
    id: "atelier-lumen",
    slug: "atelier-lumen",
    name: "Atelier Lumen",
    location: "Copenhagen, Denmark",
    specialty: "Lighting & Furniture",
    story: "Brass, oak and walnut designs made to be repaired, never replaced.",
    image: "/images/vendors/atelier-lumen.png",
    imageAlt: "Lamp prototypes and walnut offcuts on the bench at Atelier Lumen",
    rating: 4.8,
    reviewCount: 940,
    productCount: 31,
    since: 2014,
  },
  {
    id: "field-forge",
    slug: "field-forge",
    name: "Field & Forge",
    location: "Austin, Texas",
    specialty: "Leather & Canvas",
    story: "Waxed canvas packs and workwear built for a decade of daily use.",
    image: "/images/vendors/field-forge.png",
    imageAlt: "Waxed canvas rolls, leather tools and brass hardware on a workshop bench",
    rating: 4.9,
    reviewCount: 2210,
    productCount: 42,
    since: 2018,
  },
]

export function getVendorById(id: string) {
  return vendors.find((vendor) => vendor.id === id)
}
