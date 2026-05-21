import { Link } from "react-router-dom";

function Header({ cart }) {
  return (
    <div
      style={{
        background: "#222",
        padding: "15px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>My Shop  ({cart.length})</h2>

      <nav>
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>
          Home
        </Link>

        <Link to="/about" style={{ color: "white", marginRight: "15px" }}>
          About
        </Link>

        <Link to="/contact" style={{ color: "white", marginRight: "15px" }}>
          Contact
        </Link>
      </nav>
    </div>
  );
}

export default Header;