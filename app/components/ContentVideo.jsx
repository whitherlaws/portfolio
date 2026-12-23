const getEmbedUrl = (src) => {
  try {
    const url = new URL(src);
    const hostname = url.hostname.replace("www.", "");

    if (hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    }

    if (hostname === "youtube.com" || hostname === "youtube-nocookie.com") {
      if (url.pathname === "/watch" && url.searchParams.get("v")) {
        return `https://www.youtube.com/embed/${url.searchParams.get("v")}`;
      }

      if (url.pathname.startsWith("/shorts/")) {
        return `https://www.youtube.com/embed/${url.pathname.split("/")[2]}`;
      }

      if (url.pathname.startsWith("/embed/")) return src;
    }

    if (hostname === "drive.google.com") {
      const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
      const fileId = fileMatch?.[1] || url.searchParams.get("id");
      if (fileId) return `https://drive.google.com/file/d/${fileId}/preview`;
    }
  } catch {
    return null;
  }

  return null;
};

export default function ContentVideo({
  src,
  poster,
  title = "Project video",
  controls = true,
  autoPlay = false,
  muted = false,
  loop = false,
}) {
  if (!src) return null;

  const embedUrl = getEmbedUrl(src);

  if (embedUrl) {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          margin: "1.5rem 0",
          overflow: "hidden",
          borderRadius: 18,
          background: "#101828",
        }}
      >
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>
    );
  }

  return (
    <video
      src={src}
      poster={poster}
      title={title}
      controls={controls}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline
      preload="metadata"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        maxHeight: 560,
        objectFit: "contain",
        borderRadius: 18,
        margin: "1.5rem 0",
        background: "#101828",
      }}
    />
  );
}
