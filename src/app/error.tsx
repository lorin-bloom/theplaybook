"use client";
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <h1 className="font-serif text-3xl tracking-[-0.02em]">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted">{error.digest ? `Reference: ${error.digest}. ` : ""}Your saved work is safe. Try again, and if it persists check the server logs.</p>
      <button onClick={reset} className="mt-4 rounded-xl bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-teal-deep">Try again</button>
    </div>
  );
}
