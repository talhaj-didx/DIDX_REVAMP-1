import React, { useRef } from 'react'
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaSkype, 
  FaWhatsapp, 
  FaClock, 
  FaLinkedin, 
  FaTwitter, 
  FaFacebook 
} from 'react-icons/fa'
import Lottie from 'lottie-react'
import BreadCrumb from '../components/BreadCrumbs'
import { FooterSection } from '../components/footerSection'
import contactAnimation from '../lottie/Contact Us.json'
import { useGSAP } from '@gsap/react'
import { gsap } from "gsap";
import { useApi } from "../hooks/useApi";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactUsSection } from '../services/dataServices'
import { useContactForm } from '../hooks/useContactForm'

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const getIconComponent = (iconName) => {
  const iconMap = {
    'FaMapMarkerAlt': FaMapMarkerAlt,
    'FaPhone': FaPhone,
    'FaEnvelope': FaEnvelope,
    'FaSkype': FaSkype,
    'FaWhatsapp': FaWhatsapp,
    'FaClock': FaClock,
    'FaLinkedin': FaLinkedin,
    'FaTwitter': FaTwitter,
    'FaFacebook': FaFacebook
  };
  
  return iconMap[iconName] || FaPhone; // Default to FaPhone if icon not found
};

const ContactPage = () => {
  const lottieRef = useRef(null)
  const rootRef = useRef();
  const formRef = useRef();

  const { data, isLoading, error} = useApi({
    queryKey:"contact-us",
    queryFn: contactUsSection
  });

  const {data: contactsData} = data ?? {}
  
  // Contact form hook
  const {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleInputChange,
    handleSubmit
  } = useContactForm();
  
  
      useGSAP(() => {
          // Animate the main container
          gsap.from(rootRef.current, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 80%",
            },
          });
          
          // Animate the contact form
          if (formRef.current) {
            gsap.from(formRef.current, {
              opacity: 0,
              x: 30,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: formRef.current,
                start: "top 80%",
              },
            });
          }
        });

  return (
    <>
      <BreadCrumb title="Contact Us" />
      <div className="contact-page" ref={rootRef}>
        <div className="contact-container">
          {/* Modern Contact Section */}
          <div className="modern-contact-section">
            {/* Left Section - Contact Information */}
            <div className="contact-info-section">
              <div className="contact-info-content">
                <h1 className="contact-main-title">Contact Us</h1>
                <p className="contact-main-description">
                DIDX, Inc. offers a registered and patent-pending service, designed for enhanced security and reliability in telecom solutions.
                </p>
                
                {/* Contact Details with Icons */}
                <div className="contact-details">
                  {isLoading ? (
                    <div className="contact-loading">
                      <p>Loading contact information...</p>
                    </div>
                  ) : error ? (
                    <div className="contact-error">
                      <p>Error loading contact information.</p>
                    </div>
                  ) : contactsData && contactsData.length > 0 ? (
                    <>
                      {/* Regular Contact Items */}
                      {contactsData
                        .filter(contact => !['FaLinkedin', 'FaTwitter', 'FaFacebook', 'FaSkype', 'FaWhatsapp'].includes(contact.icon))
                        .map((contact) => {
                          const IconComponent = getIconComponent(contact.icon);
                          
                          return (
                            <div key={contact.id} className="contact-detail-item">
                              <IconComponent className="contact-icon" />
                              <div className="contact-detail-content">
                                <span className="contact-detail-title">{contact.title}</span>
                                <div className="contact-detail-text">
                                  {contact.content.map((line, index) => (
                                    <span key={index}>{line}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      
                      {/* Social Platforms - Horizontal Layout */}
                      <div className="social-platforms">
                        {contactsData
                          .filter(contact => ['FaLinkedin', 'FaTwitter', 'FaFacebook', 'FaSkype', 'FaWhatsapp'].includes(contact.icon))
                          .map((contact) => {
                            const IconComponent = getIconComponent(contact.icon);
                            
                            return contact.link ? (
                              <a 
                                key={contact.id} 
                                href={contact.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="social-platform-link"
                                title={contact.title}
                              >
                                <IconComponent className="social-platform-icon" />
                              </a>
                            ) : (
                              <div key={contact.id} className="social-platform-item">
                                <IconComponent className="social-platform-icon" />
                              </div>
                            );
                          })}
                      </div>
                    </>
                  ) : (
                    <div className="contact-detail-item">
                      <FaEnvelope className="contact-icon" />
                      <span>info@didx.net</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Section - Contact Form Card */}
            <div className="contact-form-section" ref={formRef}>
              <div className="contact-form-card">
                <div className="form-header">
                  {/* <h2 className="form-title">We'd love to hear from you!</h2> */}
                  <h2 className="form-title">Let's get in touch</h2>
                </div>
                
                <form className="modern-contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email</label>
                      <div className="input-with-icon">
                        <FaEnvelope className="input-icon" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`form-input ${errors.email ? 'error' : ''}`}
                          placeholder="olivia@untitledui.com"
                        />
                      </div>
                      {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`form-textarea ${errors.message ? 'error' : ''}`}
                      placeholder="Type your message here"
                      rows="4"
                    />
                    {errors.message && <span className="error-message">{errors.message}</span>}
                  </div>
                  
                  <button 
                    type="submit" 
                    className="send-button"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  
                  {submitStatus.message && (
                    <div className={`submit-status ${submitStatus.type}`}>
                      {submitStatus.message}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>


          {/* Customer Service Notice */}
          <div className="contact-notice">
            <p className="contact-notice__text">
              Customer Service: Please login to your account, and click on Contact Us to make a trouble ticket.
            </p>
            <p className="contact-notice__text contact-notice__text--warning">
              We DO NOT provide phone support. (No Customer Service Provided without a Complaint Ticket)
            </p>
          </div>
        </div>
      </div>
      
      <FooterSection />
    </>
  )
}

export default ContactPage
