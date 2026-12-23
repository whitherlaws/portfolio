import { NAV_ITEMS } from "./constants.js";
import { COLORS } from "./constants.js";

export default function Nav({ current, onNav }) {
  return (
    <>
      <nav
        className="desktop-nav"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          width: 200,
          background: COLORS.paper,
          borderRight: `1px solid ${COLORS.mist}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2.5rem 0",
          zIndex: 100,
        }}
      >
        <div>
          <div
            style={{
              padding: "0 2rem 2.5rem",
              borderBottom: `1px solid ${COLORS.mist}`,
            }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 18,
                color: COLORS.ink,
                letterSpacing: "-0.02em",
              }}
            >
              Kris Poebaikul
            </div>
            <div
              style={{
                fontSize: 12,
                color: COLORS.ghost,
                marginTop: 4,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              Designer &amp; Developer
            </div>
          </div>
          <ul style={{ listStyle: "none", margin: "1.5rem 0 0", padding: 0 }}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onNav(item.id)}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    padding: "0.6rem 2rem",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    color: current === item.id ? COLORS.accent : COLORS.ink,
                    fontWeight: current === item.id ? 600 : 400,
                    borderLeft:
                      current === item.id
                        ? `2px solid ${COLORS.accent}`
                        : "2px solid transparent",
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div
          style={{
            padding: "0 2rem",
            fontSize: 11,
            color: COLORS.ghost,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          © 2025
        </div>
      </nav>

      <nav
        className="mobile-nav"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          background: COLORS.paper,
          borderTop: `1px solid ${COLORS.mist}`,
          display: "none",
          alignItems: "center",
          justifyContent: "space-around",
          zIndex: 100,
          padding: "0 0.5rem",
        }}
      >
        {NAV_ITEMS.slice(0, 6).map((item) => (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: 11,
              fontFamily: "'Inter', sans-serif",
              color: current === item.id ? COLORS.accent : COLORS.ghost,
              fontWeight: current === item.id ? 600 : 400,
              padding: "4px 6px",
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </>
  );
}
