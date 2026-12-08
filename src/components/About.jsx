import React from 'react';
import { FiCode, FiLayers, FiUsers, FiZap } from 'react-icons/fi';

const About = () => {
  const highlights = [
    {
      icon: <FiCode />,
      title: 'Frontend Expert',
      description:
        'Specialized in React.js, JavaScript ES6+, and modern CSS with 3+ years of hands-on production experience.',
    },
    {
      icon: <FiLayers />,
      title: 'Component Architecture',
      description:
        'Built a reusable library of 40+ modular React components, cutting development time by 50% across 3 teams.',
    },
    {
      icon: <FiZap />,
      title: 'Performance First',
      description:
        'Consistently achieve Google Lighthouse scores of 97–99 through code splitting, lazy loading, and critical CSS.',
    },
    {
      icon: <FiUsers />,
      title: 'Team Leadership',
      description:
        'Led frontend and QA teams as primary client contact, delivering projects on time with zero critical defects.',
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">
            Crafting Pixel-Perfect,{' '}
            <span className="text-gradient">High-Performance</span> Web Experiences
          </h2>
          <p className="section-subtitle">
            I'm a Frontend Engineer passionate about building scalable, accessible, and
            performant web applications. With experience spanning enterprise-level corporate
            websites, headless CMS architectures, and reusable component systems, I bring
            both technical depth and a keen eye for design to every project.
          </p>
        </div>

        <div className="row g-4">
          {highlights.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="about-card">
                <div className="about-card-icon">{item.icon}</div>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-text">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
