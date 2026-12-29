import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Nav() {

  let location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className='container1'>
      <h3>Ravi's Portfolio</h3>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <Link className={`${location.pathname === "/" ? "active" : "li"}`} to="/">Home</Link>
        <Link className={`${location.pathname === "/about" ? "active" : "li"}`} to="/about" >About</Link>
        <Link className={`${location.pathname === "/project" ? "active" : "li"}`} to="/project">Projects</Link>
        <Link className={`${location.pathname === "/achievement" ? "active" : "li"}`} to="/achievement">Skills</Link>
        <Link className={`${location.pathname === "/feedback" ? "active" : "li"}`} to="/feedback">Feedback</Link>
      </div>
    </nav>

  )
}

export default Nav

