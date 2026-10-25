import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { PiTreeEvergreenDuotone } from "react-icons/pi";
import { HiMenu, HiX } from "react-icons/hi";
import { useAuth } from "../context/AuthContext.jsx";
import "./Navbar.css";

const links = [
  { to: "/trees", label: "Adopt a tree" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="nav">
      <div className="container nav__inner">
        <NavLink to="/" className="nav__brand" onClick={() => setOpen(false)}>
          <PiTreeEvergreenDuotone size={30} />
          <span>
            Root <em>&amp;</em> Ring
          </span>
        </NavLink>

        <nav className={`nav__links ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}

          <div className="nav__auth">
            {user ? (
              <>
                <NavLink to="/dashboard" className="nav__link" onClick={() => setOpen(false)}>
                  My grove
                </NavLink>
                <button className="btn btn-ghost nav__btn" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="nav__link" onClick={() => setOpen(false)}>
                  Log in
                </NavLink>
                <NavLink to="/register" className="btn btn-primary nav__btn" onClick={() => setOpen(false)}>
                  Get started
                </NavLink>
              </>
            )}
          </div>
        </nav>

        <button className="nav__toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>
    </header>
  );
}
