import { Link } from "react-router-dom";
import { PiTreeEvergreenDuotone } from "react-icons/pi";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <PiTreeEvergreenDuotone size={28} />
            <span>
              Root <em>&amp;</em> Ring
            </span>
          </div>
          <p>
            A tree adoption management system connecting people to real, named
            trees growing across Mumbai's forests, parks and roadsides.
          </p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/trees">Browse trees</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h4>Account</h4>
          <Link to="/login">Log in</Link>
          <Link to="/register">Create an account</Link>
          <Link to="/dashboard">My grove</Link>
        </div>

        <div className="footer__col">
          <h4>Reach us</h4>
          <p className="footer__contact"><FiMapPin /> Aarey Colony, Mumbai</p>
          <p className="footer__contact"><FiMail /> hello@rootandring.org</p>
          <p className="footer__contact"><FiPhone /> +91 98765 43210</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>&copy; {new Date().getFullYear()} Root &amp; Ring. By Ramchandra S. Parab</span>
      </div>
    </footer>
  );
}
