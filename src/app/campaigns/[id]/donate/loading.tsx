export default function Loading() {
  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <section className="w-full px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-2xl animate-pulse">
          <div className="h-4 w-40 rounded bg-foreground/10" />
          <div className="mt-3 h-8 w-32 rounded bg-foreground/10" />
          <div className="mt-3 h-4 w-48 rounded bg-foreground/10" />
          <div className="mt-8 h-10 w-full rounded bg-foreground/10" />
          <div className="mt-6 h-10 w-32 rounded bg-foreground/10" />
        </div>
      </section>
    </main>
  );
}
