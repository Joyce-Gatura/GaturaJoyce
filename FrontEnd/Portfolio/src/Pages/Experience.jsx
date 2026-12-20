import "../styles/experience.css";

const experiences = [
  {
    role: "Software Development & AI",
    type: "Internship",
    organization: "ICT Authority | DeKUT",
    period: "January 2026 – Present",
    responsibilities: [
      "Contribute to software development & continuous testing, Database Management, management, Data processing and migration",
      "Contribute to ERP(Business Central 365) maintenance, progress tracking  and continuous improvements.",
      "Gather, analyse, and document user requirements,ensuring user satisfaction.",
      "Contribute to institutional website redevelopment, content management, and website updates.",
      "Provide IT end-user support to staff and students through walk-ins, emails, and telephone calls across the departments facilitating ease of learning and working.",
      "Contribute to university technical meetings, site visiting to the partnered organizations and institutions, minute-taking, and report writing.",
      "Explore emerging technologies, including Web3, AI and Cyberops as part of continuous professional development.",
    ],
  },
  {
    role: "Software Development",
    type: "Industrial Attachment",
    organization: "Teach2Give",
    period: "May 2024 – July 2024",
    responsibilities: [
      "Completed an intensive full-stack software development training programme with distinction.",
      "Developed mini applications and a full-stack application, publishing projects to public Git repositories.",
      "Collaborated with peers on team projects, applying software development concepts to practical scenarios.",
    ],
  },
  {
    role: "Information & Communication Technology",
    type: "Internal Attachment",
    organization: "Laikipia University",
    period: "July 2022 – September 2022",
    responsibilities: [
      "Gained practical experience in computer hardware troubleshooting, software installation, and networking fundamentals under the guidance of experienced IT professionals.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <h2 className="experience-title">Professional Experience</h2>
          <div className="heading-line"></div>

        

        <p className="experience-subtitle">
          My practical experience, professional contributions, and
          continuous development in ICT and software engineering.
        </p>

        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <article className="experience-card" key={index}>
              <div className="experience-marker"></div>

              <div className="experience-card-content">
                <div className="experience-header">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="experience-type">{experience.type}</p>
                  </div>

                  <span className="experience-period">
                    {experience.period}
                  </span>
                </div>

                <p className="experience-organization">
                  {experience.organization}
                </p>

                <ul className="experience-responsibilities">
                  {experience.responsibilities.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;