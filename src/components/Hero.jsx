import React, { useState, useEffect } from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  const roles = [
    'Frontend Engineer',
    'React.js Developer',
    'UI/UX Enthusiast',
    'Performance Optimizer',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? current.substring(0, text.length - 1)
              : current.substring(0, text.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-gradient" />
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-8">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="badge-dot" />
                Available for opportunities
              </div>

              <h1 className="hero-title">
                Hi, I'm{' '}
                <span className="hero-name">Tanushree Gupta</span>
              </h1>

              <div className="hero-role">
                <span className="role-text">{text}</span>
                <span className="cursor">|</span>
              </div>

              <p className="hero-description">
                Results-oriented Frontend Engineer with <strong>3+ years</strong> of
                professional experience building high-performance, scalable web
                applications using <strong>React.js</strong>, JavaScript, and modern web
                technologies. Delivered <strong>130+ production-ready</strong> responsive
                web pages with Lighthouse scores of <strong>97–99</strong>.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn-primary-custom btn-lg">
                  View My Work <FiArrowRight className="btn-icon" />
                </a>
                <a href="#contact" className="btn-outline-custom btn-lg">
                  <FiDownload className="btn-icon" /> Get in Touch
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href="https://linkedin.com/in/tanushree-gupta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="mailto:tanushreegupta2201@gmail.com"
                  className="social-icon"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 d-none d-lg-flex justify-content-center">
            <div className="hero-visual">
              <div className="hero-card-stack">
                <div className="floating-card card-1">
                  <span className="card-number">130+</span>
                  <span className="card-label">Pages Built</span>
                </div>
                <div className="floating-card card-2">
                  <span className="card-number">97–99</span>
                  <span className="card-label">Lighthouse Score</span>
                </div>
                <div className="floating-card card-3">
                  <span className="card-number">40+</span>
                  <span className="card-label">Components</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
