import { useState } from "react";
import Link from "next/link";
import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn, Tag } from "./Primitives.jsx";
import { COLORS, PROJECTS } from "./constants.js";

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const isWide = project.span === "wide";
  const isTall = project.span === "tall";

  return (
    <FadeIn
      delay={index * 0.08}
      style={{
        gridColumn: isWide ? "span 2" : "span 1",
        gridRow: isTall ? "span 2" : "span 1",
      }}
    >
      <Link
        href={`/projects/${project.slug}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "block",
          background: project.color,
          borderRadius: 16,
          overflow: "hidden",
          height: isTall ? 480 : isWide ? 320 : 300,
          cursor: "pointer",
          position: "relative",
          transition:
            "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease",
          transform: hovered
            ? "translateY(-6px) scale(1.01)"
            : "translateY(0) scale(1)",
          boxShadow: hovered
            ? "0 20px 40px rgba(0,0,0,0.08)"
            : "0 2px 8px rgba(0,0,0,0.04)",
          textDecoration: "none",
        }}
      >
        {project.featuredImage && (
          <img
            src={project.featuredImage}
            alt={project.title}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        )}

        {project.badge && (
          <div
            style={{
              position: "absolute",
              top: "1.5rem",
              left: "1.5rem",
              padding: "4px 12px",
              borderRadius: 99,
              background: COLORS.paper,
              color: COLORS.ink,
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: "0.02em",
              zIndex: 1,
            }}
          >
            {project.badge}
          </div>
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "1.75rem",
            background: project.featuredImage
              ? "linear-gradient(180deg, rgb(0 0 0 / 0%) 35%, rgba(0, 0, 0, 0.78) 100%)"
              : "none",
          }}
        >
          <div
            style={{
              transform: hovered ? "translateY(0)" : "translateY(8px)",
              opacity: 1,
              transition: "transform 0.3s ease, opacity 0.3s ease",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: "white",
                marginBottom: 8,
              }}
            >
              {(Array.isArray(project.category)
                ? project.category
                : [project.category]
              ).join(" • ")}{" "}
              — {project.year}
            </div>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: isWide ? 22 : 18,
                color: "#fff",
                marginBottom: 10,
                letterSpacing: "-0.02em",
              }}
            >
              {project.title}
            </div>
            {project.description && (
              <div
                style={{
                  maxWidth: 440,
                  marginBottom: 10,
                  color: "rgba(255,255,255,0.82)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  lineHeight: 1.5,
                }}
              >
                {project.description}
              </div>
            )}
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: hovered ? COLORS.accent : "rgba(255,255,255,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.25s",
            fontSize: 16,
            color: hovered ? "#fff" : COLORS.ghost,
          }}
        >
          ↗
        </div>
      </Link>
    </FadeIn>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const isFeatured = (project) => {
    const categories = Array.isArray(project.category)
      ? project.category
      : [project.category];
    return categories.includes("Featured");
  };
  const featuredProjects = PROJECTS.filter(isFeatured);
  const filteredOther = PROJECTS.filter((project) => {
    if (isFeatured(project)) return false;
    if (filter === "All") return true;
    const categories = Array.isArray(project.category)
      ? project.category
      : [project.category];
    return categories.includes(filter);
  });
  const visibleOther =
    filter === "All" ? filteredOther.slice(0, visibleCount) : filteredOther;
  const FILTERS = [
    "All",
    "Web Development",
    "UI/UX Design",
    "Game",
    "Application",
    "Video",
    "Graphic Design",
    "Art",
  ];

  return (
    <Section id="projects">
      <SectionLabel>Projects</SectionLabel>
      <FadeIn>
        <SectionTitle>Featured Projects</SectionTitle>
      </FadeIn>
      {featuredProjects.length > 0 && (
        <div
          className="featured-projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1.25rem",
          }}
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
      <FadeIn delay={0.1}>
        <h3
          style={{
            margin: "3rem 0 1.25rem",
            fontFamily: "'Syne', sans-serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
          }}
        >
          Other Projects
        </h3>
      </FadeIn>
      <FadeIn
        delay={0.1}
        style={{
          marginBottom: "1.25rem",
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        {FILTERS.map((filterName) => (
          <button
            key={filterName}
            onClick={() => {
              setFilter(filterName);
              setVisibleCount(6);
            }}
            style={{
              padding: "6px 14px",
              borderRadius: 99,
              border: `1.5px solid ${filter === filterName ? COLORS.accent : COLORS.mist}`,
              background: filter === filterName ? COLORS.accentSoft : "none",
              color: filter === filterName ? COLORS.accent : COLORS.ghost,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              cursor: "pointer",
              transition: "all 0.2s",
              fontWeight: filter === filterName ? 600 : 400,
            }}
          >
            {filterName}
          </button>
        ))}
      </FadeIn>
      {filteredOther.length > 0 && (
        <div
          className="featured-projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
        >
          {visibleOther.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
      {filter === "All" && visibleCount < filteredOther.length && (
        <button
          onClick={() => setVisibleCount((count) => count + 4)}
          style={{
            display: "block",
            margin: "2rem auto 0",
            padding: "0.75rem 1.5rem",
            border: `1.5px solid ${COLORS.mist}`,
            borderRadius: 6,
            background: COLORS.accent,
            color: COLORS.paper,
            cursor: "pointer",
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Show more
        </button>
      )}
    </Section>
  );
}
