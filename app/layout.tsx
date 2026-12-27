import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Inter } from "next/font/google"
import { AnnouncementBar } from "@/components/layout/announcement-bar"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { StoreProvider } from "@/components/providers/store-provider"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
})

const title = "NexMart — Objects worth keeping, from makers worth knowing"
const description =
  "NexMart is a curated multi-vendor marketplace for small-batch audio, stoneware, furniture, workwear and outdoor gear from 84 independent studios."

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · NexMart",
  },
  description,
  keywords: [
    "multi-vendor marketplace",
    "independent makers",
    "small-batch design",
    "home goods",
    "NexMart",
  ],
  openGraph: {
    title,
    description,
    siteName: "NexMart",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export const viewport: Viewport = {
  themeColor: "#f6f2ea",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(inter.variable, instrumentSans.variable, "bg-background")}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <StoreProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <Toaster theme="light" position="bottom-right" />
        </StoreProvider>
      </body>
    </html>
  )
}
