const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const styleToken = (token) => {
  if (!token) return "";

  if (
    /^(const|let|var|function|return|if|else|for|while|new|import|from|export|default|await|async|class|extends|try|catch|finally|throw|break|continue|switch|case|typeof|instanceof|true|false|null|undefined|console|log)$/i.test(
      token,
    )
  ) {
    return `<span style="color:#7dd3fc">${token}</span>`;
  }

  if (/^".*"$|^'.*'$|^`.*`$/.test(token)) {
    return `<span style="color:#fbbf7b">${token}</span>`;
  }

  if (/^\d+$/.test(token)) {
    return `<span style="color:#c4b5fd">${token}</span>`;
  }

  if (/^(\/\/.*|\/\*[\s\S]*?\*\/)$/.test(token)) {
    return `<span style="color:#86efac">${token}</span>`;
  }

  if (/^[{}()[\];=.+\-*/<>!&|,:]+$/.test(token)) {
    return `<span style="color:#cbd5e1">${token}</span>`;
  }

  if (/^[A-Za-z_$][\w$]*$/.test(token)) {
    return `<span style="color:#e2e8f0">${token}</span>`;
  }

  return `<span style="color:#e2e8f0">${token}</span>`;
};

export default function Code({
  title = "snippet.js",
  code = `const greet = (name) => {
  return "Hello, " + name + "!";
};

console.log(greet("world"));`,
  language = "javascript",
  onChange,
  readOnly = false,
}) {
  const languageLabel = language ? language.toUpperCase() : "CODE";

  const renderHighlightedCode = (value) => {
    const tokens = value.split(
      /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|for|while|new|import|from|export|default|await|async|class|extends|try|catch|finally|throw|break|continue|switch|case|typeof|instanceof|true|false|null|undefined|console|log)\b|\d+|[{}()[\];=.+\-*/<>!&|,:])/gm,
    );

    return tokens.map((token) => styleToken(escapeHtml(token))).join("");
  };

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 14,
        overflow: "hidden",
        border: "1px solid rgba(148, 163, 184, 0.35)",
        boxShadow: "0 16px 40px rgba(15, 23, 42, 0.18)",
        background: "#0f172a",
        fontFamily: "'JetBrains Mono', 'SFMono-Regular', Consolas, monospace",
        margin: "1.5rem 0",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "0.75rem 1rem",
          background: "linear-gradient(180deg, #e5e7eb 0%, #d7dde5 100%)",
          borderBottom: "1px solid rgba(15, 23, 42, 0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#f87171",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#fbbf24",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#4ade80",
              display: "inline-block",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#334155",
            fontWeight: 600,
          }}
        >
          <span>{title}</span>
          <span
            style={{
              padding: "0.15rem 0.45rem",
              borderRadius: 999,
              background: "rgba(15, 23, 42, 0.08)",
              color: "#475569",
              fontSize: 10,
            }}
          >
            {languageLabel}
          </span>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          background: "#0f172a",
        }}
      >
        <pre
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: renderHighlightedCode(code || ""),
          }}
          style={{
            margin: 0,
            padding: "1rem 1.1rem",
            fontSize: 14,
            lineHeight: 1.7,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            color: "#e2e8f0",
            fontFamily:
              "'JetBrains Mono', 'SFMono-Regular', Consolas, monospace",
            pointerEvents: "none",
          }}
        />

        <textarea
          value={code}
          readOnly={readOnly}
          onChange={onChange}
          spellCheck={false}
          aria-label={title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            resize: "vertical",
            border: 0,
            outline: "none",
            background: "transparent",
            color: "transparent",
            caretColor: "#e2e8f0",
            fontSize: 14,
            lineHeight: 1.7,
            padding: "1rem 1.1rem",
            fontFamily:
              "'JetBrains Mono', 'SFMono-Regular', Consolas, monospace",
            tabSize: 2,
            whiteSpace: "pre-wrap",
            overflow: "auto",
            boxSizing: "border-box",
            colorScheme: "dark",
            cursor: readOnly ? "default" : "text",
          }}
        />
      </div>
    </div>
  );
}
