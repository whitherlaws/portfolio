import { COLORS } from "./constants.js";

export function Section({ children, id, className = "", style = {} }) {
  return (
    <section
      id={id}
      className={className}
      style={{
        minHeight: "100vh",
        padding: "5rem 4rem 5rem 0",
        borderBottom: `1px solid ${COLORS.mist}`,
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: COLORS.ghost,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: "1.5rem",
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children, style = {} }) {
  return (
    <h2
      style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: "clamp(2rem, 4vw, 3rem)",
        color: COLORS.ink,
        margin: "0 0 2rem",
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}
