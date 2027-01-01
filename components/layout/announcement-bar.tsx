import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { announcement } from "@/data/navigation"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-ink-foreground">
      <div className={cn(SHELL, "flex h-9 items-center justify-center md:grid md:grid-cols-3")}>
        <p className="hidden text-xs tracking-wide text-ink-foreground/60 md:block">{announcement.left}</p>
        <p className="text-center text-xs font-medium tracking-wide">{announcement.center}</p>
        <Link
          href={announcement.right.href}
          className="group hidden items-center justify-self-end gap-1.5 text-xs text-ink-foreground/80 transition hover:text-ink-foreground md:inline-flex"
        >
          {announcement.right.label}
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>
    </div>
  )
}
