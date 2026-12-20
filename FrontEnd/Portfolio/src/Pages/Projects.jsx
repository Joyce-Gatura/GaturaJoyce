
import { useState } from 'react';
import '../styles/projects.css';

const apps = [
  {
    title: 'DeKUT Proposed Website',
    category: 'Institutional Website',
    image: '/projects/dekut.png',
    description:
      'Contributed to the development of the proposed DeKUT institutional website, focusing on usability, intuitive navigation, accessibility and an improved user experience.',
    // type: 'Institutional Website',
    status: 'Development Contribution',
    link: '',
    featured: false
  },

  {
    title: 'Jali Mama',
    category: 'Health Technology',
    image: '/jalimama1.png',
    description:
      'An AI-integrated maternal and child health web application designed to support pregnant mothers, particularly those in underserved and marginalised communities.',
    // type: 'AI-Powered Health Application',
    status: 'In Progress',
    link: '',
    featured: false
  },
  {
    title: 'GoBuy',
    category: 'E-Commerce',
    image: '/gobuy1.png',
    description:
      'An e-commerce web application designed to deliver a seamless online shopping experience through intuitive navigation, product discovery and a user-friendly purchasing journey.',
    // type: 'E-Commerce Platform',
    status: 'Live Project',
    link: 'https://gobuyv1-frontend.onrender.com',
    featured: true
  },
  {
    title: 'TaskAde',
    category: 'Project Management',
    image: '/taskade1.png',
    description:
      'A project and task management solution designed to streamline task organisation, strengthen team collaboration and improve productivity.',
    // type: 'Productivity Application',
    status: 'Project Showcase',
    link: '',
    featured: false
  },

];

// Add your MiniApps here as you prepare their screenshots and details.
const miniApps = [
  // Example structure:
  // {
  //   number: '01',
  //   title: 'Application Name',
  //   category: 'Application Category',
  //   image: '/projects/miniapp-1.png',
  //   description: 'Brief description of the application.',
  //   type: 'Web Application',
  //   status: 'Completed',
  //   link: ''
  // }
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState('apps');

  const currentProjects = activeTab === 'apps' ? apps : miniApps;

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <div className="projects-heading">
          <h2>Projects</h2>
          <div className="heading-line"></div>
          <p>
            What i have worked on...
          </p>
        </div>

        {/* Project Category Tabs */}
        <div className="project-tabs">
          <button
            className={`project-tab ${activeTab === 'apps' ? 'active' : ''}`}
            onClick={() => setActiveTab('apps')}
          >
            Apps
            <span>{apps.length}</span>
          </button>

          <button
            className={`project-tab ${activeTab === 'miniapps' ? 'active' : ''}`}
            onClick={() => setActiveTab('miniapps')}
          >
            MiniApps
            <span>{miniApps.length}</span>
          </button>
        </div>

        {/* Projects Grid */}
        {currentProjects.length > 0 ? (
          <div className="projects-grid">
            {currentProjects.map((project) => (
              <article
                className={`project-card ${
                  project.featured ? 'featured-project' : ''
                }`}
                key={`${activeTab}-${project.number}`}
              >

                {/* Project Screenshot */}
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                  />

                  

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <div className="project-details">

                  <div className="project-status">
                    <span
                      className={`status-dot ${
                        project.status === 'In Progress'
                          ? 'in-progress'
                          : ''
                      }`}
                    ></span>
                    {project.status}
                  </div>

                  <h3>{project.title}</h3>

                  <span className="project-type">
                    {project.type}
                  </span>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-footer">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Explore Project <span>↗</span>
                      </a>
                    ) : (
                      <a href="#contact" className="project-link">
                        Request Project Details <span>→</span>
                      </a>
                    )}
                  </div>

                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-projects">
            <div className="empty-projects-icon">⌘</div>
            <h3>MiniApps Coming Soon</h3>
            <p>
              Smaller applications and experiments will be showcased here.
              Check back soon for updates.
            </p>
          </div>
        )}

       

      </div>
    </section>
  );
};

export default Projects;
