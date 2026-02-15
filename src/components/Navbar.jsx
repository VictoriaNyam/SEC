import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) => (isActive ? "navLink active" : "navLink");

export default function Navbar() {
  return (
    <header className="navBar">
      <div className="container">
        <div className="navInner">
          <div className="brand">
            <div className="brandMark">SEC</div>
            <div className="brandText">
              <div className="brandName">Sasiaro Engineering Consultants Ltd</div>
              <div className="brandTagline">
                Project Management and Civil/Structural Engineering Consultants
              </div>
            </div>
          </div>

          <nav className="navLinks">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/services" className={linkClass}>Services</NavLink>
            <NavLink to="/projects" className={linkClass}>Projects</NavLink>
            <NavLink to="/team" className={linkClass}>Team</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
