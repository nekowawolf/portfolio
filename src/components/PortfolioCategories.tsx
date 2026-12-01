'use client'

import { useEffect, useRef, useState } from "react"

interface PortfolioCategoriesProps {
  categories: string[]
  activeCategory: string
  onCategoryChange: (category: string) => void
  label: string
}

export default function PortfolioCategories({ categories, activeCategory, onCategoryChange, label }: PortfolioCategoriesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    const checkOverflow = () => {
      setHasMore(Math.ceil(element.scrollLeft + element.clientWidth) < element.scrollWidth - 1)
    }

    checkOverflow()
    element.addEventListener("scroll", checkOverflow, { passive: true })
    window.addEventListener("resize", checkOverflow)
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(checkOverflow) : undefined
    observer?.observe(element)

    return () => {
      element.removeEventListener("scroll", checkOverflow)
      window.removeEventListener("resize", checkOverflow)
      observer?.disconnect()
    }
  }, [categories])

  return (
    <div className="relative mb-8 w-full overflow-hidden">
      <div
        ref={scrollRef}
        aria-label={label}
        role="group"
        className="flex items-center gap-2 overflow-x-auto md:pb-3 max-md:[&::-webkit-scrollbar]:hidden max-md:[-ms-overflow-style:none] max-md:[scrollbar-width:none] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[rgba(var(--fill-color-rgb),0.3)] [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[rgba(var(--fill-color-rgb),0.5)]"
      >
        {categories.map(category => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            aria-pressed={activeCategory === category}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium leading-none transition-colors duration-200 cursor-pointer ${activeCategory === category
              ? "bg-blue-600 text-white"
              : "card-color text-fill-color/70 border border-color hover:!text-[var(--fill-color)] hover:!border-blue-600"
              }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 top-0 h-8 w-12 bg-gradient-to-l from-blue-600/20 to-transparent transition-opacity duration-200 ${hasMore ? "visible opacity-100" : "invisible opacity-0"}`}
      />
    </div>
  )
}