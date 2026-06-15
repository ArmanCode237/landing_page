import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      name: "Inicio",
      to: "/",
    },
    {
      name: "Sobre mí",
      to: "/about",
    },
    {
      name: "Proyectos",
      to: "/projects",
    },
    {
      name: "Contacto",
      to: "/contact",
    },
  ];

  const closeMenu = () => setIsOpen(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 ${
      isActive
        ? "text-cyan-400"
        : "text-slate-300 hover:text-cyan-400"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold select-none"
        >
          <span className="text-cyan-400">&lt;</span>
          Armando
          <span className="text-cyan-400">/&gt;</span>
        </NavLink>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.to}
                className={navLinkClass}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Botón móvil */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-slate-200"
          aria-label="Abrir menú"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Menú móvil */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900">
          <ul className="flex flex-col p-6 gap-5">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}