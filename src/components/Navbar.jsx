import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { NavLink, Link, useLocation } from "react-router-dom"
import { navLinks } from "../data/content"
import BrandLogo from "./BrandLogo"
import ThemeToggle from "./ThemeToggle"

const linkClass = ({ isActive }) =>
  `text-xs uppercase tracking-[0.22em] transition ${isActive ? "text-champagne" : "text-white/85 hover:text-champagne"}`

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="site-nav">
      <div className="luxury-container flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          className="block w-[170px] transition hover:opacity-90 sm:w-[225px] md:w-[250px]"
          aria-label="TOM MONDALO home"
        >
          <BrandLogo variant="light" withTagline />
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav className="flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="px-2.5 py-2 text-[9px]" />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/40 text-white"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="text-lg">{menuOpen ? "x" : "☰"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="site-nav-panel md:hidden"
          >
            <div className="luxury-container flex flex-col py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `border-b border-white/10 py-3 text-xs uppercase tracking-[0.25em] ${
                      isActive ? "text-champagne" : "text-white/90"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
