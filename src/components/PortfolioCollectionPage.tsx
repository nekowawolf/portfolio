'use client'

import Link from "next/link"
import { useMemo, useState } from "react"
import { FiArrowLeft, FiSearch, FiX } from "react-icons/fi"
import Fuse from "fuse.js"
import { usePortfolio } from "@/hooks/usePortfolio"
import { Design, Project } from "@/types/portfolio"
import CollectionTotal from "@/components/CollectionTotal"
import Pagination2 from "@/components/Pagination2"
import PortfolioEmptyState from "@/components/PortfolioEmptyState"
import PortfolioCategories from "@/components/PortfolioCategories"
import PortfolioCollectionSkeleton from "@/components/skeletons/PortfolioCollectionSkeleton"

type CollectionType = "projects" | "designs"
type CollectionItem = Project | Design

const ITEMS_PER_PAGE = 6

const collectionConfig = {
  projects: {
    heading: "Projects",
    description: "Browse my projects and filter them by category.",
    placeholder: "Search projects...",
    detailPath: "/projects",
    categories: ["Web & Platform", "Web3", "All", "Mobile App", "Game", "Tools & Interactive"],
  },
  designs: {
    heading: "Designs",
    description: "Browse my design work and filter it by category.",
    placeholder: "Search designs...",
    detailPath: "/designs",
    categories: ["UI/UX", "Web Design", "All", "Branding", "Graphic Design / Illustration"],
  },
} satisfies Record<CollectionType, {
  heading: string
  description: string
  placeholder: string
  detailPath: string
  categories: string[]
}>

export default function PortfolioCollectionPage({ type }: { type: CollectionType }) {
  const { data, loading, error } = usePortfolio()
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const config = collectionConfig[type]
  const items: CollectionItem[] = data?.[type] ?? []

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return items.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category?.trim() === activeCategory
      const tags = "stack" in item ? item.stack ?? [] : "tools" in item ? item.tools ?? [] : []
      const searchableText = [item.title, item.description, item.category, ...tags].join(" ").toLowerCase()
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [activeCategory, items, query])

  const suggestion = useMemo(() => {
    const searchQuery = query.trim()
    const suggestionItems = items.filter(item =>
      activeCategory === "All" || item.category?.trim() === activeCategory
    )
    if (!searchQuery || filteredItems.length > 0 || suggestionItems.length === 0) return null

    const fuse = new Fuse(suggestionItems, {
      keys: ["title"],
      threshold: 0.4,
    })
    const bestMatch = fuse.search(searchQuery, { limit: 1 })[0]?.item.title

    return bestMatch && bestMatch.toLowerCase() !== searchQuery.toLowerCase()
      ? bestMatch
      : null
  }, [activeCategory, filteredItems.length, items, query])

  if (loading) return <PortfolioCollectionSkeleton />

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE)
  const page = Math.min(currentPage, Math.max(totalPages, 1))
  const pageItems = filteredItems.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const handleSearchChange = (value: string) => {
    setQuery(value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="body-color min-h-screen px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/" className="back-control mb-6 w-fit">
          <FiArrowLeft aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="mt-6 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl md:text-4xl font-extrabold text-fill-color">{config.heading}</h1>
            <CollectionTotal count={items.length} title={`Total ${type} in this portfolio`} />
          </div>
          <p className="text-fill-color/70 mt-3">{config.description}</p>
        </div>

        <div className="search-container relative w-full max-w-2xl mb-6">
          <label htmlFor={`${type}-search`} className="sr-only">Search {type}</label>
          <FiSearch aria-hidden="true" className="search-icon absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-fill-color/60 pointer-events-none" />
          <input
            id={`${type}-search`}
            type="text"
            value={query}
            onChange={event => handleSearchChange(event.target.value)}
            placeholder={config.placeholder}
            className="w-full h-12 pl-12 pr-12 rounded-full card-color border border-color text-fill-color placeholder:text-fill-color/50 custom-search-focus"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity text-fill-color cursor-pointer"
              aria-label="Clear search"
            >
              <FiX className="w-5 h-5" />
            </button>
          )}
          <div className="absolute left-0 top-full pt-1 pl-5 w-full text-left z-10 pointer-events-none">
            <div
              role="status"
              className={`text-xs text-fill-color/70 transition-opacity duration-300 pointer-events-auto ${suggestion ? "opacity-100 visible" : "opacity-0 invisible"}`}
            >
              Did you mean:{" "}
              <button
                type="button"
                disabled={!suggestion}
                title={suggestion ?? undefined}
                onClick={() => suggestion && handleSearchChange(suggestion)}
                className="font-semibold text-blue-500 hover:underline cursor-pointer"
              >
                {suggestion}
              </button>
              ?
            </div>
          </div>
        </div>

        <PortfolioCategories
          categories={config.categories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          label={`${config.heading} categories`}
        />

        {error && (
          <p role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            Could not load portfolio items. Please try again later.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pageItems.length > 0 ? pageItems.map(item => {
            const tags: string[] = "stack" in item ? item.stack ?? [] : "tools" in item ? item.tools ?? [] : []
            return (
              <Link
                href={`${config.detailPath}/${item._id}`}
                key={item._id}
                className="card-color2 rounded-2xl overflow-hidden border border-color group hover:!border-blue-600 transition-all duration-300 flex h-full flex-col"
              >
                <div className="h-[190px] relative overflow-hidden">
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="min-h-[28px] text-fill-color font-bold text-lg line-clamp-1">{item.title}</h2>
                  <p className="mt-1 min-h-[40px] text-fill-color/60 text-sm line-clamp-2">{item.description}</p>
                  <div className="mt-auto min-h-[24px] pt-3 flex flex-wrap gap-2">
                    {tags.slice(0, 4).map((tag, index) => (
                      <span key={`${tag}-${index}`} className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <span className="relative top-px">{tag}</span>
                      </span>
                    ))}
                    {tags.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full border border-color text-fill-color/70">
                        <span className="relative top-px">+{tags.length - 4}</span>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            )
          }) : (
            <PortfolioEmptyState collection={type} query={query} category={activeCategory} />
          )}
        </div>

        {pageItems.length > 0 && totalPages > 1 && (
          <Pagination2
            currentPage={page}
            itemsPerPage={ITEMS_PER_PAGE}
            totalItems={filteredItems.length}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </main>
  )
}