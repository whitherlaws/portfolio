"use client";

import { useState } from "react";
import { COLORS } from "./constants.js";

export default function ContentImage({ src, alt = "Project section image" }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!src) return null;

  return (
    <>
      <img
        src={src}
        alt={alt}
        onClick={() => setIsOpen(true)}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: 18,
          display: "block",
          margin: "1.5rem 0",
          cursor: "zoom-in",
        }}
      />

      {isOpen && (
        <div
          role="dialog"
          aria-label="Expanded project image"
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 10, 10, 0.82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          >
            <img
              src={src}
              alt={alt}
              style={{
                display: "block",
                maxWidth: "90vw",
                maxHeight: "90vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                borderRadius: 24,
              }}
            />
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close image preview"
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                border: "none",
                borderRadius: "50%",
                width: 40,
                height: 40,
                cursor: "pointer",
                background: "rgba(255,255,255,0.95)",
                color: COLORS.ink,
                fontSize: 18,
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
