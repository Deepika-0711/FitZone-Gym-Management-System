import { Link } from "react-router-dom";
import { FaDumbbell, FaHome } from "react-icons/fa";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 20px",
        background: "var(--bg-main, #0f172a)",
        color: "#ffffff",
      }}
    >
      <FaDumbbell style={{ fontSize: "5rem", color: "#ff4d4d", marginBottom: "20px" }} />
      <h1 style={{ fontSize: "4rem", margin: "0", fontWeight: "900" }}>404</h1>
      <h2 style={{ fontSize: "1.8rem", margin: "10px 0 20px" }}>Page Not Found</h2>
      <p style={{ maxWidth: "500px", color: "#94a3b8", marginBottom: "30px" }}>
        The fitness zone you are looking for does not exist or has been moved. Let's get you back on track!
      </p>
      <Link
        to="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#ff4d4d",
          color: "#fff",
          padding: "12px 28px",
          borderRadius: "8px",
          fontWeight: "600",
          textDecoration: "none",
          transition: "all 0.3s ease",
        }}
      >
        <FaHome /> Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
