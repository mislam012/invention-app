import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#1e293b",
        padding: "15px",
        color: "white",
        display: "flex",
        gap: "20px",
      }}
    >
      <h2 style={{ marginRight: "20px" }}>InventionApp</h2>

      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/history" style={{ color: "white" }}>History</Link>
      <Link to="/impact" style={{ color: "white" }}>Impact</Link>
      <Link to="/calculator" style={{ color: "white" }}>Calculator</Link>
    </nav>
  );
}