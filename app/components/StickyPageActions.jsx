"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COLORS } from "./constants.js";

const buttonStyle = {
  width: 60,
  height: 60,
  border: `1px solid ${COLORS.mist}`,
  borderRadius: "50%",
  background: "rgba(248, 247, 244, 0.94)",
  color: COLORS.ink,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 18,
  lineHeight: 1,
  textDecoration: "none",
  cursor: "pointer",
  boxShadow: "0 6px 18px rgba(26, 26, 26, 0.12)",
};

export default function StickyPageActions({ externalUrl, externalLabel }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const actionsRef = useRef(null);

  useEffect(() => {
    const collapseOnOutsidePointer = (event) => {
      if (!actionsRef.current?.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("pointerdown", collapseOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", collapseOnOutsidePointer);
    };
  }, []);

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      ref={actionsRef}
      aria-label="Page actions"
      className="sticky-page-actions"
      style={{
        position: "fixed",
        right: "1.5rem",
        bottom: "1.5rem",
        zIndex: 100,
        display: "flex",
        width: 60,
        height: 60,
      }}
    >
      <button
        type="button"
        className="sticky-page-actions-toggle"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        aria-label={isExpanded ? "Close page actions" : "Open page actions"}
        aria-expanded={isExpanded}
        title={isExpanded ? "Close page actions" : "Open page actions"}
        style={{ ...buttonStyle, background: COLORS.accent, color: "#fff" }}
      >
        {isExpanded ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="sticky-actions-button"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="sticky-actions-button"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 9h16.5m-16.5 6.75h16.5"
            />
          </svg>
        )}
      </button>

      <div
        className={`sticky-page-actions-list${isExpanded ? " is-expanded" : ""}`}
      >
        <button
          type="button"
          onClick={goToTop}
          aria-label="Go to top"
          title="Go to top"
          style={buttonStyle}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="sticky-actions-button"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"
            />
          </svg>
        </button>

        <Link
          href="/"
          aria-label="Back home"
          title="Back home"
          style={buttonStyle}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="sticky-actions-button"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
            />
          </svg>
        </Link>

        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={externalLabel || "Open project link"}
            title={externalLabel || "Open project link"}
            style={{ ...buttonStyle, background: COLORS.accent, color: "#fff" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="sticky-actions-button"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </a>
        )}
      </div>
    </nav>
  );
}
