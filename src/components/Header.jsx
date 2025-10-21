import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = useMemo(
    () => [
      { label: "Home",    target: "home" },
      { label: "Pricing", target: "pricing" },
      { label: "FAQ",     target: "faq" },
      { label: "Login",   target: null } // Login link that does nothing
    ],
    []
  );

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector(".header");
    const headerH = header ? header.offsetHeight : 0;
    const y = el.getBoundingClientRect().top + window.scrollY - (headerH + 8);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <header className="header">
      <div className="container nav-wrap">
        {/* Logo */}
        <motion.a
          href="#"
          className="logo"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={(e) => { e.preventDefault(); scrollToId("home"); }}
        >
          Logo here
        </motion.a>

        {/* Desktop nav */}
        <nav className="nav" aria-label="Primary">
          {links.map((l, i) => {
            const isLogin = l.label.toLowerCase() === 'login';
            return (
              <motion.a
                key={l.label}
                href={isLogin ? '#' : `#${l.target}`}
                className={`nav-link ${i === 0 ? "active" : ""}`}
                whileHover={{ y: -1 }}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  if (!isLogin) {
                    scrollToId(l.target);
                  }
                  // Login does nothing when clicked
                }}
              >
                {l.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="actions">
          <button className="search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
              <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Search</span>
          </button>

          {/* Open modal for Sign Up */}
          <a
            href="/signup"
            className="btn"
            onClick={(e) => { e.preventDefault(); navigate('/signup'); }}
          >
            Sign Up
          </a>

          {/* Hamburger (mobile) */}
          <button
            className="hamburger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span/><span/><span/>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="backdrop"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="mobile-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              <div className="mobile-head">
                <span className="logo">Logo here</span>
                <button className="close" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
              </div>

              <nav className="mobile-nav" aria-label="Mobile">
                {links.map((l) => {
                  const isLogin = l.label.toLowerCase() === 'login';
                  return (
                    <a
                      key={l.label}
                      href={isLogin ? '#' : `#${l.target}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        if (!isLogin) {
                          scrollToId(l.target);
                        }
                        // Login does nothing when clicked
                      }}
                    >
                      {l.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mobile-actions">
                <a
                  href="/signup"
                  className="btn"
                  onClick={(e)=>{ e.preventDefault(); setOpen(false); navigate('/signup'); }}
                >
                  Sign Up
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
