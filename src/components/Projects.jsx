import React from 'react';
import { FiExternalLink, FiArrowUpRight } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Birlasoft Corporate Website',
      subtitle: 'Enterprise Frontend Development',
      description:
        'Led the complete frontend development of Birlasoft\'s corporate website, delivering 100+ pixel-perfect responsive pages with a headless CMS architecture. Built a reusable component library that reduced development time by 50%.',
      tech: ['React.js', 'JavaScript (ES6+)', 'SCSS', 'Bootstrap', 'Drupal JSON:API', 'Redux Toolkit', 'Webpack'],
      metrics: [
        { label: 'Pages', value: '100+' },
        { label: 'Lighthouse', value: '97–99' },
        { label: 'Components', value: '40+' },
      ],
      status: 'Production',
      featured: true,
    },
    {
      title: 'Mahindra Website Revamp',
      subtitle: 'Internal Tools & Website Redesign',
      description:
        'Developed an internal gift card generation web application and revamped multiple web pages for Mahindra, designing reusable React components that improved code maintainability and UI consistency across the platform.',
      tech: ['React.js', 'JavaScript (ES6+)', 'React Router', 'HTML5', 'CSS3', 'Bootstrap'],
      metrics: [
        { label: 'Type', value: 'Revamp' },
        { label: 'Focus', value: 'UI/UX' },
        { label: 'SEO', value: 'Optimized' },
      ],
      status: 'Production',
      featured: false,
    },
    {
      title: 'Innoraft Production Web Properties',
      subtitle: 'Custom Drupal Theme Development',
      description:
        'Built a custom Drupal 10 sub-theme on Bootstrap Barrio, developing 30+ responsive mobile-first pages following component-based theme architecture. Achieved 98% accessibility and 99% SEO scores.',
      tech: ['Drupal 10', 'Twig', 'SCSS', 'JavaScript', 'Bootstrap', 'PHP'],
      metrics: [
        { label: 'Pages', value: '30+' },
        { label: 'Accessibility', value: '98%' },
        { label: 'SEO', value: '99%' },
      ],
      status: 'Production',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle">
            Enterprise-level web applications built for performance, scalability, and
            exceptional user experience.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className={`project-card ${project.featured ? 'project-featured' : ''}`}
              key={index}
            >
              <div className="project-card-inner">
                <div className="project-header">
                  <div>
                    <span
                      className={`project-status ${
                        project.status === 'Production' ? 'status-live' : ''
                      }`}
                    >
                      <span className="status-dot" />
                      {project.status}
                    </span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>
                  {/* <FiArrowUpRight className="project-arrow" /> */}
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-metrics">
                  {project.metrics.map((metric, i) => (
                    <div className="metric" key={i}>
                      <span className="metric-value">{metric.value}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span className="tech-tag" key={i}>
                      {t}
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

export default Projects;
