import React, { useState } from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { FiSend, FiCheckCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setIsSuccess(false);

    // EmailJS configuration - Get from environment variables or use defaults
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_your_service_id';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_your_template_id';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

    // Check if EmailJS is configured
    if (serviceId === 'service_your_service_id' || publicKey === 'your_public_key') {
      // Fallback to mailto if EmailJS is not configured
      const mailtoLink = `mailto:medagedararrbm@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.location.href = mailtoLink;
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
      return;
    }

    try {
      // Send email using EmailJS
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'medagedararrbm@gmail.com'
        },
        publicKey
      );

      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      // Fallback to mailto on error
      const mailtoLink = `mailto:medagedararrbm@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.location.href = mailtoLink;
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="section-title">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-info-card">
              <div className="info-icon">
                <HiMail />
              </div>
              <h3>Email</h3>
              <p>medagedararrbm@gmail.com</p>
              <a href="mailto:medagedararrbm@gmail.com" className="contact-link">
                Send Email
              </a>
            </div>

            <div className="contact-info-card">
              <div className="info-icon">
                <FaLinkedin />
              </div>
              <h3>LinkedIn</h3>
              <p>Connect with me</p>
              <a href="http://www.linkedin.com/in/rumal-medagedara" className="contact-link" target="_blank" rel="noopener noreferrer">
                Visit Profile
              </a>
            </div>

            <div className="contact-info-card">
              <div className="info-icon">
                <FaGithub />
              </div>
              <h3>GitHub</h3>
              <p>Check out my work</p>
              <a href="https://github.com/Rumal2002" className="contact-link" target="_blank" rel="noopener noreferrer">
                View Profile
              </a>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell me about your project or just say hello..."
                ></textarea>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {isSuccess && (
                <div className="success-message">
                  <FiCheckCircle /> Message sent successfully! I'll get back to you soon.
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

