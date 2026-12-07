
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img src={logo} alt="Coffee" />
        <h2>Coffee</h2>
      </div>

      <ul className="nav-links">
        <li className="active">Home</li>
        <li>About Us</li>
        <li>Menu</li>
        <li>Review</li>
        <li>Contact</li>
      </ul>

      <div className="nav-icons">

        <div className="search">
          <FiSearch />
        </div>

        <div className="cart">
          <FiShoppingCart />
          <span>2</span>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
