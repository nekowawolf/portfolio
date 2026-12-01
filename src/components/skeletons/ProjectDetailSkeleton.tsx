import { FiArrowLeft } from "react-icons/fi"

type Props = {
  variant?: "project" | "design"
}

export default function ProjectDetailSkeleton({ variant = "project" }: Props) {
  const badgeWidths = ["w-16", "w-20", "w-24"]
  const detailSections = [1, 2]

  return (
    <main aria-label={`Loading ${variant} details`} aria-busy="true" className="body-color min-h-screen px-4 py-8 md:px-6 lg:px-8">
      <div aria-hidden="true" className="max-w-4xl mx-auto space-y-8 animate-pulse motion-reduce:animate-none">
        {/* Header Skeleton */}
        <div className="space-y-6">
          <div className="back-control pointer-events-none">
            <FiArrowLeft aria-hidden="true" />
            <span>Back to Portfolio</span>
          </div>

          <div className="space-y-4">
            <div className="flex h-8 items-center md:h-10">
              <div className="w-2/3 h-6 md:h-9 rounded-lg bg-skeleton" />
            </div>
            <div className="space-y-2 py-1 md:max-w-xl">
              <div className="w-full h-4 rounded-md bg-skeleton" />
              <div className="w-full h-4 rounded-md bg-skeleton" />
              <div className="w-3/4 h-4 rounded-md bg-skeleton" />
            </div>

            <div className="flex items-center gap-1.5 md:gap-2">
              {badgeWidths.map((width, index) => (
                <div key={index} className={`${width} shrink-0 h-[23px] md:h-[30px] rounded-full bg-skeleton border border-blue-500/20`} />
              ))}
            </div>

            <div className="flex items-center gap-4 pt-1 md:pt-2">
              <div className="w-5 h-5 rounded-full bg-skeleton" />
              <div className="w-5 h-5 rounded-full bg-skeleton" />
            </div>
          </div>
        </div>

        {/* Preview Section Skeleton */}
        <div className="space-y-4">
          <div className="flex h-7 items-center border-l-4 border-blue-500 pl-3">
            <div className="w-20 h-5 rounded-md bg-skeleton" />
          </div>
          <div className="card-color rounded-2xl p-6 border border-color space-y-4">
            <div className="flex gap-4 overflow-hidden pb-4">
              {[1, 2].map((item) => (
                <div key={item} className="flex-shrink-0 w-[85vw] md:w-[600px] aspect-video rounded-xl border border-color bg-skeleton" />
              ))}
            </div>

            <div className="flex h-7 items-center">
              <div className="w-48 h-5 rounded-md bg-skeleton" />
            </div>
            <div className="space-y-2 py-1">
              <div className="w-full h-4 rounded-md bg-skeleton" />
              <div className="w-full h-4 rounded-md bg-skeleton" />
              <div className="w-4/5 h-4 rounded-md bg-skeleton" />
            </div>
          </div>
        </div>

        {/* Detail Sections Skeleton */}
        <div className="grid grid-cols-1 gap-8">
          {detailSections.map((section) => (
            <div key={section} className="space-y-4">
              <div className="flex h-7 items-center border-l-4 border-blue-500 pl-3">
                <div className="w-32 h-5 rounded-md bg-skeleton" />
              </div>
              <div className="card-color rounded-2xl p-6 border border-color space-y-4">
                <div className="w-full aspect-video rounded-xl bg-skeleton" />
                <div className="space-y-3 py-1">
                  <div className="w-full h-4 rounded-md bg-skeleton" />
                  <div className="w-full h-4 rounded-md bg-skeleton" />
                  <div className="w-3/4 h-4 rounded-md bg-skeleton" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}