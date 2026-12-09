import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        borderBottom: "1px solid #ddd",
        alignItems: "center",
      }}
    >
      <div>
        <Link to="/">Home</Link>{" "}
        <Link to="/post">Post Listing</Link>{" "}
        <Link to="/subscription">Subscription</Link>{" "}
        <Link to="/dashboard">Dashboard</Link>
      </div>

      {/* ✅ USER AVATAR */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src="https://i.pravatar.cc/40"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
          }}
        />
        <span>User</span>
      </div>
    </div>
  );
}