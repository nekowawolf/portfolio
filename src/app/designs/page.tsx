import PortfolioCollectionPage from "@/components/PortfolioCollectionPage"
import { portfolioMetadata } from "@/constants/metadataTemplates"

export const metadata = portfolioMetadata(
  "Designs",
  "Explore design work by nekowawolf, including UI/UX, web design, branding, graphic design, and illustration.",
  "/designs"
)

export default function DesignsPage() {
  return <PortfolioCollectionPage type="designs" />
}