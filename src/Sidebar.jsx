// Sidebar.jsx
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>
        <span>my</span>PORTFOLIO
      </h2>
      <ul>
        <li>
          <Link to="/">
            <i className="fa-solid fa-house" style={{ color: "#74C0FC" }} />
            Home
          </Link>
        </li>
        <li>
          <Link to="/about">
            <i className="fa-solid fa-address-card" style={{ color: "#74C0FC" }} />
            About
          </Link>
        </li>
        <li>
          <Link to="/profile">
            <i className="fa-solid fa-user" style={{ color: "#74C0FC" }} />
            Profile
          </Link>
        </li>
        <li>
          <Link to="/contact">
            <i className="fa-solid fa-headset" style={{ color: "#74C0FC" }} />
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
