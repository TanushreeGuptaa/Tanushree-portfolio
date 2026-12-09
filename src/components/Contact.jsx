import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:tanushreegupta2201@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.open(mailtoLink, '_blank');
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      label: 'Email',
      value: 'tanushreegupta2201@gmail.com',
      href: 'mailto:tanushreegupta2201@gmail.com',
    },
    // {
    //   icon: <FiPhone />,
    //   label: 'Phone',
    //   value: '+91-75432850068990999849',
    //   href: 'tel:+9177658500548897568849',
    // },
    {
      icon: <FiMapPin />,
      label: 'Location',
      value: 'Jaipur, India',
      href: null,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Connect</span>
          <h2 className="section-title">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="section-subtitle">
            Interested in working together? Let's talk about your project.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="contact-info-wrapper">
              {contactInfo.map((info, index) => (
                <div className="contact-info-item" key={index}>
                  <div className="contact-info-icon">{info.icon}</div>
                  <div>
                    <span className="contact-info-label">{info.label}</span>
                    {info.href ? (
                      <a href={info.href} className="contact-info-value">
                        {info.value}
                      </a>
                    ) : (
                      <span className="contact-info-value">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}

              <div className="contact-socials">
                <span className="contact-socials-label">Find me on</span>
                <div className="contact-social-links">
                  <a
                    href="https://www.linkedin.com/in/tanushree-gupta-27010a22a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href="https://github.com/TanushreeGuptaa"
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
                    <FiMail />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Collaboration"
                      required
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-primary-custom btn-lg btn-full">
                    <FiSend className="btn-icon" /> Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
