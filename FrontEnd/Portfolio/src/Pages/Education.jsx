
import '../styles/edu.css';

const Education = () => {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        {/* Section heading */}
        <div className="education-heading">
          <h2>Education</h2>
          <div className="heading-line"></div>
          <p>
            Academic background and qualifications.
          </p>
        </div>

        {/* Education card */}
        <div className="education-card">

          <div className="education-icon">
            <span>🎓</span>
          </div>

          <div className="education-details">

            <div className="education-top">
              <span className="education-date">
                January 2021 – December 2024
              </span>

              <span className="education-status">
                Completed
              </span>
            </div>

            <h3>
              Bachelor of Science in Information and
              Communication Technology
            </h3>

            <h4>Laikipia University</h4>

            <p className="education-location">
              Kenya
            </p>

            <div className="education-divider"></div>

            <div className="education-achievement">
              <span className="achievement-label">
                ACADEMIC ACHIEVEMENT
              </span>

              <p>
                <strong>Second Class Honours</strong>
                <span>Upper Division</span>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
