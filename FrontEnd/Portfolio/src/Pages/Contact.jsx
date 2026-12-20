
import { useState } from 'react';
import '../styles/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch(
        'https://formspree.io/f/YOUR_FORM_ID',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          message: ''
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Section Heading */}
        <div className="contact-heading">
          {/* <span className="section-label">GET IN TOUCH</span> */}
          <h2>Contacts</h2>
          <div className="heading-line"></div>
          {/* <p>
            Have a project in mind, a professional opportunity,
            or simply want to connect? I'd love to hear from you.
          </p> */}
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
           

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>


              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message →'}
              </button>

              {status === 'success' && (
                <p className="form-success" role="status">
                  Your message has been sent successfully. Thank you!
                </p>
              )}

              {status === 'error' && (
                <p className="form-error" role="alert">
                  Something went wrong. Please try again or email me directly.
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
