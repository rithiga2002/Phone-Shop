import { NavLink } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <nav style={{ background: "black", padding: "10px" }}>
      <NavLink to="/" style={{ color: "white", marginRight: "10px" }}>
        Home
      </NavLink>

      <NavLink to="/about" style={{ color: "white", marginRight: "10px" }}>
        About
      </NavLink>

      <NavLink to="/contact" style={{ color: "white", marginRight: "10px" }}>
        Contact
      </NavLink>

      <NavLink to="/cart" style={{ color: "yellow" }}>
        🛒 Cart ({cart.length})
      </NavLink>
    </nav>
  );
}

export default Navbar;