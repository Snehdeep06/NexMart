import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-surface px-5 py-20">
      <div className="flex max-w-md flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-brand uppercase">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-balance">
          This aisle is still being stocked.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          We couldn&apos;t find that page. Listings, product pages and checkout are on their way to
          the marketplace.
        </p>
        <Button asChild size="lg" className="mt-7">
          <Link href="/">
            <ArrowLeft data-icon="inline-start" />
            Back to home
          </Link>
        </Button>
      </div>
    </div>
  )
}
