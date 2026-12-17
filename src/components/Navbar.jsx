import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight, FiDownload } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-12 py-4 md:py-5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Divyanshu Shukla - Home"
          className="group flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF5C]"
        >
          <img
            src="/profile.webp"
            alt="Divyanshu Shukla"
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border-2 border-[#B6FF5C]/50 object-cover transition-all duration-300 group-hover:scale-105 group-hover:border-[#B6FF5C] group-hover:shadow-[0_0_18px_rgba(182,255,92,0.25)]"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-9 bg-white/[0.04] border border-white/10 rounded-full px-7 xl:px-8 py-3 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 hover:text-[#B6FF5C] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          className="hidden lg:flex items-center gap-2 bg-[#B6FF5C] text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-white transition-all duration-300"
        >
          Let's Talk <FiArrowUpRight />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-4 p-6 bg-[#111311]/95 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl"
          >
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="py-3 text-gray-300 hover:text-[#B6FF5C] border-b border-white/[0.05] last:border-0 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            {/* Mobile Contact Button */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 bg-[#B6FF5C] text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-white transition-all duration-300"
            >
              Let's Talk <FiArrowUpRight />
            </a>

            {/* Mobile CV Download */}
            <a
              href="/my_Resume.pdf"
              download="Divyanshu_Shukla_CV.pdf"
              className="flex items-center justify-center gap-3 border border-white/20 text-white px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm sm:text-base hover:border-[#B6FF5C] hover:text-[#B6FF5C] transition-all duration-300"
            >
              Download CV
              <FiDownload />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
