import { useEffect, useState } from "react";
import { Section, SectionLabel, SectionTitle } from "./Section.jsx";
import { FadeIn } from "./Primitives.jsx";
import { COLORS } from "./constants.js";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false); // เพิ่ม State สำหรับตอนกำลังส่งข้อมูล
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [emailError, setEmailError] = useState("");

  const isValidEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  useEffect(() => {
    if (!submitted) return;

    const timeout = window.setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [submitted]);

  const handleSubmit = async () => {
    // 1. ตรวจสอบอีเมล
    if (!isValidEmail(form.email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setEmailError("");

    // 2. ตรวจสอบว่าข้อมูลครบและไม่ได้กำลังส่งข้อมูลอยู่
    if (form.name && form.message && !isSending) {
      setIsSending(true);

      try {
        // 3. ยิง API ไปที่ Web3Forms
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "3a11e52d-838a-4227-8947-4a8393a61beb", // ⚠️ เปลี่ยนตรงนี้เป็น Key ของคุณ
            name: form.name,
            email: form.email,
            message: form.message,
            subject: "New message from your portfolio",
            from_name: form.name,
          }),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setSubmitted(true);
          setForm({ name: "", email: "", message: "" }); // ล้างค่าฟอร์ม
        } else {
          console.error("Web3Forms Error:", result);
          alert("Something went wrong: " + (result.message || "Unknown error"));
        }
      } catch (error) {
        console.error("Error sending form:", error);
        alert("Network error. Please check your connection and try again.");
      } finally {
        setIsSending(false); // คืนค่าปุ่มให้กลับมากดได้
      }
    }
  };

  const inputStyle = {
    padding: "0.875rem 1rem",
    border: `1.5px solid ${COLORS.mist}`,
    borderRadius: 8,
    fontFamily: "'Inter', sans-serif",
    fontSize: 14,
    background: COLORS.paper,
    outline: "none",
    transition: "border-color 0.2s",
    color: COLORS.ink,
    width: "100%",
    boxSizing: "border-box",
  };

  return (
    <Section
      id="contact"
      style={{ borderBottom: "none", minHeight: "80vh", paddingBottom: "5rem" }}
    >
      <SectionLabel>Contact</SectionLabel>
      <div
        className="two-col"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "start",
        }}
      >
        <div>
          <FadeIn>
            <SectionTitle>
              Let's make
              <br />
              something.
            </SectionTitle>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                color: "#555",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Open to freelance projects, collaborations, and interesting
              conversations. Response time: usually within a day.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  color: COLORS.ink,
                }}
              >
                krispoebaikul@gmail.com
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  color: COLORS.ink,
                }}
              >
                Edmonton, AB
              </div>
              <div
                style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}
              >
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: COLORS.accentSoft,
                    color: COLORS.accent,
                    fontSize: 16,
                    textDecoration: "none",
                  }}
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: COLORS.accentSoft,
                    color: COLORS.accent,
                    fontSize: 16,
                    textDecoration: "none",
                  }}
                  aria-label="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          {submitted ? (
            <div
              style={{
                padding: "2.5rem",
                background: COLORS.accentSoft,
                borderRadius: 16,
                border: `1px solid ${COLORS.mist}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 32, marginBottom: "1rem" }}>✓</div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 20,
                  color: COLORS.accent,
                }}
              >
                Message sent.
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: COLORS.ghost,
                  marginTop: 8,
                }}
              >
                I’ll be in touch.
              </div>
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    name: e.target.value,
                  }))
                }
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = COLORS.accent)
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = COLORS.mist)
                }
              />
              <input
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={(e) => {
                  setForm((current) => ({
                    ...current,
                    email: e.target.value,
                  }));
                  if (emailError) setEmailError("");
                }}
                style={{
                  ...inputStyle,
                  borderColor: emailError ? "#c2410c" : inputStyle.borderColor,
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = COLORS.accent)
                }
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = COLORS.mist;
                  if (!isValidEmail(form.email) && form.email) {
                    setEmailError("Please enter a valid email address.");
                  }
                }}
              />
              {emailError ? (
                <div
                  style={{
                    fontSize: 12,
                    color: "#c2410c",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {emailError}
                </div>
              ) : null}
              <textarea
                placeholder="Message"
                value={form.message}
                rows={5}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    message: e.target.value,
                  }))
                }
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = COLORS.accent)
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = COLORS.mist)
                }
              />
              <button
                onClick={handleSubmit}
                disabled={isSending} // ปิดปุ่มถ้ากำลังส่ง
                style={{
                  padding: "0.875rem",
                  background: COLORS.accent,
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  cursor:
                    form.name &&
                    form.message &&
                    isValidEmail(form.email) &&
                    !isSending
                      ? "pointer"
                      : "not-allowed",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  transition: "opacity 0.2s",
                  opacity:
                    form.name &&
                    form.message &&
                    isValidEmail(form.email) &&
                    !isSending
                      ? 1
                      : 0.5,
                }}
              >
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </div>
          )}
        </FadeIn>
      </div>
    </Section>
  );
}
