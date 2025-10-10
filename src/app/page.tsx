import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "40px", fontSize: "2rem", color: "#333" }}>
        My App
      </h1>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          width: "100%",
          maxWidth: "300px",
        }}
      >
        <Link href="/camera">
          <button
            style={{
              width: "100%",
              padding: "16px 24px",
              fontSize: "18px",
              backgroundColor: "#007AFF",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "background-color 0.2s",
              minHeight: "48px", // Touch-friendly for mobile
            }}
          >
            📷 Camera
          </button>
        </Link>

        <Link href="/calendar">
          <button
            style={{
              width: "100%",
              padding: "16px 24px",
              fontSize: "18px",
              backgroundColor: "#34C759",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "background-color 0.2s",
              minHeight: "48px", // Touch-friendly for mobile
            }}
          >
            📅 Calendar
          </button>
        </Link>
      </nav>
    </div>
  );
}
