import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Hide", path: "/hide" },
  { name: "Reveal", path: "/reveal" },
  { name: "About", path: "/about" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#431194]/40 bg-[#0B0616]/97 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <NavLink
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#baa1d5]/30 bg-[#431194]/30 shadow-[0_0_20px_rgba(67,17,148,0.45)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_35px_rgba(67,17,148,0.75)]">

            <span className="text-lg font-bold text-[#e8d5b5]">
              P
            </span>

          </div>

          <div>
            <h1 className="bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-xl font-bold tracking-wide text-transparent sm:text-2xl">
              PixelCipher
            </h1>

            <p className="hidden text-[11px] tracking-[0.25em] text-[#baa1d5] sm:block">
              SECURE STEGANOGRAPHY
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#431194]/40 text-[#fffade] shadow-[0_0_20px_rgba(67,17,148,0.4)] border border-[#baa1d5]/20"
                    : "text-[#baa1d5] hover:bg-[#431194]/20 hover:text-[#fffade]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
                <a href="https://github.com/Kruparth08" target="_blank"
                 rel="noopener noreferrer"
                 className="text-[#baa1d5] transition hover:text-[#fffade]" 
                >
               <FaGithub size={24} />
               </a>
          
                <a
                 href="https://www.linkedin.com/in/kruparthsinh-kher-1a2a26343/"
                  target="_blank"
                  rel="noopener noreferrer"
                 className="text-[#baa1d5] transition hover:text-[#fffade]"
               >
                <FaLinkedin size={24} />
               </a>
             </div>  
          </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-xl border border-[#431194]/40 bg-[#431194]/20 p-2 text-[#e8d5b5] transition-all duration-300 hover:bg-[#431194]/40 hover:shadow-[0_0_15px_rgba(67,17,148,0.5)] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-96 border-t border-[#431194]/40"
            : "max-h-0"
        }`}
      >
        <div className="bg-[#12091F]/95 backdrop-blur-xl px-5 py-4">

          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `mb-2 block rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border border-[#baa1d5]/20 bg-[#431194]/40 text-[#fffade]"
                    : "text-[#baa1d5] hover:bg-[#431194]/20 hover:text-[#fffade]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
                <a href="https://github.com/Kruparth08" target="_blank"
                 rel="noopener noreferrer"
                 className="text-[#baa1d5] transition hover:text-[#fffade]" 
                >
               <FaGithub size={24} />
               </a>
          
                <a
                 href="https://www.linkedin.com/in/kruparthsinh-kher-1a2a26343/"
                  target="_blank"
                  rel="noopener noreferrer"
                 className="text-[#baa1d5] transition hover:text-[#fffade]"
               >
                <FaLinkedin size={24} />
               </a>
             </div>  
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;