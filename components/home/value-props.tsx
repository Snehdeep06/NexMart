import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

const items = [
  { icon: Truck, title: "Complimentary shipping", detail: "Free on orders over $75" },
  { icon: RotateCcw, title: "30-day returns", detail: "Simple, no-questions exchanges" },
  { icon: BadgeCheck, title: "Verified makers", detail: "Every studio is vetted by us" },
  { icon: ShieldCheck, title: "Secure checkout", detail: "Encrypted payments, buyer protection" },
]

export function ValueProps() {
  return (
    <section aria-label="Why shop with NexMart" className="border-b border-border bg-background">
      <div
        className={cn(
          SHELL,
          "grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8",
        )}
      >
        {items.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-start gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface text-foreground">
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">{title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
