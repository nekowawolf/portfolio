import type { ReactNode } from "react"
import { portfolioMetadata } from "@/constants/metadataTemplates"

export const metadata = portfolioMetadata(
  "Certificates",
  "Browse certificates earned by nekowawolf across development, design, and professional learning.",
  "/certificates"
)

export default function CertificatesLayout({ children }: { children: ReactNode }) {
  return children
}