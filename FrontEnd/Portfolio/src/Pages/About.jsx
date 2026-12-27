
import '../styles/home.css';
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaArrowRight,
  FaDownload,
  FaCode
} from 'react-icons/fa';

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="hero-content">

        <div className="hero-top">

          {/* Left: Introduction */}
          <div className="hero-text">

            <p className="intro-text">
              <span className="intro-line"></span>
              Hello, I'm
            </p>

            <h1>
              <span>Joyce Wambui Gatura</span>
            </h1>

            <div className="hero-role">
              <FaCode />
              <span>Software Developer</span>
              <span className="role-divider">|</span>
              <span>ICT Support</span>
            </div>

            <p className="hero-location">
              Currently in Nyeri, Kenya
            </p>

            <p className="hero-description">
              I am Passionate about Software Development,AI and Computer Networks. Open to opportunities and collaborations.
            </p>

           {/* Actions and social links on the same row */}
<div className="hero-actions">

  <div className="home-buttons">
    <a href="#projects" className="primary-btn">
      View Projects
      <FaArrowRight />
    </a>

    <a
      href="/Joyce_Gatura_Resume .pdf"
      download="Joyce_Gatura_Resume .pdf"
      className="secondary-btn"
    >
      <FaDownload />
      Download CV
    </a>
  </div>

  <div className="hero-socials">
    {/* <span className="social-label">CONNECT WITH ME</span> */}

    <div className="social-links">
      <a
        href="https://www.linkedin.com/in/joyce-gatura-41494b30b/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://github.com/Joyce-Gatura"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <FaGithub />
      </a>

     <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=gaturajoy948@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Send me an email"
  title="Send me an email"
>
  <FaEnvelope />
</a>
    </div>
  </div>

</div>
          </div>

          {/* Right: Profile image */}
          <div className="hero-image-wrapper">

            <div className="image-glow"></div>

            <div className="hero-image">
              <img
                src="/joyce.jpeg"
                alt="Portrait of Joyce Gatura, Software Developer"
              />
            </div>

            <div className="image-code-tag">
              <span className="code-dot"></span>
              Impossible is nothing
            </div>

            <div className="floating-code-icon">
              <FaCode />
            </div>

          </div>

        </div>

        {/* Professional profile */}
        <div className="hero-profile">
          <div className="profile-indicator"></div>

          <p>
            A Result-driven Software Developer with hands-on experience across full-stack web development, computer networks fundamentals and ICT system support.Gained practical  expertise through  Presidential Digital Talent Program at Dedan Kimathi University of Technology  and Teach2Give Tech Company .A proactive,adaptable team player committed to innovation, continuous learning, and delivering user-focused technology solutions that drive organizational success.
          </p>
        </div>

        {/* Project statistics */}
        <div className="hero-stats">

          <div className="stat-item">
            <strong>3+</strong>
            <span>Full-Stack Projects</span>
          </div>

          <div className="stat-item">
            <strong>13+</strong>
            <span>Mini Applications</span>
          </div>

          <div className="stat-item">
            <strong>2+</strong>
            <span>Collaborative Projects</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Home;
