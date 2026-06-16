import { Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/apps", label: "Apps" },
  { to: "/installation", label: "Installation" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img src="/assets/logo.png" alt="Hero Apps logo" />
          <span>HERO.IO</span>
        </Link>

        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`main-nav ${open ? "open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          className="contribute"
          href="https://github.com/ArafxTahsan"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} />
          Contribute
        </a>
      </div>
    </header>
  );
}
