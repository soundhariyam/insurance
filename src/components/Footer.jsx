import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";
import logo from "../assets/logo.jpg";

function Footer() {
  return (
   <footer id="footer" className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="Trust Care Pro" className="footer-logo" />
            <div>
              <h3>TRUST CARE PRO</h3>
              <span>RELIABLE &amp; SECURE</span>
            </div>
          </div>

          <p className="footer-desc">
            Reliable and affordable insurance solutions for individuals, families, and businesses.
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
          </div>
        </div>

        <div>
          <h4>Insurance</h4>
          <ul>
            <li>Health Insurance</li>
            <li>Life Insurance</li>
            <li>Property Insurance</li>
            <li>Car Insurance</li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>News</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4>Resources</h4>
          <ul>
            <li>Blog</li>
            <li>FAQs</li>
            <li>Support</li>
          </ul>
        </div>

        <div>
          <h4>Newsletter</h4>

          <input
            type="email"
            placeholder="Your Email"
          />

          <button className="gold-btn">
            Subscribe
          </button>
        </div>
      </div>

      <div className="copyright">
        © 2024 Trust Care Pro Insurance. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;