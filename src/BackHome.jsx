export default function BackHome() {
  return (
    <div
      style={{
        width: "100%",
        padding: "12px",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <a
        href="https://technovahub.in/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "9px 15px",
          borderRadius: "999px",
          background: "linear-gradient(135deg, #ffffff, #f9fafb)",
          border: "1px solid #f1f5f9",
          color: "#1f2937",
          fontSize: "12px",
          fontWeight: 600,
          textDecoration: "none",
          boxShadow: "0 10px 30px rgba(15,23,42,0.15)",
          cursor: "pointer",
        }}
      >
        <span aria-hidden="true">&larr;</span>
        Back Home
      </a>
    </div>
  );
}