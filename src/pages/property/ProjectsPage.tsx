import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "../../components/OptimizedImage";
import SEO from "../../components/SEO";
import { properties } from "../../data/properties";

const projectSections = [
  { id: "luxury-apartments", path: "/property/luxury", label: "Residential" },
  { id: "construction-portfolio", path: "/property/ongoing", label: "Developments" },
  { id: "commercial-plaza", path: "/property/commercial", label: "Commercial" },
  { id: "innovation-plans", path: "/property/future", label: "Future concepts" },
] as const;

type Filter = "All" | (typeof projectSections)[number]["label"];

function ProjectCard({
  project,
  path,
  label,
  index,
}: {
  project: (typeof properties)[number];
  path: string;
  label: string;
  index: number;
}) {
  const images = useMemo(() => {
    const stills = project.gallery.filter((src) => !/\.(mp4|webm|mov)(?:$|\?)/i.test(src));
    return stills.length ? stills : [project.image];
  }, [project.gallery, project.image]);
  const [activeImage, setActiveImage] = useState(0);
  const swipeStartX = useRef<number | null>(null);

  const moveImage = (direction: number) => {
    setActiveImage((current) => (current + direction + images.length) % images.length);
  };

  const finishSwipe = (endX: number) => {
    if (swipeStartX.current === null) return;
    const distance = endX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) < 42 || images.length < 2) return;
    moveImage(distance < 0 ? 1 : -1);
  };

  const reversed = index % 2 === 1;

  return (
    <article className={`group grid min-w-0 items-center gap-7 border-t border-[#1c201d]/20 pt-7 md:gap-10 md:pt-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,.88fr)] lg:gap-14 ${reversed ? "lg:grid-cols-[minmax(280px,.88fr)_minmax(0,1.12fr)]" : ""}`}>
      <div
        className={`relative min-w-0 overflow-hidden bg-[#dfe2da] ${reversed ? "lg:order-2 lg:translate-y-10" : "lg:-translate-y-2"}`}
        role="group"
        aria-label={`Project images for ${project.name}`}
        aria-roledescription="carousel"
        tabIndex={0}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          swipeStartX.current = event.clientX;
        }}
        onPointerUp={(event) => finishSwipe(event.clientX)}
        onPointerCancel={() => { swipeStartX.current = null; }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") moveImage(1);
          if (event.key === "ArrowLeft") moveImage(-1);
        }}
        style={{ touchAction: "pan-y pinch-zoom" }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
          {images.length > 1 && (
            <>
              <button type="button" className="media-gallery-nav media-gallery-prev" onClick={() => moveImage(-1)} aria-label={`Previous image for ${project.name}`}>
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button type="button" className="media-gallery-nav media-gallery-next" onClick={() => moveImage(1)} aria-label={`Next image for ${project.name}`}>
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </>
          )}
          <OptimizedImage
            key={images[activeImage]}
            src={images[activeImage]}
            alt={project.name}
            className="absolute inset-0 h-full w-full"
            priority={index < 2}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111713]/65 via-transparent to-[#111713]/10" />
          <span className="absolute left-4 top-4 bg-[#eceee8] px-3 py-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#1c201d]">
            {label}
          </span>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-4 pb-4 pt-12 text-[#eceee8] sm:px-5 sm:pb-5">
            <span className="text-[9px] font-semibold uppercase tracking-[.2em] text-white/75">
              {images.length > 1 ? "Swipe or use arrows" : "Project gallery"}
            </span>
            <span className="font-mono text-xs tabular-nums" aria-live="polite" aria-atomic="true">
              {String(activeImage + 1).padStart(2, "0")} <span className="text-white/50">/</span> {String(images.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <div className={`flex min-w-0 flex-col justify-between gap-8 py-1 md:py-3 ${reversed ? "lg:order-1 lg:pl-5" : "lg:pr-8"}`}>
        <div>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#777f75]">
            Portfolio <span className="h-px w-8 bg-[#f2be1a]" /> {project.type}
          </p>
          <h2 className="max-w-[13ch] text-3xl font-semibold leading-[.98] tracking-[-.055em] text-[#1c201d] sm:text-4xl lg:text-5xl">
            {project.name}
          </h2>
          <p className="mt-5 text-sm text-[#5a6159]">{project.location}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 border-t border-[#1c201d]/15 pt-5">
          <Link
            to={path}
            className="inline-flex min-h-12 items-center gap-3 bg-[#1c201d] px-5 text-xs font-semibold uppercase tracking-[.12em] text-[#eceee8] transition-colors hover:bg-[#343b35]"
          >
            Explore details
          </Link>
          <Link
            to="/contact"
            className="text-xs font-semibold uppercase tracking-[.12em] text-[#1c201d] underline decoration-[#f2be1a] decoration-2 underline-offset-4 hover:decoration-[#1c201d]"
          >
            Make an enquiry
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const displayProjects = useMemo(() => projectSections
    .map((section) => {
      const project = properties.find((item) => item.id === section.id);
      return project ? { ...section, project } : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .filter((item) => filter === "All" || item.label === filter), [filter]);

  const filters: Filter[] = ["All", "Residential", "Developments", "Commercial", "Future concepts"];

  return (
    <main className="min-h-screen overflow-x-clip bg-[#eceee8] px-5 pb-24 pt-28 text-[#1c201d] sm:px-8 lg:px-14">
      <SEO
        title="Explore Projects | Masembe Real Estate"
        description="Explore the Masembe Real Estate project collection, from residential properties and ongoing developments to commercial and future concepts."
        canonical="/property/projects"
      />

      <section className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 border-b border-[#1c201d]/20 pb-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.24em] text-[#5a6159]">
              <span className="h-2 w-2 rounded-full bg-[#f2be1a]" />
              Masembe Real Estate <span className="text-[#a2a89f]">/</span> The collection
            </p>
            <h1 className="max-w-[10ch] text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[.82] tracking-[-.075em]">
              A considered<br />collection<span className="text-[#d2a512]">.</span>
            </h1>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#5a6159] lg:pb-2">
            Explore each collection in context: its location, intended use and the information available about its current stage.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 py-7">
          <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#5a6159]">
            {displayProjects.length} {displayProjects.length === 1 ? "collection" : "collections"}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`min-h-10 border px-4 text-[10px] font-semibold uppercase tracking-[.12em] transition-colors ${
                  filter === item
                    ? "border-[#1c201d] bg-[#1c201d] text-[#eceee8]"
                    : "border-[#1c201d]/25 bg-transparent text-[#5a6159] hover:border-[#1c201d] hover:text-[#1c201d]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-14 lg:space-y-24" aria-live="polite" aria-relevant="additions removals">
          {displayProjects.map((item) => (
            <ProjectCard
              key={item.project.id}
              project={item.project}
              path={item.path}
              label={item.label}
              index={projectSections.findIndex((section) => section.id === item.project.id)}
            />
          ))}
        </div>

        {displayProjects.length === 0 && (
          <div className="border-y border-[#1c201d]/20 py-16 text-center text-sm text-[#5a6159]">
            No projects match this category.
          </div>
        )}

        <section className="mt-24 flex flex-col justify-between gap-8 border-t border-[#1c201d]/20 pt-10 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.2em] text-[#5a6159]">Start a conversation</p>
            <h2 className="max-w-[12ch] text-4xl font-semibold leading-[.95] tracking-[-.055em] sm:text-5xl">
              Have a place or project in mind?
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 self-start bg-[#f2be1a] px-6 text-xs font-semibold uppercase tracking-[.12em] text-[#1c201d] transition-colors hover:bg-[#1c201d] hover:text-[#eceee8] md:self-auto"
          >
            Talk to our team
          </Link>
        </section>
      </section>
    </main>
  );
}
