import React from 'react';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';

const Experience = () => {
  const experiences = [
    {
      role: 'Software Developer',
      company: 'Innoraft Solutions Pvt. Ltd.',
      location: 'Jaipur, India',
      period: 'Nov 2023 – Oct 2026',
      type: 'Full-time',
      highlights: [
        'Spearheaded frontend development of 100+ responsive web pages for the Birlasoft corporate website using React.js, JavaScript (ES6+), HTML5, CSS3, SCSS, and Bootstrap.',
        'Architected a reusable React component library of 40+ modular UI components with React Hooks, Context, Redux Toolkit, and React Router — reducing development time by 50% across 3 teams.',
        'Engineered seamless frontend-backend integration by consuming Drupal JSON:API RESTful endpoints using Axios and Fetch API across the headless CMS architecture.',
        'Optimized Core Web Vitals and achieved Google Lighthouse scores of 97–99 by implementing Webpack code splitting, lazy loading, image compression, and critical CSS rendering.',
        'Served as the primary point of contact for the Birlasoft client, leading both the frontend and QA teams with zero critical post-launch defects.',
        'Led frontend code reviews and maintained Git version control workflows in an Agile environment.',
      ],
      tags: ['React.js', 'JavaScript', 'SCSS', 'Drupal', 'Bootstrap', 'Redux', 'REST API'],
    },
    {
      role: 'Software Development Intern',
      company: 'Innoraft Solutions Pvt. Ltd.',
      location: 'Jaipur, India',
      period: 'Jan 2023 – Oct 2023',
      type: 'Internship',
      highlights: [
        'Developed a custom Drupal 10 sub-theme built on Bootstrap Barrio base theme with responsive layouts, SCSS styling, and custom Twig templates.',
        'Built 30+ responsive, mobile-first web pages using Twig templating engine, SCSS, JavaScript, and Bootstrap framework.',
        'Configured and managed Drupal CMS content architecture including content types, paragraph types, media types, views, webforms, and taxonomy.',
        'Improved website performance, accessibility, and SEO — achieving 98% accessibility score and 99% SEO score through semantic HTML markup.',
      ],
      tags: ['Drupal 10', 'Twig', 'SCSS', 'Bootstrap', 'JavaScript', 'SEO'],
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Career</span>
          <h2 className="section-title">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle">
            Building enterprise-grade web applications and leading frontend teams at scale.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-company">
                      <FiBriefcase className="inline-icon" /> {exp.company}
                    </p>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-badge">{exp.type}</span>
                    <span className="timeline-period">
                      <FiCalendar className="inline-icon" /> {exp.period}
                    </span>
                    <span className="timeline-location">
                      <FiMapPin className="inline-icon" /> {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="timeline-highlights">
                  {exp.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className="timeline-tags">
                  {exp.tags.map((tag, i) => (
                    <span className="tech-tag" key={i}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
