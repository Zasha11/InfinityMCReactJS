export function ServiceCategoryLoading() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      aria-busy="true"
      className="flex-1 bg-[#fffdf9] text-[#38251b]"
    >
      <p role="status" className="sr-only">
        Loading page…
      </p>
      <section
        aria-hidden="true"
        className="border-b border-gold-border bg-gold-soft"
      >
        <div className="mx-auto max-w-360 animate-pulse px-6 py-12 motion-reduce:animate-none sm:px-12 sm:py-16">
          <div className="mb-10 h-4 w-56 max-w-full rounded bg-gold/15" />
          <div className="mb-6 size-10 rounded bg-gold/15" />
          <div className="mb-4 h-4 w-28 rounded bg-gold/15" />
          <div className="h-12 w-3/4 max-w-180 rounded bg-gold/15 sm:h-15" />
          <div className="mt-5 h-8 w-4/5 max-w-180 rounded bg-gold/10" />
        </div>
      </section>
      <section
        aria-hidden="true"
        className="mx-auto max-w-360 animate-pulse px-6 py-12 motion-reduce:animate-none sm:px-12 sm:py-16"
      >
        <div className="h-9 w-64 max-w-full rounded bg-gold/15" />
        <div className="mt-4 h-7 w-4/5 max-w-180 rounded bg-gold/10" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white p-7"
            >
              <div className="mb-5 h-4 w-6 rounded bg-gold/15" />
              <div className="h-8 w-3/4 rounded bg-gold/15" />
              <div className="mt-6 h-5 w-28 rounded bg-gold/10" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
