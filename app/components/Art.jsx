import { useState } from "react";
import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import { COLORS, ART_PIECES } from "./constants.js";

function ArtCard({ piece, index, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const heightMap = {
    portrait: 500,
    landscape: 200,
    square: 400,
    fullbody: 800,
  };
  const height = heightMap[piece.aspect] || 280;
  const responsiveHeight = `clamp(220px, 28vw, ${height}px)`;
  const hasImage = Boolean(piece.src);

  return (
    <FadeIn delay={index * 0.07} style={{ breakInside: "avoid" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => hasImage && onOpen(piece)}
        onKeyDown={(event) => {
          if ((event.key === "Enter" || event.key === " ") && hasImage) {
            event.preventDefault();
            onOpen(piece);
          }
        }}
        role={hasImage ? "button" : undefined}
        tabIndex={hasImage ? 0 : -1}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          position: "relative",
          cursor: hasImage ? "zoom-in" : "default",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          transform: hovered ? "translateY(-4px)" : "none",
          boxShadow: hovered
            ? "0 16px 32px rgba(0,0,0,0.1)"
            : "0 2px 6px rgba(0,0,0,0.04)",
          breakInside: "avoid",
          marginBottom: "1.25rem",
        }}
      >
        <div
          style={{
            width: "100%",
            height: responsiveHeight,
            background: piece.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {hasImage ? (
            <img
              src={piece.src}
              alt={piece.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          ) : (
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: COLORS.ghost,
              }}
            >
              {piece.medium}
            </span>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(26,26,26,0.65)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "1.25rem",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              color: "#fff",
              marginBottom: 4,
            }}
          >
            {piece.title}
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "rgba(255,255,255,0.6)",
            }}
          >
            {piece.medium} — {piece.year}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Art() {
  const [filter, setFilter] = useState("Graphic Design");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const ART_FILTERS = ["Graphic Design", "Illustration", "All"];
  const filtered =
    filter === "All"
      ? ART_PIECES
      : ART_PIECES.filter((item) => item.medium === filter);
  const currentPiece =
    selectedIndex === null || !filtered[selectedIndex]
      ? null
      : filtered[selectedIndex];

  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + filtered.length - 1) % filtered.length);
  };

  const goToNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filtered.length);
  };

  return (
    <Section id="art">
      <SectionLabel>Art</SectionLabel>
      <FadeIn>
        <SectionTitle>Digital Illustration & Graphic Design</SectionTitle>
      </FadeIn>
      <FadeIn delay={0.05}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            color: COLORS.ghost,

            lineHeight: 1.7,
            marginBottom: "2rem",
          }}
        >
          Personal work — sketchbooks, digital illustration, and mixed-media
          experiments.
        </p>
      </FadeIn>
      <FadeIn
        delay={0.1}
        style={{
          marginBottom: "2.5rem",
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        {ART_FILTERS.map((option) => (
          <button
            key={option}
            onClick={() => {
              setFilter(option);
              setSelectedIndex(null);
            }}
            style={{
              padding: "6px 14px",
              borderRadius: 99,
              border: `1.5px solid ${filter === option ? COLORS.accent : COLORS.mist}`,
              background: filter === option ? COLORS.accentSoft : "none",
              color: filter === option ? COLORS.accent : COLORS.ghost,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              cursor: "pointer",
              transition: "all 0.2s",
              fontWeight: filter === option ? 600 : 400,
            }}
          >
            {option}
          </button>
        ))}
      </FadeIn>

      <div className="art-grid">
        {filtered.map((piece, index) => (
          <ArtCard
            key={piece.id}
            piece={piece}
            index={index}
            onOpen={() => openLightbox(index)}
          />
        ))}
      </div>

      {currentPiece && (
        <div
          onClick={closeLightbox}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 10, 10, 0.82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            zIndex: 2000,
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              maxWidth: "92vw",
              maxHeight: "92vh",
            }}
          >
            <button
              onClick={closeLightbox}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                zIndex: 1,
                border: "none",
                borderRadius: 999,
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                width: 38,
                height: 38,
                cursor: "pointer",
                fontSize: 22,
                lineHeight: 1,
              }}
            >
              ×
            </button>

            <button
              onClick={goToPrevious}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                border: "none",
                borderRadius: 999,
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                width: 42,
                height: 42,
                cursor: "pointer",
                fontSize: 20,
              }}
            >
              ←
            </button>

            <button
              onClick={goToNext}
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                border: "none",
                borderRadius: 999,
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                width: 42,
                height: 42,
                cursor: "pointer",
                fontSize: 20,
              }}
            >
              →
            </button>

            <img
              src={currentPiece.src}
              alt={currentPiece.title}
              style={{
                display: "block",
                maxWidth: "92vw",
                maxHeight: "92vh",
                borderRadius: 16,
                background: "#101828",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      )}

      <FadeIn delay={0.2} style={{ marginTop: "2rem" }}>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: "2rem",
          }}
        >
          <a
            href="https://whither.carrd.co/"
            target="_blank"
            rel="noopener noreferrer"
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
            View All Work
          </a>
        </div>
      </FadeIn>
    </Section>
  );
}
