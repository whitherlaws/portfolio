import Link from "next/link";
import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn, StatusBadge } from "./Primitives.jsx";
import { COLORS, SANDBOX } from "./constants.js";

export default function Sandbox() {
  return (
    <Section id="sandbox">
      <SectionLabel>Sandbox</SectionLabel>
      <FadeIn>
        <SectionTitle>Experiments & WIPs</SectionTitle>
      </FadeIn>
      <FadeIn delay={0.05}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            color: COLORS.ghost,
            maxWidth: 520,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          Unfinished things, half-baked ideas, learning experiments. Not
          polished — that is the point.
        </p>
      </FadeIn>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {SANDBOX.map((item, index) => {
          const cardContent = (
            <div
              style={{
                background: COLORS.paper,
                border: `1.5px solid ${COLORS.mist}`,
                borderRadius: 12,
                padding: "1.5rem",
                cursor: item.url ? "pointer" : "default",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!item.url) return;
                e.currentTarget.style.borderColor = COLORS.accent;
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                if (!item.url) return;
                e.currentTarget.style.borderColor = COLORS.mist;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    color: COLORS.ink,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </div>
                <StatusBadge status={item.status} />
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  color: COLORS.ghost,
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          );

          return (
            <FadeIn key={item.id} delay={index * 0.08}>
              {item.slug ? (
                <Link href={`/sandbox/${item.slug}`}>{cardContent}</Link>
              ) : item.url ? (
                <Link href={item.url} target="_blank">
                  {cardContent}
                </Link>
              ) : (
                cardContent
              )}
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
