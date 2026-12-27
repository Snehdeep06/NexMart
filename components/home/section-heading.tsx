import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  action?: { label: string; href: string }
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-brand uppercase">
          <span className="h-px w-7 bg-brand/70" aria-hidden />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.05]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1.5 self-start border-b border-foreground/25 pb-1 text-sm font-medium transition hover:border-brand hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none md:self-auto"
        >
          {action.label}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  )
}
