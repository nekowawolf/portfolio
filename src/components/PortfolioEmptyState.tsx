import Image from "next/image"

interface PortfolioEmptyStateProps {
  collection: "projects" | "designs" | "certificates"
  query: string
  category: string
}

export default function PortfolioEmptyState({ collection, query, category }: PortfolioEmptyStateProps) {
  const hasFilter = Boolean(query.trim()) || category !== "All"

  return (
    <div className="col-span-full w-full py-6 text-center">
      <Image
        src="https://cdn.nekowawolf.xyz/image/2026/1792948687_nwwonee_search.webp"
        alt="No matching portfolio items"
        width={192}
        height={192}
        unoptimized
        className="mx-auto h-40 w-40 md:h-48 md:w-48 object-contain"
      />
      <p className="mt-3 text-fill-color/70">
        {hasFilter
          ? `No ${collection} found${query.trim() ? ` for “${query.trim()}”` : ""}${category !== "All" ? ` in “${category}”` : ""}.`
          : `No ${collection} available yet.`}
      </p>
      {hasFilter && (
        <p className="mt-1 text-sm text-fill-color/50">
          {collection === "certificates" ? "Try another search." : "Try another search or choose a different category."}
        </p>
      )}
    </div>
  )
}