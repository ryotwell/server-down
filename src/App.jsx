import { useState } from 'react'

function formatUtcTimestamp(date) {
  return date.toISOString().slice(0, 16).replace('T', ' ') + ' UTC'
}

export default function App() {
  const [checkedAt, setCheckedAt] = useState(() => new Date())
  const [copied, setCopied] = useState(false)
  const timestamp = formatUtcTimestamp(checkedAt)

  function handleRetry() {
    setCheckedAt(new Date())
    window.location.reload()
  }

  async function handleCopy() {
    const notice = `Server unavailable (HTTP 503). Last checked: ${timestamp}. Please try again shortly.`
    try {
      await navigator.clipboard.writeText(notice)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable outside HTTPS or localhost.
      setCopied(false)
    }
  }

  return (
    <div className="min-h-dvh flex flex-col bg-paper text-ink">
      <header className="bg-ink text-paper border-b-2 border-ink">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <span className="font-extrabold text-base leading-none">Service notice</span>
          <span className="font-medium text-sm text-ink-muted leading-none">HTTP 503</span>
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div className="w-full max-w-5xl mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <section className="md:col-span-7 flex flex-col gap-6 min-w-0">
              <h1 className="text-5xl sm:text-6xl md:text-[4.5rem] text-ink">
                Server is down.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink-2 max-w-[42ch]">
                The server is temporarily unavailable. We are working to restore access shortly.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="btn-wayfind cursor-pointer h-12 px-6 bg-accent text-accent-ink border-2 border-accent font-extrabold text-sm leading-none hover:bg-accent-hover hover:border-accent-hover"
                >
                  Try again
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-wayfind cursor-pointer h-12 px-6 bg-transparent text-ink border-2 border-ink font-extrabold text-sm leading-none hover:bg-ink hover:text-paper"
                >
                  {copied ? 'Notice copied' : 'Copy notice'}
                </button>
              </div>
            </section>

            <aside
              aria-label="Outage details"
              className="md:col-span-5 border-2 border-ink bg-ink text-paper"
            >
              <div className="p-6 sm:p-8 border-b border-ink-rule">
                <p className="text-sm font-medium text-ink-muted">Status code</p>
                <p className="mt-2 text-6xl sm:text-7xl font-extrabold leading-none tracking-[-0.03em] text-accent-2">
                  503
                </p>
              </div>

              <dl className="divide-y divide-ink-rule">
                <div className="px-6 sm:px-8 py-4 flex items-baseline justify-between gap-4">
                  <dt className="text-sm font-medium text-ink-muted">State</dt>
                  <dd className="text-sm font-extrabold text-paper text-right">Unavailable</dd>
                </div>
                <div className="px-6 sm:px-8 py-4 flex items-baseline justify-between gap-4">
                  <dt className="text-sm font-medium text-ink-muted">Checked</dt>
                  <dd className="text-sm font-medium text-paper text-right">{timestamp}</dd>
                </div>
              </dl>

              <div className="bg-accent-2 text-ink px-6 sm:px-8 py-5 border-t-2 border-ink">
                <h2 className="text-lg font-extrabold leading-tight">What to do</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  Wait a few minutes, then reload this page to check again.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <footer className="border-t-2 border-ink bg-paper-2">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted">
          <span>Temporary service interruption</span>
          <span>Thank you for your patience</span>
        </div>
      </footer>
    </div>
  )
}
