"use client";

import { useState } from "react";
import { COLORS } from "./constants.js";

// Extracted button styles to reduce redundancy
const navButtonStyle = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  border: "none",
  borderRadius: "50%",
  width: 38,
  height: 38,
  cursor: "pointer",
  background: "rgba(255,255,255,0.9)",
  color: COLORS.ink,
  zIndex: 2,
};

export default function Gallery({
  images,
  title,
  description,
  showControls = true,
  initialIndex = 0,
  height = 400,
  borderRadius = 20,
  containerStyle = {},
  imageStyle = {},
  className,
}) {
  const [index, setIndex] = useState(initialIndex);
  const [transitionDirection, setTransitionDirection] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const normalizedImages = (images || []).map((image, i) =>
    typeof image === "string"
      ? { src: image, alt: `Gallery image ${i + 1}` }
      : image,
  );

  if (!normalizedImages.length) return null;

  const changeTo = (nextIndex, direction = 1) => {
    if (nextIndex === index) return;
    setHasInteracted(true);
    setTransitionDirection(direction);
    setIndex(nextIndex);
    setSelectedImage((currentSelection) =>
      currentSelection ? normalizedImages[nextIndex] : null,
    );
  };

  const next = () => {
    changeTo((index + 1) % normalizedImages.length, 1);
  };

  const prev = () => {
    changeTo(
      (index - 1 + normalizedImages.length) % normalizedImages.length,
      -1,
    );
  };

  const closePreview = () => setSelectedImage(null);

  const currentImage = normalizedImages[index] || normalizedImages[0];
  const animationName =
    transitionDirection > 0 ? "gallerySlideInRight" : "gallerySlideInLeft";

  // Only apply animation if the user has clicked next/prev
  const animation = hasInteracted ? `${animationName} 0.45s ease` : "none";

  return (
    <>
      <div
        className={className}
        style={{ marginBottom: "2rem", ...containerStyle }}
      >
        {(title || description) && (
          <div style={{ marginBottom: "0.75rem" }}>
            {title && (
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: COLORS.ink,
                  marginBottom: "0.25rem",
                }}
              >
                {title}
              </div>
            )}
            {description && (
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: "#555",
                  lineHeight: 1.6,
                }}
              >
                {description}
              </div>
            )}
          </div>
        )}

        <div
          style={{
            borderRadius,
            overflow: "hidden",
            background: COLORS.mist,
            padding: "1rem",
          }}
        >
          <div style={{ position: "relative" }}>
            <img
              className="gallery-main-image"
              key={`${currentImage.src}-${index}`}
              src={currentImage.src}
              alt={currentImage.alt || currentImage.title || "Gallery image"}
              onClick={() => setSelectedImage(currentImage)}
              style={{
                width: "100%",
                height,
                objectFit: "contain",
                display: "block",
                borderRadius: 18,
                animation,
                willChange: "transform, opacity",
                cursor: "zoom-in",
                ...imageStyle,
              }}
            />

            {showControls && normalizedImages.length > 1 && (
              <>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    prev();
                  }}
                  style={{ ...navButtonStyle, left: 12 }}
                >
                  ←
                </button>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    next();
                  }}
                  style={{ ...navButtonStyle, right: 12 }}
                >
                  →
                </button>

                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    marginTop: "0.75rem",
                    justifyContent: "center",
                  }}
                >
                  {normalizedImages.map((image, dotIndex) => (
                    <button
                      key={`${image.src}-${dotIndex}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        changeTo(dotIndex, dotIndex > index ? 1 : -1);
                      }}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        border: "none",
                        padding: 0,
                        background:
                          dotIndex === index ? COLORS.accent : "#d0d0d0",
                        cursor: "pointer",
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          onClick={closePreview}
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
              width: "100%",
            }}
          >
            <img
              src={selectedImage.src}
              alt={
                selectedImage.alt ||
                selectedImage.title ||
                "Expanded gallery image"
              }
              style={{
                width: "100%",
                height: "100%",
                maxHeight: "90vh",
                objectFit: "contain",
                borderRadius: 24,
                display: "block",
              }}
            />
            {normalizedImages.length > 1 && (
              <>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous gallery image"
                  style={{ ...navButtonStyle, left: 12 }}
                >
                  ←
                </button>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    next();
                  }}
                  aria-label="Next gallery image"
                  style={{ ...navButtonStyle, right: 12 }}
                >
                  →
                </button>
              </>
            )}
            <button
              onClick={closePreview}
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

      <style>{`
        @keyframes gallerySlideInRight {
          from { transform: translateX(24px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes gallerySlideInLeft {
          from { transform: translateX(-24px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}
