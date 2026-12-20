
import { useState } from 'react';
import '../styles/certificates.css';

const certifications = [
  {
    title: 'Software Development and AI',
    provider: 'ICTA | DeKUT'
  },
  {
    title: 'Full-Stack Software Development',
    provider: 'Teach2Give'
  },
  {
    title: 'Python Essentials 1 & 2',
    provider: 'ICTA | Cisco'
  },
  {
    title: 'JavaScript Essentials 1 & 2',
    provider: 'ICTA | Cisco'
  },
  {
    title: 'CCNA 1, 2 & 3',
    provider: 'ICTA | Cisco'
  },

    {
    title: 'HCIA AI',
    provider: 'Huawei'
  },
  {
    title: 'Creating Compelling Reports',
    provider: 'ICTA | Cisco'
  },
  {
    title: 'Data Analytics',
    provider: 'ICTA | Sigma Digital Technical Institute'
  },
  {
    title: 'Hashgraph Developer (Web3)',
    provider: 'ICTA | The Hashgraph Association'
  },
  {
    title: 'Computer Networks',
    provider: 'Laikipia University | ICTA'
  },
  {
    title: '5G Mobile Communication Evolution',
    provider: 'Huawei'
  },
  {
    title: 'Linux Unhatched',
    provider: 'Cisco'
  },

];

const Certifications = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedCertifications = showAll
    ? certifications
    : certifications.slice(0, 6);

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">

        <div className="certifications-heading">
         

          <h2>Trainings & Certifications</h2>

          <div className="heading-line"></div>

          <p>
            Professional training and certifications reflecting
            my commitment to continuous learning and technical growth.
          </p>
        </div>

        <div className="certifications-content">
          <ul className="certifications-list">
            {displayedCertifications.map((certification, index) => (
              <li key={index}>
                <div className="certification-info">
                  <h3>{certification.title}</h3>
                  <p>{certification.provider}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="view-more-container">
          <button
            className="view-more-btn"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'View Less ↑' : 'View More ↓'}
          </button>
        </div>

        <div className="certifications-footer">
        

          <a
            href="https://www.linkedin.com/in/joyce-gatura-41494b30b/details/certifications/"
            target="_blank"
            rel="noopener noreferrer"
            className="certifications-link"
          >
            View Certificates on LinkedIn ↗
          </a>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
