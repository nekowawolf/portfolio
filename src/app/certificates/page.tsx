'use client'

import Link from "next/link"
import { FiArrowLeft, FiSearch, FiX } from "react-icons/fi"
import { useMemo, useState } from "react"
import { usePortfolio } from "@/hooks/usePortfolio"
import CollectionTotal from "@/components/CollectionTotal"
import CertificatesSkeleton from "@/components/skeletons/CertificatesSkeleton"
import ZoomableImage from "@/components/ZoomableImage"
import Pagination2 from "@/components/Pagination2"
import PortfolioEmptyState from "@/components/PortfolioEmptyState"

const ITEMS_PER_PAGE = 6

export default function CertificatesPage() {
  const { data, loading, error } = usePortfolio()
  const [query, setQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const certificates = data?.certificates ?? []
  const filteredCertificates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return certificates.filter(certificate => certificate.title.toLowerCase().includes(normalizedQuery))
  }, [certificates, query])
  const imageUrls = filteredCertificates.map(certificate => certificate.image_url)

  if (loading) return <CertificatesSkeleton />

  const totalPages = Math.ceil(filteredCertificates.length / ITEMS_PER_PAGE)
  const page = Math.min(currentPage, Math.max(totalPages, 1))
  const pageStart = (page - 1) * ITEMS_PER_PAGE
  const pageItems = filteredCertificates.slice(pageStart, pageStart + ITEMS_PER_PAGE)

  const handleSearchChange = (value: string) => {
    setQuery(value)
    setCurrentPage(1)
  }

  const handlePageChange = (nextPage: number) => {
    setCurrentPage(nextPage)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="body-color min-h-screen px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/" className="back-control mb-6">
          <FiArrowLeft aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <div className="mt-6 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl md:text-4xl font-extrabold text-fill-color">Certificates</h1>
            <CollectionTotal count={certificates.length} title="Total certificates in this portfolio" />
          </div>
          <p className="text-fill-color/70 mt-3">Browse certificates and search by title.</p>
        </div>

        <div className="search-container relative w-full max-w-2xl mb-8">
          <label htmlFor="certificates-search" className="sr-only">Search certificates</label>
          <FiSearch aria-hidden="true" className="search-icon absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-fill-color/60 pointer-events-none" />
          <input
            id="certificates-search"
            type="text"
            value={query}
            onChange={event => handleSearchChange(event.target.value)}
            placeholder="Search certificates..."
            className="w-full h-12 pl-12 pr-12 rounded-full card-color border border-color text-fill-color placeholder:text-fill-color/50 custom-search-focus"
          />
          {query && (
            <button type="button" onClick={() => handleSearchChange("")} className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity text-fill-color cursor-pointer" aria-label="Clear search">
              <FiX className="w-5 h-5" />
            </button>
          )}
        </div>

        {error && <p role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">Could not load certificates. Please try again later.</p>}

        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageItems.map((certificate, index) => (
              <article key={certificate._id} className="card-color2 rounded-2xl overflow-hidden border border-color">
                <div className="aspect-[4/3] relative">
                  <ZoomableImage
                    src={certificate.image_url}
                    alt={certificate.title || "Certificate"}
                    className="w-full h-full"
                    imageClassName="w-full h-full object-cover"
                    images={imageUrls}
                    currentIndex={pageStart + index}
                  />
                </div>
                {certificate.title && <h2 className="p-4 text-fill-color font-semibold">{certificate.title}</h2>}
              </article>
            ))}
          </div>
        ) : (
          <PortfolioEmptyState collection="certificates" query={query} category="All" />
        )}

        {pageItems.length > 0 && totalPages > 1 && (
          <Pagination2
            currentPage={page}
            itemsPerPage={ITEMS_PER_PAGE}
            totalItems={filteredCertificates.length}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </main>
  )
}