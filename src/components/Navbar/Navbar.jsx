import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Navbar.css";


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/">
          <img src={logo} alt="logo" className="logo" />
        </Link>

        <div className="nav-links">
          <Link to="/">Find Doctors</Link>
          <Link to="/search">Hospitals</Link>
          <Link to="/search">Medicines</Link>
        </div>

        <Link to="/my-bookings">
          <button className="primary-btn">My Bookings</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
