import React from 'react';
import { FiTrendingUp, FiZap, FiHeart } from 'react-icons/fi';

const Achievements = () => {
  const achievements = [
    {
      icon: <FiTrendingUp />,
      metric: '50%',
      title: 'Faster Development',
      description:
        'Designed and shipped a reusable React component library that halved feature delivery timelines across 3 engineering teams.',
      color: '#7C3AED',
    },
    {
      icon: <FiZap />,
      metric: '99%',
      title: 'Lighthouse Performance',
      description:
        'Consistently achieved near-perfect Performance (99%) and Accessibility (98%) audit scores on production enterprise websites.',
      color: '#06B6D4',
    },
    {
      icon: <FiHeart />,
      metric: '25+',
      title: 'Open-Source Contributions',
      description:
        'Actively contributed patches, bug fixes, and module improvements to the Drupal open-source community.',
      color: '#F59E0B',
    },
  ];

  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Impact</span>
          <h2 className="section-title">
            Key <span className="text-gradient">Achievements</span>
          </h2>
        </div>

        <div className="row g-4">
          {achievements.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="achievement-card">
                <div
                  className="achievement-icon"
                  style={{ color: item.color, borderColor: item.color + '33' }}
                >
                  {item.icon}
                </div>
                <div className="achievement-metric" style={{ color: item.color }}>
                  {item.metric}
                </div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-text">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
