"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#f1e6d3",
          color: "#211712",
        }}
        suppressHydrationWarning
      >
        <div style={{ maxWidth: "28rem", padding: "1.5rem", textAlign: "center" }}>
          <p style={{ letterSpacing: "0.2em", textTransform: "uppercase", color: "#9c3b2e", fontSize: "0.75rem" }}>
            Error
          </p>
          <h1 style={{ marginTop: "1rem", fontSize: "1.875rem", fontWeight: 600 }}>Mamanpazi</h1>
          <p style={{ marginTop: "1rem", color: "#4a3b2a", lineHeight: 1.6 }}>
            Something unexpected happened. Refresh to try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "2rem",
              padding: "0.625rem 1.25rem",
              borderRadius: "0.75rem",
              border: "none",
              background: "#211712",
              color: "#f1e6d3",
              cursor: "pointer",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
