import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "../../components/Gallery.jsx";
import Code from "../../components/Code.jsx";
import ContentButton from "../../components/ContentButton.jsx";
import ContentImage from "../../components/ContentImage.jsx";
import ContentVideo from "../../components/ContentVideo.jsx";
import DetailMeta from "../../components/DetailMeta.jsx";
import SimilarProjects from "../../components/SimilarProjects.jsx";
import StickyPageActions from "../../components/StickyPageActions.jsx";
import {
  COLORS,
  PROJECTS,
  PROJECT_CASE_STUDIES,
} from "../../components/constants.js";

function shuffleWithSeed(items, seedText) {
  let seed = 0;

  for (let index = 0; index < seedText.length; index += 1) {
    seed = (Math.imul(seed, 31) + seedText.charCodeAt(index)) >>> 0;
  }

  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const swapIndex = Math.floor((seed / 4294967296) * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function generateStaticParams() {
  return PROJECT_CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }) {
  const resolvedParams = await params;
  const project = PROJECT_CASE_STUDIES.find(
    (item) => item.slug === resolvedParams.slug,
  );

  if (!project) notFound();

  const projectTags = new Set(
    (project.tags || []).map((tag) => tag.toLowerCase()),
  );
  const relatedProjectCandidates = PROJECTS.filter(
    (item) => item.slug !== project.slug,
  )
    .map((item, index) => ({
      item,
      index,
      sharedTags: (item.tags || []).filter((tag) =>
        projectTags.has(tag.toLowerCase()),
      ).length,
    }))
    .sort(
      (first, second) =>
        second.sharedTags - first.sharedTags || first.index - second.index,
    )
    .slice(0, 8)
    .map(({ item }) => item);
  const relatedProjects = shuffleWithSeed(
    relatedProjectCandidates,
    project.slug,
  ).slice(0, 3);

  const renderContentBlock = (block, blockIndex) => {
    if (block.type === "video" || block.type === "iframe") {
      return (
        <ContentVideo
          key={`${block.src || "video"}-${blockIndex}`}
          src={block.src}
          poster={block.poster}
          title={block.title}
          controls={block.controls}
          autoPlay={block.autoPlay}
          muted={block.muted}
          loop={block.loop}
        />
      );
    }

    if (block.type === "button") {
      return (
        <ContentButton
          key={`${block.label || "button"}-${blockIndex}`}
          label={block.label}
          url={block.url}
          newTab={block.newTab}
        />
      );
    }

    if (block.type === "gallery") {
      return (
        <ProjectGallery
          key={`gallery-${blockIndex}`}
          images={block.images}
          title={block.title}
          description={block.description}
        />
      );
    }

    if (block.type === "image") {
      return (
        <ContentImage
          key={`${block.src || "image"}-${blockIndex}`}
          src={block.src}
          alt={block.alt || "Project section image"}
        />
      );
    }

    if (block.type === "code" || block.type === "script") {
      return (
        <Code
          key={`${block.title || "code"}-${blockIndex}`}
          title={block.title || "snippet.js"}
          language={block.language || "javascript"}
          readOnly={true}
          code={block.code || ""}
        />
      );
    }

    const paragraphs = block.paragraphs || [block.body];
    return paragraphs.map((paragraph, paragraphIndex) => (
      <p
        key={`${blockIndex}-${paragraphIndex}`}
        style={{
          lineHeight: 1.8,
          color: "#444",
          margin: "0.75rem 0",
        }}
      >
        {paragraph}
      </p>
    ));
  };

  const renderSectionContent = (section) => {
    if (!section.content) {
      if (
        ["video", "iframe", "script", "code", "button", "gallery", "image"].includes(
          section.type,
        )
      ) {
        return renderContentBlock(section, 0);
      }

      const paragraphs = Array.isArray(section.body)
        ? section.body
        : [section.body];

      return paragraphs.map((paragraph, paragraphIndex) => (
        <p
          key={`${paragraph}-${paragraphIndex}`}
          style={{
            lineHeight: 1.8,
            color: "#444",
            margin: "0.75rem 0",
          }}
        >
          {paragraph}
        </p>
      ));
    }

    return section.content.map(renderContentBlock);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "3rem 2rem 5rem",
        background: COLORS.paper,
        color: COLORS.ink,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: COLORS.accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            marginBottom: "2rem",
            textDecoration: "none",
          }}
        >
          ← Back to home
        </Link>

        <div style={{ marginBottom: "2rem" }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: COLORS.accent,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "0.75rem",
            }}
          >
            {project.category} • {project.year}
          </div>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.1,
              marginBottom: "1rem",
            }}
          >
            {project.title}
          </h1>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: COLORS.mist,
                  color: COLORS.ink,
                  fontSize: 13,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <div
            style={{
              background: COLORS.accentSoft,
              borderRadius: 20,
              padding: "2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 22,
                marginBottom: "0.75rem",
              }}
            >
              Overview
            </h2>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: "#444",
                maxWidth: 720,
              }}
            >
              {project.intro}
            </p>

            <DetailMeta
              role={project.role}
              contributors={project.contributors}
              achievement={project.achievement}
              achievements={project.achievements}
            />

            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginTop: "1.25rem",
                  padding: "0.8rem 1.1rem",
                  borderRadius: 999,
                  background: COLORS.accent,
                  color: "#fff",
                  textDecoration: "none",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Visit project site ↗
              </a>
            )}
          </div>
        </div>

        <ProjectGallery images={project.gallery} />

        <div style={{ display: "grid", gap: "2rem" }}>
          {project.sections?.map((section, index) => (
            <section
              className="project-content-section"
              key={`${section.title || "section"}-${index}`}
            >
              {section.title && (
                <h2
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 22,
                    marginBottom: "0.75rem",
                  }}
                >
                  {section.title}
                </h2>
              )}
              {renderSectionContent(section)}
            </section>
          ))}
        </div>

        <SimilarProjects
          projects={relatedProjects}
        />
      </div>
      <StickyPageActions
        externalUrl={project.projectUrl}
        externalLabel="Visit project site"
      />
    </main>
  );
}
