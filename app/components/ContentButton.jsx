export default function ContentButton({ label, url, newTab = false }) {
  if (!label || !url) return null;

  return (
    <a
      href={url}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0.75rem 0",
        padding: "0.8rem 1.1rem",
        borderRadius: 999,
        background: "#3D6FFF",
        color: "#fff",
        textDecoration: "none",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {label}
    </a>
  );
}
