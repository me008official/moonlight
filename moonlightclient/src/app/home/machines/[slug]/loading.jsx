export default function LoadingProductPage() {
  return (
    <main
      className="mx-auto w-full max-w-[1200px] animate-pulse space-y-8 p-4"
      aria-busy="true"
      aria-label="Loading product"
    >
      <div className="h-4 w-48 rounded bg-slate-200" />
      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl bg-slate-200" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="aspect-square rounded-lg bg-slate-200" />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="h-5 w-32 rounded bg-slate-200" />
          <div className="h-10 w-3/4 rounded bg-slate-200" />
          <div className="h-6 w-1/3 rounded bg-slate-200" />
          <div className="h-8 w-1/2 rounded bg-slate-200" />
          <div className="h-24 rounded bg-slate-200" />
          <div className="h-12 rounded-lg bg-slate-200" />
        </div>
      </section>
    </main>
  );
}
