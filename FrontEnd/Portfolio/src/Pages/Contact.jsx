
import { useState, useEffect } from 'react';
import '../styles/contact.css';

// Google Apps Script Web App URL
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzJ9dcaBCPHR8prnQ72rBeET4COIKgw7WPIYEDbWdYS2Gvt_Pa2LJNDuO5wSRnZEHvc8w/exec';

// Email validation
const validateEmail = (email) => {
  const emailPattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/;

  if (!emailPattern.test(email)) {
    return false;
  }

  const domain = email.split('@')[1].toLowerCase();

  // Common email providers
  const commonDomains = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
    'icloud.com',
    'live.com',
    'proton.me',
    'protonmail.com'
  ];

  // Commonly misspelled domains
  const commonMistakes = [
    'gmil.com',
    'gmai.com',
    'gmail.co',
    'gmail.con',
    'gmaill.com',
    'gmal.com',
    'yaho.com',
    'yahooo.com',
    'outlok.com',
    'outlook.co',
    'hotmai.com'
  ];

  if (commonMistakes.includes(domain)) {
    return false;
  }

  return true;
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Automatically clear messages after 5 seconds
  useEffect(() => {
    if (status === 'success' || status === 'error') {
      const timer = setTimeout(() => {
        setStatus('');
        setErrorMessage('');
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [status]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    if (status === 'error') {
      setStatus('');
      setErrorMessage('');
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim()
    };

    // Validate required fields
    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setErrorMessage('Please fill in all the required fields.');
      return;
    }

    // Validate email format and common spelling mistakes
    if (!validateEmail(payload.email)) {
      setStatus('error');
      setErrorMessage(
        'Please enter a valid email address. Check the spelling of your email provider, e.g. name@gmail.com.'
      );
      return;
    }

    setLoading(true);
    setStatus('');
    setErrorMessage('');

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/x-www-form-urlencoded;charset=UTF-8'
        },
        body: new URLSearchParams(payload).toString(),
        redirect: 'follow'
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Submission failed.'
        );
      }

      setStatus('success');

      setFormData({
        name: '',
        email: '',
        message: ''
      });

    } catch (error) {
      console.error('Contact submission error:', error);

      setStatus('error');
      setErrorMessage(
        'Unable to send your message. Please try again or email me directly.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Section Heading */}
        <div className="contact-heading">
          <h2>Contacts</h2>
          <div className="heading-line"></div>
        </div>

        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <p className="contact-description">
              Have a project in mind, a professional opportunity,
              or simply want to connect? I'd love to hear from you.
            </p>

            <div className="contact-details">

              <div className="contact-detail">
                <div className="contact-icon">@</div>
                <div>
                  <span>Email</span>
                  <a href="mailto:gaturajoy948@gmail.com">
                    gaturajoy948@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">☎</div>
                <div>
                  <span>Phone</span>
                  <a href="tel:+254746550967">
                    0746 550 967
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">in</div>
                <div>
                  <span>LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/in/joyce-gatura-41494b30b/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Joyce Gatura ↗
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-icon">⌖</div>
                <div>
                  <span>Current Location</span>
                  <p>Nyeri, Kenya</p>
                </div>
              </div>

            </div>

            <div className="contact-note">
              <span className="availability-dot"></span>
              Open to opportunities and collaborations.
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">

            <h3>Get In Touch</h3>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="Enter a valid email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={5000}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message →'}
              </button>

              {/* Success Message */}
              {status === 'success' && (
                <p className="form-success" role="status">
                  Your message has been received successfully.
                  Thank you for reaching out!
                </p>
              )}

              {/* Error Message */}
              {status === 'error' && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

            </form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
