import PortfolioCollectionPage from "@/components/PortfolioCollectionPage"
import { portfolioMetadata } from "@/constants/metadataTemplates"

export const metadata = portfolioMetadata(
  "Projects",
  "Explore development projects by nekowawolf, including web platforms, Web3 applications, mobile apps, games, and interactive tools.",
  "/projects"
)

export default function ProjectsPage() {
  return <PortfolioCollectionPage type="projects" />
}