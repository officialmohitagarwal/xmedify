import "./Footer.css";
import logo from "../../assets/logo.png";

import { FaFacebookF, FaTwitter, FaYoutube, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-top">

        {/* Left Section */}
        <div className="footer-left">
          <div className="footer-logo">
            <img src={logo} alt="Medify" />
            
          </div>

          <div className="social-icons">
            <span><FaFacebookF /></span>
            <span><FaTwitter /></span>
            <span><FaYoutube /></span>
            <span><FaPinterestP /></span>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footer-links">
          <ul>
            <li>About Us</li>
            <li>Our Pricing</li>
            <li>Our Gallery</li>
            <li>Appointment</li>
            <li>Privacy Policy</li>
          </ul>

          <ul>
            <li>Orthology</li>
            <li>Neurology</li>
            <li>Dental Care</li>
            <li>Opthalmology</li>
            <li>Cardiology</li>
          </ul>

          <ul>
            <li>About Us</li>
            <li>Our Pricing</li>
            <li>Our Gallery</li>
            <li>Appointment</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container">
          <hr />
          <p>
            Copyright ©2023 Surya Nursing Home.com. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
