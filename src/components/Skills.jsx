import React, { useState } from 'react';
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaBootstrap,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaAws,
  FaDrupal,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiWebpack,
  SiRedux,
  SiAxios,
  SiJsonwebtokens,
} from 'react-icons/si';
import { FiCpu, FiTerminal } from 'react-icons/fi';

const Skills = () => {
  const categories = [
    {
      id: 'frontend',
      name: 'Frontend',
      skills: [
        { name: 'React.js', icon: <FaReact />, level: 95 },
        { name: 'JavaScript (ES6+)', icon: <FaJs />, level: 95 },
        { name: 'HTML5', icon: <FaHtml5 />, level: 98 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 95 },
        { name: 'SCSS', icon: <FaSass />, level: 90 },
        { name: 'Redux Toolkit', icon: <SiRedux />, level: 85 },
      ],
    },
    {
      id: 'styling',
      name: 'Styling & UI',
      skills: [
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 90 },
        { name: 'Bootstrap', icon: <FaBootstrap />, level: 95 },
        { name: 'Swiper.js', icon: <FiCpu />, level: 80 },
        { name: 'shadcn/ui', icon: <FiCpu />, level: 80 },
        { name: 'Webpack', icon: <SiWebpack />, level: 75 },
        { name: 'Responsive Design', icon: <FaCss3Alt />, level: 95 },
      ],
    },
    {
      id: 'cms',
      name: 'CMS & APIs',
      skills: [
        { name: 'Drupal 10', icon: <FaDrupal />, level: 90 },
        { name: 'JSON:API', icon: <SiJsonwebtokens />, level: 85 },
        { name: 'REST APIs', icon: <SiAxios />, level: 90 },
        { name: 'Twig Templating', icon: <FiCpu />, level: 85 },
        { name: 'Axios / Fetch', icon: <SiAxios />, level: 90 },
        { name: 'Headless CMS', icon: <FiCpu />, level: 85 },
      ],
    },
    {
      id: 'devops',
      name: 'Cloud & Tools',
      skills: [
        { name: 'AWS (EC2, S3, ELB)', icon: <FaAws />, level: 75 },
        { name: 'Docker', icon: <FaDocker />, level: 70 },
        { name: 'Git', icon: <FaGitAlt />, level: 90 },
        { name: 'GitHub', icon: <FaGithub />, level: 90 },
        { name: 'Cursor / Claude Code', icon: <FiTerminal />, level: 80 },
        { name: 'Prompt Engineering', icon: <FiCpu />, level: 80 },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState('frontend');

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Proficient across the modern frontend ecosystem — from React component
            architecture to headless CMS integration and cloud deployment.
          </p>
        </div>

        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`skill-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="row g-4 mt-2">
          {activeCategory.skills.map((skill, index) => (
            <div className="col-6 col-md-4 col-lg-2" key={index}>
              <div className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <span className="skill-name">{skill.name}</span>
                <div className="skill-bar">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
