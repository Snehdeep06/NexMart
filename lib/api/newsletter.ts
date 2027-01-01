export interface NewsletterResult {
  ok: boolean
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Data-access seam for the newsletter. Swap the body for a POST to the
 * subscription endpoint once the backend is wired up.
 */
export async function subscribeToNewsletter(email: string): Promise<NewsletterResult> {
  const trimmed = email.trim().toLowerCase()

  if (!EMAIL_PATTERN.test(trimmed)) {
    return { ok: false, message: "Enter a valid email address, like you@studio.com." }
  }

  return { ok: true, message: "You're on the list — the next edit lands this Sunday." }
}
