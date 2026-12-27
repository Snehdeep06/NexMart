import Link from "next/link"
import { categories } from "@/data/categories"
import {
  footerLegalLinks,
  footerMakerLinks,
  footerShopLinks,
  footerSupportLinks,
  type NavLink,
} from "@/data/navigation"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title} className="lg:col-span-2">
      <h2 className="text-xs font-medium tracking-[0.18em] text-ink-foreground/50 uppercase">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-3 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-ink-foreground/80 transition hover:text-ink-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  const departmentLinks: NavLink[] = categories.map((category) => ({
    label: category.name,
    href: `/products?category=${category.slug}`,
  }))

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className={cn(SHELL, "py-14 lg:py-16")}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Link
              href="/"
              className="font-display text-2xl leading-none font-semibold tracking-[-0.045em] text-ink-foreground"
            >
              NexMart<span className="text-brand">.</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-foreground/65">
              A curated marketplace for small-batch goods from 84 independent studios in 14
              countries.
            </p>
            <p className="text-sm text-ink-foreground/65">
              Questions?{" "}
              <a
                href="mailto:hello@nexmart.com"
                className="font-medium text-ink-foreground underline underline-offset-4 transition hover:text-brand-soft"
              >
                hello@nexmart.com
              </a>
            </p>
          </div>

          <FooterColumn title="Departments" links={departmentLinks} />
          <FooterColumn title="Shop" links={footerShopLinks} />
          <FooterColumn title="Makers" links={footerMakerLinks} />
          <FooterColumn title="Support" links={footerSupportLinks} />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NexMart Marketplace. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLegalLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-ink-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="hidden lg:block">Prices in USD</p>
        </div>
      </div>
    </footer>
  )
}
