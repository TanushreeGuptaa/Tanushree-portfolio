import React from 'react';
import { FiAward, FiBookOpen, FiMapPin, FiCalendar } from 'react-icons/fi';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Education</span>
          <h2 className="section-title">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="education-card">
              <div className="edu-icon-wrapper">
                <FiBookOpen size={28} />
              </div>
              <div className="edu-content">
                <h3 className="edu-degree">
                  Bachelor of Technology (B.Tech)
                </h3>
                <p className="edu-branch">Computer Science &amp; Engineering</p>
                <p className="edu-college">
                  <FiAward className="inline-icon" /> Swami Keshvanand Institute of
                  Technology, Management &amp; Gramothan (SKIT)
                </p>
                <div className="edu-meta">
                  <span>
                    <FiMapPin className="inline-icon" /> Jaipur, India
                  </span>
                  <span>
                    <FiCalendar className="inline-icon" /> Jul 2019 – Jun 2023
                  </span>
                </div>
                <div className="edu-cgpa">
                  <div className="cgpa-badge">
                    <span className="cgpa-value">9.40</span>
                    <span className="cgpa-total">/ 10.0</span>
                  </div>
                  <span className="cgpa-label">CGPA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
