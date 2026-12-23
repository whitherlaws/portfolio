import Image from "next/image";
import Link from "next/link";
import { COLORS } from "./constants.js";

export default function SimilarProjects({ projects }) {
  if (!projects.length) return null;

  return (
    <section
      aria-labelledby="similar-projects-title"
      style={{ marginTop: "4rem" }}
    >
      <h2
        id="similar-projects-title"
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 26,
          marginBottom: "1.25rem",
        }}
      >
        Other Projects You Might Like
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        {projects.map((relatedProject) => (
          <Link
            key={relatedProject.slug}
            href={`/projects/${relatedProject.slug}`}
            style={{
              display: "block",
              overflow: "hidden",
              border: `1px solid ${COLORS.mist}`,
              borderRadius: 16,
              background: "#fff",
              color: COLORS.ink,
              textDecoration: "none",
            }}
          >
            {relatedProject.featuredImage && (
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                }}
              >
                <Image
                  src={relatedProject.featuredImage}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
            <div style={{ padding: "1rem" }}>
              <p
                style={{
                  marginBottom: "0.5rem",
                  color: COLORS.accent,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  textTransform: "uppercase",
                }}
              >
                {relatedProject.year}
              </p>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 18,
                  lineHeight: 1.3,
                }}
              >
                {relatedProject.title}
              </h3>
              {relatedProject.description && (
                <p
                  style={{
                    marginTop: "0.5rem",
                    color: "#555",
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  {relatedProject.description}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
