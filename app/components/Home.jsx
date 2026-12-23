import { Section, SectionLabel } from "./Section.jsx";
import { FadeIn, AnimatedLetters } from "./Primitives.jsx";
import { COLORS } from "./constants.js";

export default function Home() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const backgroundUrl = "/side-profile.webp";
  return (
    <Section
      id="home"
      className="home-bg"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 4rem 0 0",
        minHeight: "100vh",
        "--home-background-image": `url(${backgroundUrl})`,
        backgroundOrigin: "border-box",
      }}
    >
      <SectionLabel>Portfolio — 2026</SectionLabel>
      <h1
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(3rem, 7vw, 6rem)",
          lineHeight: 1,
          color: COLORS.ink,
          margin: "0 0 1.5rem",
          letterSpacing: "-0.04em",
        }}
      >
        <AnimatedLetters text="Kris" />
        <br />
        <span className="home-surname" style={{ color: COLORS.accent }}>
          <span className="home-surname-part">
            <AnimatedLetters text="Poebai" />
          </span>
          <span className="home-surname-part">
            <AnimatedLetters text="kul." />
          </span>
        </span>
      </h1>

      <FadeIn delay={0.8}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: COLORS.ink,
            maxWidth: 480,
            lineHeight: 1.7,
            margin: "0 0 2.5rem",
          }}
        >
          Web designer & developer. I also draw, edit video, and make things
          that are hard to categorise.
        </p>
      </FadeIn>

      <FadeIn delay={1.1}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("projects")}
            style={{
              padding: "0.75rem 1.75rem",
              background: COLORS.accent,
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            View Work
          </button>
          <button
            onClick={() => scrollTo("contact")}
            style={{
              padding: "0.75rem 1.75rem",
              background: "none",
              color: COLORS.ink,
              border: `1.5px solid ${COLORS.mist}`,
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: 14,
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = COLORS.ink)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = COLORS.mist)
            }
          >
            Get in Touch
          </button>
        </div>
      </FadeIn>

      <FadeIn delay={1.4} style={{ marginTop: "4rem" }}>
        <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
          {[
            ["2+", "Years as a developer"],
            ["10+", "Years as an artist"],
            ["100+", "Projects"],
            ["10000+", "Followers across social media platforms"],
          ].map(([num, label]) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "2rem",
                  color: COLORS.ink,
                  letterSpacing: "-0.03em",
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: COLORS.ghost,
                  marginTop: 2,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
