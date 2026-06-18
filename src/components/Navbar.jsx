import { useState } from "react";
import logo from "../assets/logo.png";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-5 shadow-sm bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home">
            <img src={logo} alt="Logo" className="h-14 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              <li>
                <a href="#home" className="hover:text-red-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-red-500 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-red-500 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-red-500 transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-red-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Desktop Phone */}
          <div className="hidden md:block font-medium">
            +1 (234) 567-890
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="mt-4 md:hidden">
            <ul className="flex flex-col gap-4 border-t pt-4">
              <li>
                <a href="#home" onClick={() => setIsOpen(false)}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={() => setIsOpen(false)}>
                  About
                </a>
              </li>
              <li>
                <a href="#services" onClick={() => setIsOpen(false)}>
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => setIsOpen(false)}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" onClick={() => setIsOpen(false)}>
                  Contact
                </a>
              </li>

              <li className="pt-2 font-medium">
                +1 (234) 567-890
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;