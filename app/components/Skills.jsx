import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import { COLORS, SKILLS } from "./constants.js";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionLabel>Skills</SectionLabel>
      <FadeIn>
        <SectionTitle>What I Work With</SectionTitle>
      </FadeIn>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.5rem",
        }}
      >
        {SKILLS.map((group, index) => (
          <FadeIn key={group.group} delay={index * 0.1}>
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: COLORS.accent,
                  marginBottom: "1.25rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {group.group}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {group.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: "6px 14px",
                      background: COLORS.mist,
                      borderRadius: 6,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      color: COLORS.ink,
                      margin: "0 6px 6px 0",
                      transition: "background 0.2s, color 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = COLORS.accentSoft;
                      e.currentTarget.style.color = COLORS.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = COLORS.mist;
                      e.currentTarget.style.color = COLORS.ink;
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
