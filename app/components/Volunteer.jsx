import { Section, SectionLabel } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import MasonryGallery from "./MasonryGallery.jsx";
import { COLORS, VOLUNTEER_EXPERIENCE } from "./constants.js";

export default function Volunteer() {
  return (
    <Section id="volunteer">
      <SectionLabel>Volunteer Experience</SectionLabel>

      <FadeIn>
        <div style={{ display: "grid", gap: "2rem" }}>
          {VOLUNTEER_EXPERIENCE.map((exp, index) => (
            <div
              key={`${exp.role}-${index}`}
              style={{
                paddingBottom: "2rem",
                borderBottom: `1px solid ${COLORS.mist}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "1rem",
                  flexWrap: "wrap",
                  marginBottom: "0.35rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: COLORS.ink,
                  }}
                >
                  {exp.role}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    color: COLORS.ghost,
                  }}
                >
                  {exp.period}
                </div>
              </div>
              <div style={{ fontSize: 13, color: COLORS.ghost }}>
                {exp.company} <span aria-hidden="true">|</span> {exp.date}
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  color: "#555",
                  lineHeight: 1.7,
                  margin: "0.75rem 0 0",
                }}
              >
                {exp.desc}
              </p>
              {exp.achievements?.length > 0 && (
                <div style={{ marginTop: "1rem" }}>
                  <h3
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: 16,
                      color: COLORS.ink,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Achievements
                  </h3>
                  <ul
                    style={{
                      paddingLeft: "1.25rem",
                      color: "#555",
                      lineHeight: 1.7,
                    }}
                  >
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li key={`${achievement}-${achievementIndex}`}>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {exp.gallery?.length > 0 && (
                <MasonryGallery images={exp.gallery} />
              )}
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
