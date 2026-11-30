export default function PortfolioCollectionSkeleton() {
  return (
    <main aria-label="Loading portfolio collection" aria-busy="true" className="body-color min-h-screen px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto animate-pulse">
        <div className="h-5 w-36 rounded bg-skeleton" />
        <div className="mt-8 mb-8 space-y-3">
          <div className="h-10 w-64 rounded bg-skeleton" />
          <div className="h-4 w-80 max-w-full rounded bg-skeleton" />
        </div>
        <div className="mb-6 h-12 w-full max-w-2xl rounded-full bg-skeleton" />
        <div className="mb-8 flex gap-2 overflow-hidden">
          {[1, 2, 3, 4].map(item => <div key={item} className="h-10 w-24 shrink-0 rounded-full bg-skeleton" />)}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(item => (
            <div key={item} className="card-color2 overflow-hidden rounded-2xl border border-color">
              <div className="h-[190px] bg-skeleton" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 rounded bg-skeleton" />
                <div className="h-3 w-full rounded bg-skeleton" />
                <div className="h-3 w-4/5 rounded bg-skeleton" />
                <div className="flex gap-2 pt-1"><div className="h-6 w-16 rounded-full bg-skeleton" /><div className="h-6 w-20 rounded-full bg-skeleton" /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}