import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import { COLORS, EXPERIENCE } from "./constants.js";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionLabel>Experience</SectionLabel>
      <FadeIn>
        <SectionTitle>Where I've Been</SectionTitle>
      </FadeIn>

      <div style={{ maxWidth: 720 }}>
        {EXPERIENCE.map((exp, index) => (
          <FadeIn key={`${exp.role}-${index}`} delay={index * 0.12}>
            <div
              className="two-col"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 3fr",
                gap: "2rem",
                padding: "2rem 0",
                borderBottom: `1px solid ${COLORS.mist}`,
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    color: COLORS.ghost,
                  }}
                >
                  {exp.period}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    color: COLORS.ink,
                    marginTop: 4,
                    fontWeight: 500,
                  }}
                >
                  {exp.company}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: COLORS.ink,
                    marginBottom: 8,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {exp.role}
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    color: "#555",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {exp.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
