"use client";

import { createPortal } from "react-dom";
import { useState } from "react";

export default function MasonryGallery({ images, maxHeight = 200 }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images?.length) return null;

  return (
    <>
      <div
        className="volunteer-gallery-desktop"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "2rem",
          marginTop: "1.25rem",
          textAlign: "left",
        }}
      >
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedImage(image)}
            aria-label={`View ${image.alt || "gallery image"}`}
            style={{
              display: "block",
              width: "fit-content",
              maxWidth: "100%",
              padding: 0,
              border: 0,
              background: "none",
              appearance: "none",
              textAlign: "left",
              cursor: "zoom-in",
            }}
          >
            <img
              src={image.src}
              alt={image.alt || "Gallery image"}
              style={{
                display: "block",
                width: "auto",
                maxWidth: "100%",
                height: "auto",
                maxHeight,
                borderRadius: 14,
              }}
            />
          </button>
        ))}
      </div>

      <div className="volunteer-gallery-mobile">
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (index) => (index - 1 + images.length) % images.length,
                )
              }
              aria-label="Previous image"
              style={{
                position: "absolute",
                left: 8,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                width: 36,
                height: 36,
                border: 0,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.9)",
                color: "#1A1A1A",
                cursor: "pointer",
              }}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((index) => (index + 1) % images.length)
              }
              aria-label="Next image"
              style={{
                position: "absolute",
                right: 8,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                width: 36,
                height: 36,
                border: 0,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.9)",
                color: "#1A1A1A",
                cursor: "pointer",
              }}
            >
              →
            </button>
          </>
        )}
        <button
          type="button"
          onClick={() => setSelectedImage(images[activeIndex])}
          aria-label={`View ${images[activeIndex].alt || "gallery image"}`}
          style={{
            display: "block",
            width: "100%",
            padding: 0,
            border: 0,
            background: "none",
            cursor: "zoom-in",
          }}
        >
          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt || "Gallery image"}
            style={{
              display: "block",
              width: "auto",
              maxWidth: "100%",
              height: "auto",
              maxHeight,
              margin: "0 auto",
              borderRadius: 14,
            }}
          />
        </button>
      </div>

      {selectedImage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setSelectedImage(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 2000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              background: "rgba(10, 10, 10, 0.82)",
            }}
          >
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                maxWidth: "92vw",
                maxHeight: "92vh",
              }}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt || "Expanded gallery image"}
                style={{
                  display: "block",
                  maxWidth: "92vw",
                  maxHeight: "92vh",
                  objectFit: "contain",
                  borderRadius: 16,
                }}
              />
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 40,
                  height: 40,
                  border: 0,
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.95)",
                  color: "#1A1A1A",
                  fontSize: 18,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
