
import React, { useState, useEffect, useId } from "react";


const getHost = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "Project Preview";
  }
};

function Projects({ projectsData }) {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-4 sm:px-8 bg-gray-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-100">
            Projects<span className="text-blue-400">.</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-mono text-gray-500">
            // things I've built, researched & engineered
          </p>

          <div className="w-16 h-px mx-auto mt-5 bg-blue-500/60" />
        </div>

        {/* Compact Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projectsData.length}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <div className="w-12 h-px bg-gray-800" />

          <span className="text-xs font-mono text-gray-500">
            {String(projectsData.length).padStart(2, "0")} Projects
            & Counting
          </span>

          <div className="w-12 h-px bg-gray-800" />
        </div>
      </div>
    </section>
  );
}

 

function ProjectCard({ project, index, total }) {
  const [expanded, setExpanded] = useState(false);
  const [failedImage, setFailedImage] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const detailsId = useId();

  const isResearch = !project.liveUrl && !project.githubUrl;
  const hasImage = project.image && failedImage !== project.image;
  const technologies = project.technologies || [];

  const previewLabel = project.liveUrl
    ? getHost(project.liveUrl)
    : project.githubUrl
      ? getHost(project.githubUrl)
      : "Academic Research";

  // Close image preview using Escape
  useEffect(() => {
    if (!previewOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [previewOpen]);

  return (
    <>
      <article
        className="
          group relative flex flex-col h-full min-w-0
          rounded-2xl overflow-hidden
          bg-[#0d121e]
          border border-gray-800
          hover:border-blue-500/40
          transition-colors duration-200
        "
      >
        {/* Project Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold font-mono text-blue-400">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="text-[10px] font-mono text-gray-600">
              / {String(total).padStart(2, "0")}
            </span>
          </div>

          {project.period && (
            <span className="text-[10px] font-mono text-gray-400 text-right">
              {project.period}
            </span>
          )}
        </div>

        {/* Browser Preview */}
        <div className="px-3">
          <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#080c14]">

            {/* Browser Toolbar */}
            <div className="flex items-center gap-1.5 px-3 py-2.5 bg-[#111827] border-b border-gray-800">

              <span className="w-1.5 h-1.5 rounded-full bg-red-400/80 shrink-0" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/80 shrink-0" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/80 shrink-0" />

              <div className="flex-1 min-w-0 ml-2 px-2 py-1 rounded bg-gray-950/80">
                <p className="truncate text-center text-[9px] font-mono text-gray-400">
                  {previewLabel}
                </p>
              </div>
            </div>

            {/* Full Thumbnail - No Cropping */}
            <div className="relative w-full aspect-video bg-[#080c14] overflow-hidden">

              {hasImage ? (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  aria-label={`Enlarge ${project.title} preview`}
                  className="relative block w-full h-full cursor-zoom-in group/image"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    onError={() => setFailedImage(project.image)}
                    className="
                      absolute inset-0
                      w-full h-full
                      object-contain object-center
                    "
                  />

                  {/* Expand Image Icon */}
                  <span
                    className="
                      absolute bottom-2 right-2
                      flex items-center justify-center
                      w-7 h-7 rounded-md
                      bg-gray-950/90
                      border border-gray-700
                      text-gray-300
                      hover:text-white
                      hover:border-blue-400/50
                      transition-colors
                    "
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                      <path d="M16 3h3a2 2 0 0 1 2 2v3" />
                      <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
                      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                    </svg>
                  </span>
                </button>
              ) : (
                /* Missing Image Fallback */
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center bg-gradient-to-br from-blue-500/5 to-purple-500/10">

                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-blue-400"
                      aria-hidden="true"
                    >
                      {isResearch ? (
                        <path d="M2 12h4l3-8 5 16 3-8h5" />
                      ) : (
                        <>
                          <path d="m8 6-6 6 6 6" />
                          <path d="m16 6 6 6-6 6" />
                          <path d="m14 4-4 16" />
                        </>
                      )}
                    </svg>
                  </div>

                  <span className="text-xs font-medium text-gray-300">
                    {project.title}
                  </span>

                  <span className="text-[10px] font-mono text-gray-500">
                    {isResearch
                      ? "Research Project"
                      : "Preview Unavailable"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Project Content */}
        <div className="flex flex-col flex-1 p-4">

          {/* Category */}
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-1 h-1 rounded-full bg-blue-400" />

            <span className="text-[9px] font-mono uppercase tracking-widest text-blue-400">
              {project.category ||
                (isResearch
                  ? "Academic Research"
                  : "Featured Project")}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold tracking-tight text-gray-100 leading-snug mb-2">
            {project.title}
          </h3>

          {/* Description */}
          <p
            className={`text-[13px] leading-relaxed text-gray-400 ${expanded ? "" : "line-clamp-3"
              }`}
          >
            {project.description}
          </p>

          {/* Compact Project Metric */}
          {project.stat && (
            <div className="flex items-center gap-3 mt-3 px-3 py-2 rounded-lg border border-gray-800 bg-blue-500/[0.04]">

              <span className="text-xl font-bold tracking-tight text-blue-300 shrink-0">
                {project.stat.value}
              </span>

              <span className="w-px h-6 bg-gray-800 shrink-0" />

              <span className="text-[11px] leading-tight text-gray-400">
                {project.stat.label}
              </span>
            </div>
          )}

          {/* Technology Stack */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {(expanded
              ? technologies
              : technologies.slice(0, 5)
            ).map((tech) => (
              <span
                key={tech}
                className="
                  px-2 py-1 rounded-md
                  text-[10px] font-mono
                  border border-gray-800
                  bg-gray-950/60 text-gray-400
                  hover:text-blue-300
                  hover:border-blue-500/30
                  transition-colors
                "
              >
                {tech}
              </span>
            ))}

            {!expanded && technologies.length > 5 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Show all technologies"
                className="
                  px-2 py-1 rounded-md
                  text-[10px] font-mono
                  bg-blue-500/10 text-blue-400
                  hover:bg-blue-500/20
                "
              >
                +{technologies.length - 5}
              </button>
            )}
          </div>

          {/* Expandable Project Highlights */}
          <div id={detailsId} hidden={!expanded}>
            {project.highlights?.length > 0 && (
              <div className="mt-4 pt-3 border-t border-gray-800">

                <h4 className="text-[10px] uppercase tracking-widest font-mono text-gray-500 mb-3">
                  Key Highlights
                </h4>

                <ul className="space-y-2">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-gray-400"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Push Actions to Bottom */}
          <div className="mt-auto pt-4">

            {/* View Details */}
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded((prev) => !prev)}
              className="
                inline-flex items-center gap-1.5
                text-xs font-medium
                text-blue-400 hover:text-blue-300
              "
            >
              {expanded ? "Show less" : "View details"}

              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* Project Links */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-gray-800">

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    px-3.5 py-2 rounded-lg
                    bg-gray-100 text-gray-950
                    text-xs font-semibold
                    hover:bg-blue-100
                    transition-colors
                  "
                >
                  Live Demo
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    px-3.5 py-2 rounded-lg
                    border border-gray-700
                    text-xs font-medium text-gray-300
                    hover:border-gray-500 hover:text-white
                    transition-colors
                  "
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.78 10.78 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                  </svg>

                  GitHub
                </a>
              )}

              {isResearch && (
                <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-purple-500/20 bg-purple-500/5 text-purple-300 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  Academic Research
                </span>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Full Image Preview */}
      {previewOpen && hasImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/90 p-4 sm:p-8
          "
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Preview Header */}
            <div className="flex items-center justify-between gap-4 mb-3">

              <h3 className="text-sm sm:text-base font-medium text-gray-200">
                {project.title}
              </h3>

              <button
                type="button"
                autoFocus
                onClick={() => setPreviewOpen(false)}
                aria-label="Close image preview"
                className="
                  flex items-center justify-center
                  w-9 h-9 rounded-lg
                  bg-gray-900 border border-gray-700
                  text-gray-300 hover:text-white
                "
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Original Image */}
            <img
              src={project.image}
              alt={`${project.title} full preview`}
              className="
                w-full max-h-[80vh]
                object-contain
                rounded-xl
                bg-gray-950
                border border-gray-800
              "
            />

            <p className="text-center text-[11px] font-mono text-gray-500 mt-3">
              Press ESC or click outside to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}


export default Projects;
