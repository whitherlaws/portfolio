import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn, SlideIn } from "./Primitives.jsx";
import { COLORS, SKILLS, EXPERIENCE } from "./constants.js";

export default function About() {
  return (
    <Section id="about">
      <SectionLabel>About</SectionLabel>
      <FadeIn>
        <SectionTitle>
          A creative who codes,
          <br />a developer who draws.
        </SectionTitle>
      </FadeIn>

      <div
        className="two-col"
        style={{
          display: "grid",
          gridTemplateColumns: ".5fr 1fr",
          gap: "4rem",
          alignItems: "start",
          marginTop: "2rem",
        }}
      >
        <FadeIn delay={0.2}>
          <div
            style={{
              background: COLORS.accentSoft,
              borderRadius: 16,
              padding: "2.5rem",
              height: "100%",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                color: COLORS.accent,
                marginBottom: "1.5rem",
              }}
            >
              Profile Image
            </div>
            <SlideIn delay={0.1} x={-16}>
              <div>
                <img
                  height={500}
                  src="/real-profile-image.jpg"
                  alt="Kris's profile"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </div>
            </SlideIn>
          </div>
        </FadeIn>

        <div>
          <FadeIn delay={0.1}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                color: "#444",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              I am Kris Poebaikul — a designer, developer, and creative
              technologist based in Edmonton. I build websites, I design user
              interfaces, and I create interactive experiences. My work spans
              from front-end development to interactive experiences in website.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                color: "#444",
                lineHeight: 1.8,
              }}
            >
              Outside client work I illustrate, edit video, and run experiments
              in my Sandbox — half-finished things I'm learning from. I believe
              craft lives in the details you almost don't notice.
            </p>
          </FadeIn>
        </div>
      </div>

      <div style={{ marginTop: "3rem", display: "grid", gap: "2.5rem" }}>
        <FadeIn delay={0.15}>
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: COLORS.accent,
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Skills
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {SKILLS.map((group) => (
                <div
                  key={group.group}
                  style={{
                    background: COLORS.paper,
                    border: `1px solid ${COLORS.mist}`,
                    borderRadius: 16,
                    padding: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11,
                      color: COLORS.accent,
                      marginBottom: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {group.group}
                  </div>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                  >
                    {group.items.map((item) => (
                      <span
                        key={item}
                        style={{
                          padding: "6px 12px",
                          background: COLORS.mist,
                          borderRadius: 999,
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 13,
                          color: COLORS.ink,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: COLORS.accent,
                marginBottom: "1rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Experience
            </div>
            <div style={{ display: "grid", gap: "1rem" }}>
              {EXPERIENCE.map((exp, index) => (
                <div
                  key={`${exp.role}-${index}`}
                  style={{
                    borderBottom: `1px solid ${COLORS.mist}`,
                    paddingBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "1rem",
                      flexWrap: "wrap",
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
                  <div
                    style={{
                      fontSize: 13,
                      color: COLORS.ghost,
                      marginTop: 4,
                    }}
                  >
                    {exp.company}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15,
                      color: "#555",
                      lineHeight: 1.7,
                      marginTop: "0.5rem",
                    }}
                  >
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
