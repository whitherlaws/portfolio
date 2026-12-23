import Link from "next/link";
import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import { COLORS, BLOG_POSTS } from "./constants.js";

const TAG_COLORS = {
  Design: { bg: "#E8EDFF", color: "#3D6FFF" },
  Dev: { bg: "#E8F5E9", color: "#2E7D32" },
  Video: { bg: "#FFF3E8", color: "#B8600B" },
  Illustration: { bg: "#F3E8FF", color: "#6A2E8C" },
};

export default function Blog() {
  return (
    <Section id="blog">
      <SectionLabel>Blog</SectionLabel>
      <FadeIn>
        <SectionTitle>Writing</SectionTitle>
      </FadeIn>
      <div style={{ maxWidth: 720 }}>
        {BLOG_POSTS.map((post, index) => {
          const tc = TAG_COLORS[post.tag] || {
            bg: COLORS.mist,
            color: COLORS.ghost,
          };
          return (
            <FadeIn key={post.id} delay={index * 0.1}>
              <Link
                href={`/blog/${post.slug}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  padding: "1.75rem 0",
                  borderBottom: `1px solid ${COLORS.mist}`,
                  cursor: "pointer",
                  gap: "1.5rem",
                  textDecoration: "none",
                  color: "inherit",
                }}
                onMouseEnter={(e) => {
                  const title = e.currentTarget.querySelector(".post-title");
                  if (title) title.style.color = COLORS.accent;
                }}
                onMouseLeave={(e) => {
                  const title = e.currentTarget.querySelector(".post-title");
                  if (title) title.style.color = COLORS.ink;
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        background: tc.bg,
                        color: tc.color,
                        padding: "2px 10px",
                        borderRadius: 99,
                        fontSize: 11,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {post.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: COLORS.ghost,
                      }}
                    >
                      {post.date} · {post.readTime} read
                    </span>
                  </div>
                  <div
                    className="post-title"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 18,
                      color: COLORS.ink,
                      letterSpacing: "-0.02em",
                      transition: "color 0.2s",
                    }}
                  >
                    {post.title}
                  </div>
                </div>
                <div
                  style={{
                    color: COLORS.ghost,
                    fontSize: 20,
                    marginTop: 4,
                    flexShrink: 0,
                  }}
                >
                  →
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
