export interface NavLink {
  label: string
  href: string
}

export const discoverLinks: NavLink[] = [
  { label: "New arrivals", href: "/products?sort=new" },
  { label: "Best sellers", href: "/products?sort=best-selling" },
  { label: "The Makers Edit", href: "/products?collection=makers-edit" },
  { label: "Featured makers", href: "/vendors" },
]

export const footerShopLinks: NavLink[] = [
  { label: "All products", href: "/products" },
  { label: "New arrivals", href: "/products?sort=new" },
  { label: "Best sellers", href: "/products?sort=best-selling" },
  { label: "The Makers Edit", href: "/products?collection=makers-edit" },
]

export const footerMakerLinks: NavLink[] = [
  { label: "Become a seller", href: "/sellers/apply" },
  { label: "Maker handbook", href: "/sellers/handbook" },
  { label: "Seller dashboard", href: "/sellers/dashboard" },
  { label: "Payouts & fees", href: "/sellers/payouts" },
]

export const footerSupportLinks: NavLink[] = [
  { label: "Help centre", href: "/support" },
  { label: "Shipping & returns", href: "/support/shipping" },
  { label: "Track your order", href: "/orders/track" },
  { label: "Contact us", href: "/support/contact" },
]

export const footerLegalLinks: NavLink[] = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
]

export const announcement = {
  left: "84 independent studios in 14 countries",
  center: "Complimentary shipping on orders over $75",
  right: { label: "Get 10% off your first order", href: "#newsletter" },
}
