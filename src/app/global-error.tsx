"use client";

import { useEffect } from "react";
import { logError } from "../lib/error-tracking";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    logError(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-full flex-col items-center justify-center gap-5 bg-background px-6 text-center text-foreground">
        <main className="flex max-w-md flex-col items-center gap-5">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className="text-foreground/80">
            An unexpected error occurred. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
