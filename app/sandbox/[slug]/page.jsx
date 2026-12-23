import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "../../components/Gallery.jsx";
import Code from "../../components/Code.jsx";
import ContentButton from "../../components/ContentButton.jsx";
import DetailMeta from "../../components/DetailMeta.jsx";
import StickyPageActions from "../../components/StickyPageActions.jsx";
import { COLORS, SANDBOX } from "../../components/constants.js";

export function generateStaticParams() {
  return SANDBOX.map((item) => ({ slug: item.slug }));
}

export default async function SandboxPostPage({ params }) {
  const resolvedParams = await params;
  const item = SANDBOX.find((entry) => entry.slug === resolvedParams.slug);

  if (!item) notFound();

  const renderBlocks = (blocks = []) =>
    blocks.map((block, index) => {
      if (block.type === "button") {
        return (
          <ContentButton
            key={`${block.label || "button"}-${index}`}
            label={block.label}
            url={block.url}
            newTab={block.newTab}
          />
        );
      }

      if (block.type === "image") {
        return (
          <img
            key={`${block.src || "image"}-${index}`}
            src={block.src}
            alt={block.alt || "Sandbox content image"}
            style={{
              width: "100%",
              maxHeight: 560,
              objectFit: "cover",
              borderRadius: 18,
              display: "block",
            }}
          />
        );
      }

      if (block.type === "code") {
        return (
          <Code
            key={`${block.title || "code"}-${index}`}
            title={block.title || "snippet.js"}
            language={block.language || "javascript"}
            readOnly={true}
            code={block.code || ""}
          />
        );
      }

      return (
        <div key={`${block.heading || "text"}-${index}`}>
          {block.heading && (
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 22,
                marginBottom: "0.75rem",
              }}
            >
              {block.heading}
            </h2>
          )}
          {block.paragraphs?.map((paragraph) => (
            <p
              key={paragraph}
              style={{
                lineHeight: 1.8,
                color: "#444",
                marginBottom: "1rem",
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      );
    });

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
            {item.status}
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
            {item.title}
          </h1>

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
            {item.excerpt}
          </p>

          <DetailMeta role={item.role} contributors={item.contributors} />
        </div>

        {item.gallery?.length > 0 && (
          <Gallery
            images={item.gallery}
            title="Experiment gallery"
            description="A few frames, iterations, and study notes from this exploration."
          />
        )}

        <div style={{ display: "grid", gap: "2rem" }}>
          {renderBlocks(item.content || item.sections)}
        </div>
      </div>
      <StickyPageActions
        externalUrl={item.url}
        externalLabel="Open experiment link"
      />
    </main>
  );
}
