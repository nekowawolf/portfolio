'use client'

import { FiChevronLeft, FiChevronRight, FiMoreHorizontal } from "react-icons/fi"

interface Pagination2Props {
  currentPage: number
  itemsPerPage: number
  totalItems: number
  onPageChange: (page: number) => void
}

export default function Pagination2({ currentPage, itemsPerPage, totalItems, onPageChange }: Pagination2Props) {
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  if (totalPages <= 1) return null

  const pages: (number | "...")[] = []
  const left = currentPage - 1
  const right = currentPage + 1
  let previous: number | undefined

  for (let page = 1; page <= totalPages; page++) {
    if (page === 1 || page === totalPages || (page >= left && page <= right)) {
      if (previous !== undefined && page - previous > 1) pages.push("...")
      pages.push(page)
      previous = page
    }
  }

  const buttonClass = "inline-flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium sm:px-3 sm:py-2 sm:text-sm cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
  const inactiveClass = "text-fill-color/60 hover:bg-[rgba(var(--fill-color-rgb),0.1)] hover:text-fill-color"

  return (
    <nav aria-label="Pagination" className="mt-12 flex w-full justify-center">
      <ul className="flex flex-wrap items-center justify-center gap-1">
        <li>
          <button type="button" aria-label="Go to previous page" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)} className={`${buttonClass} ${inactiveClass}`}>
            <FiChevronLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Previous</span>
          </button>
        </li>
        {pages.map((page, index) => (
          <li key={`${page}-${index}`}>
            {page === "..." ? (
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center text-fill-color/50"><FiMoreHorizontal className="h-4 w-4" /></span>
            ) : (
              <button
                type="button"
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                onClick={() => onPageChange(page)}
                className={`${buttonClass} min-w-9 transition-none ${currentPage === page ? "border border-blue-500/40 bg-blue-500/20 text-blue-400 shadow-sm hover:bg-blue-500/30 hover:text-blue-400" : inactiveClass}`}
              >
                {page}
              </button>
            )}
          </li>
        ))}
        <li>
          <button type="button" aria-label="Go to next page" disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)} className={`${buttonClass} ${inactiveClass}`}>
            <span>Next</span>
            <FiChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </button>
        </li>
      </ul>
    </nav>
  )
}