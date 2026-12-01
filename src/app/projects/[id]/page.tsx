import { getPortfolio } from "@/services/portfolioService"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FiArrowLeft } from "react-icons/fi"
import { FaGithub, FaGlobe } from "react-icons/fa";
import { ProjectDetails } from "@/types/portfolio"
import ZoomableImage from "@/components/ZoomableImage"
import FormattedText from "@/components/FormattedText"
import type { Metadata } from "next"
import { portfolioMetadata } from "@/constants/metadataTemplates"


type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const portfolio = await getPortfolio()
  const project = portfolio.projects.find((p) => p._id === id)

  if (!project) notFound()

  return portfolioMetadata(
    project.title,
    project.description || `Explore ${project.title}, a development project by nekowawolf.`,
    `/projects/${project._id}`,
    project.image_url
  )
}

function sanitizeUrl(u?: string) {
  if (!u) return ""
  return u.replace(/^`+|`+$/g, "").trim()
}

function normalizeScreenshots(input: any): string[] {
  if (!input) return []
  if (Array.isArray(input)) {
    return input
      .map((item) => {
        if (typeof item === "string") return sanitizeUrl(item)
        if (item && typeof item === "object" && "image_url" in item) return sanitizeUrl((item as any).image_url as string)
        return ""
      })
      .filter((x) => !!x)
  }
  if (typeof input === "string") {
    const s = sanitizeUrl(input)
    if (!s) return []
    if (s.includes(",")) return s.split(",").map((x) => sanitizeUrl(x)).filter(Boolean)
    return [s]
  }
  return []
}

function getYoutubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return (match && match[2].length === 11) ? match[2] : null
}

function getVideoType(url: string) {
  if (getYoutubeId(url)) return "youtube"
  if (url.includes("github.com/user-attachments/assets")) return "github"
  if (url.endsWith(".mp4") || url.endsWith(".webm")) return "direct"
  return "unknown"
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const portfolio = await getPortfolio()
  const project = portfolio.projects.find((p) => p._id === id)

  if (!project) {
    notFound()
  }

  const hasDetails = (data?: ProjectDetails) => {
    if (!data) return false
    const img = sanitizeUrl(data.image_url)
    const desc = (data.description || "").trim()
    return !!img || !!desc
  }

  const DetailSection = ({ title, data, anchorId }: { title: string, data?: ProjectDetails, anchorId: string }) => {
    if (!hasDetails(data)) return null
    return (
      <div id={anchorId} className="space-y-4">
        <h3 className="text-xl font-bold text-fill-color border-l-4 border-blue-500 pl-3">{title}</h3>
        <div className="card-color rounded-2xl p-6 border border-color space-y-4">
          {sanitizeUrl(data?.image_url) && (
            <div className="rounded-xl overflow-hidden">
              <ZoomableImage src={sanitizeUrl(data?.image_url)} alt={title} imageClassName="w-full h-auto object-cover" />
            </div>
          )}
          <FormattedText 
            text={(data?.description || "").trim()} 
            className="text-fill-color/80 leading-relaxed whitespace-pre-line" 
          />
        </div>
      </div>
    )
  }

  return (
    <main className="body-color min-h-screen px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-6">
          <Link 
            href="/"
            className="back-control"
          >
            <FiArrowLeft aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="space-y-4">
             <h1 className="text-2xl md:text-4xl font-extrabold text-fill-color">
              {project.title}
            </h1>
            <FormattedText 
              text={project.description} 
              className="text-fill-color/80 text-base whitespace-pre-line md:max-w-xl" 
            />

            {project.category && (
              <span className="inline-flex text-[11px] md:text-sm px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {project.category}
              </span>
            )}
            
            {project.stack && project.stack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {project.stack.map((tech, index) => (
                  <span
                    key={index}
                    className="shrink-0 text-[11px] md:text-sm px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  >
                    <span className="relative top-px">{tech}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 pt-1 md:pt-2">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-70 hover:opacity-100 transition-opacity text-fill-color"
                >
                  <FaGlobe className="w-5 h-5" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-70 hover:opacity-100 transition-opacity text-fill-color"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {(normalizeScreenshots(project.screenshots).length || project.video_url) && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-fill-color border-l-4 border-blue-500 pl-3">Preview</h2>
            <div className="card-color rounded-2xl p-6 border border-color space-y-4">
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x">

                {normalizeScreenshots(project.screenshots).map((shot, index) => (
                  <div 
                    key={index}
                    className="flex-shrink-0 w-[85vw] md:w-[600px] aspect-video rounded-xl overflow-hidden border border-color snap-center bg-black/20 relative"
                  >
                    <ZoomableImage 
                      src={shot} 
                      alt={`Screenshot ${index + 1}`} 
                      className="w-full h-full"
                      imageClassName="w-full h-full object-cover"
                      images={normalizeScreenshots(project.screenshots)}
                      currentIndex={index}
                    />
                  </div>
                ))}

                {project.video_url && (
                  <div className="flex-shrink-0 w-[85vw] md:w-[600px] aspect-video rounded-xl overflow-hidden border border-color snap-center card-color2">

                    {getVideoType(project.video_url) === "youtube" && (
                      <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${getYoutubeId(project.video_url)}`}
                        title="Project Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    )}

                    {getVideoType(project.video_url) === "github" && (
                      <video 
                        controls
                        className="w-full h-full object-contain bg-black"
                      >
                        <source src={project.video_url} />
                      </video>
                    )}

                    {getVideoType(project.video_url) === "direct" && (
                      <video 
                        controls
                        className="w-full h-full object-contain bg-black"
                      >
                        <source src={project.video_url} />
                      </video>
                    )}
                  </div>
                )}
              </div>
              {project.ss_desc && (
                <>
                  <h3 className="text-lg font-semibold text-fill-color">Project Description</h3>
                  <FormattedText text={project.ss_desc} className="text-fill-color/80 whitespace-pre-line" />
                </>
              )}
            </div>
          </div>
        )}

        {(
          hasDetails(project.use_case) ||
          hasDetails(project.activity) ||
          hasDetails(project.erd) ||
          hasDetails(project.flowchart)
        ) && (
          <div className="grid grid-cols-1 gap-8">
            <DetailSection title="Use Case" data={project.use_case} anchorId="use-case" />
            <DetailSection title="Activity" data={project.activity} anchorId="activity" />
            <DetailSection title="ERD" data={project.erd} anchorId="erd" />
            <DetailSection title="Flowchart" data={project.flowchart} anchorId="flowchart" />
          </div>
        )}


      </div>
    </main>
  )
}