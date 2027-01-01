"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { subscribeToNewsletter } from "@/lib/api/newsletter"
import { SHELL } from "@/lib/layout"
import { cn } from "@/lib/utils"

type Status = "idle" | "submitting" | "success" | "error"

export function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    const result = await subscribeToNewsletter(email)
    setMessage(result.message)
    setStatus(result.ok ? "success" : "error")
    if (result.ok) setEmail("")
  }

  return (
    <section id="newsletter" className="scroll-mt-32 bg-background">
      <div className={cn(SHELL, "pb-16 lg:pb-24")}>
        <div className="grid items-center gap-8 rounded-2xl bg-surface p-8 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-14">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-brand uppercase">
              <span className="h-px w-7 bg-brand/70" aria-hidden />
              The Sunday Edit
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              One thoughtful email a week. Never more.
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
              New arrivals, maker stories and early access to limited drops — plus 10% off your
              first order.
            </p>
          </div>

          <div>
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 rounded-xl border border-border bg-background p-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">You&apos;re subscribed</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{message}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (status === "error") setStatus("idle")
                    }}
                    placeholder="you@studio.com"
                    aria-invalid={status === "error"}
                    aria-describedby={status === "error" ? "newsletter-error" : "newsletter-note"}
                    className="h-12 w-full flex-1 rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-foreground/25 focus:ring-2 focus:ring-brand/15 aria-invalid:border-destructive aria-invalid:ring-destructive/15"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting"}
                    className="shrink-0"
                  >
                    {status === "submitting" ? "Subscribing…" : "Subscribe"}
                    {status !== "submitting" && <ArrowRight data-icon="inline-end" aria-hidden />}
                  </Button>
                </div>
                {status === "error" ? (
                  <p id="newsletter-error" role="alert" className="text-sm text-destructive">
                    {message}
                  </p>
                ) : (
                  <p id="newsletter-note" className="text-sm text-muted-foreground">
                    No spam, no daily nudges. Unsubscribe whenever you like.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
