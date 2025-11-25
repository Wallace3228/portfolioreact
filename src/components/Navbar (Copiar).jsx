import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-md z-50">
      <div className="flex flex-wrap justify-between items-center px-4 py-2 sm:px-6 sm:py-3 md:py-4 gap-y-3">
        {/* Logo */}
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            closeMenu();
          }}
          className="text-lg sm:text-xl font-bold text-primary hover:text-blue-500"
        >
          Alex Matilla
        </button>

        {/* Botón Hamburguesa (solo en móvil) */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-700 dark:text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Menú en pantallas grandes */}
        <div className="hidden md:flex items-center gap-5 text-sm sm:text-base text-gray-700 dark:text-gray-200">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer hover:text-blue-500 bg-transparent border-none p-0"
          >
            Home
          </button>
          <Link
            to="projects"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-500"
            offset={-80}
          >
            Projects
          </Link>
          <Link
            to="about"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-500"
            offset={-80}
          >
            About
          </Link>
          <Link
            to="contact"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-500"
            offset={-80}
          >
            Contact
          </Link>
          <a
            href="/cv.pdf"
            download
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 whitespace-nowrap"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Menú móvil con animación */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 text-gray-700 dark:text-gray-200">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              closeMenu();
            }}
            className="hover:text-blue-500"
          >
            Home
          </button>
          <Link
            to="projects"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
            className="hover:text-blue-500"
          >
            Projects
          </Link>
          <Link
            to="about"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
            className="hover:text-blue-500"
          >
            About
          </Link>
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
            className="hover:text-blue-500"
          >
            Contact
          </Link>
          <a
            href="/cv.pdf"
            download
            onClick={closeMenu}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

