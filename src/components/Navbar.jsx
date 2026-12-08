import React, { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar-custom ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-inner">
          <a href="#hero" className="navbar-logo">
            <span className="logo-bracket">&lt;</span>
            TG
            <span className="logo-bracket"> /&gt;</span>
          </a>

          <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleClick}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-cta-mobile">
              <a href="#contact" className="btn-primary-custom" onClick={handleClick}>
                Hire Me
              </a>
            </li>
          </ul>

          <a href="#contact" className="btn-primary-custom nav-cta-desktop">
            Hire Me
          </a>

          <button
            className="navbar-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
