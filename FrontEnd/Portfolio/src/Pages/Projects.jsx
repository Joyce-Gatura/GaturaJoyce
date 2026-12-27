
import { useState } from 'react';
import '../styles/projects.css';

// ==========================================
// MAIN APPLICATIONS
// ==========================================

const apps = [
  {
    id: 'dekut',
    title: 'DeKUT Proposed Website',
    category: 'Education',
    image: '/projects/dekut.png',
    description:
      'Contributed to the development of the proposed DeKUT institutional website, focusing on usability, intuitive navigation, accessibility and an improved user experience.',
    status: 'Development Contribution',
    link: '',
    featured: false
  },
  {
    id: 'jali-mama',
    title: 'Jali Mama',
    category: 'Health Technology',
    image: '/jalimama1.png',
    description:
      'An AI-integrated maternal and child health web application designed to support pregnant mothers, particularly those in underserved and marginalised communities.',
    status: 'In Progress',
    link: 'https://jalimama.vercel.app/',
    featured: false
  },
  {
    id: 'gobuy',
    title: 'GoBuy',
    category: 'E-Commerce',
    image: '/gobuy1.png',
    description:
      'An e-commerce web application designed to deliver a seamless online shopping experience through intuitive navigation, product discovery and a user-friendly purchasing journey.',
    status: 'Live Project',
    link: 'https://gobuyv1-frontend.onrender.com',
    featured: true
  },
  {
    id: 'taskade',
    title: 'TaskAde',
    category: 'Project Management',
    image: '/taskade1.png',
    description:
      'A project and task management solution designed to streamline task organisation, strengthen team collaboration and improve productivity.',
    status: 'In Progress',
    link: 'https://taskade-v1-9160dk0ej-joyce-gaturas-projects.vercel.app/',
    featured: false
  },
    {
    id: 'weatherapp',
    title: 'Weather App',
    category: 'Weather Forecasting',
    image: '/weather.png',
    description:
      'A weather application that provides real-time weather information and forecasts for various locations, helping users plan their activities accordingly.',
    status: 'In Progress',
    link: 'https://weather-app-sigma-lyart-16.vercel.app/',
    featured: false
  }
];

// ==========================================
// MINI APPLICATIONS
// ==========================================

const miniApps = [

    {
    id: 'weather',
    title: 'Weather App',
    category: 'JavaScript',
    image: '/weather.png',
    link: 'https://weather-app-sigma-lyart-16.vercel.app/',
    featured: false
  },
 

  {
    id:"registerui",
    title: 'Register UI',
    image: '/registerui.png',
    category: 'React',
    link: '',
    featured: false

  },

  {

    id:"shopify",
    title: 'Shopify UI',
    category: 'HTML, Grid',
    image: '/shopify.png',
    link: '',
    featured: false


  },
  





   {
    id: 'reduxfilterbooks',
    title: 'Redux Filter Books',
    category: 'React Redux',
    image: '/reduxfilterbooks.png',
    link: 'https://reactprojects-ebon.vercel.app/',
    featured: false
  },

  {
    id: 'shoeproducts',
    title: 'Available color',
    category: 'React',
    image: '/shoeproducts.png',
    link: 'https://reactprojects-ebon.vercel.app/',
    featured: false
  },

  {
    id:'emergency',
    title: 'Emergency& Triage',
    category: '.NET Core',
    image: '/emergency.png',
    link: 'https://github.com/Joyce-Gatura/Mwai-Kibaki-Prototype',
    featured: false

  },
    {
    id:'patientvitals',
    title: 'Patient Vitals',
    category: '.NET Core',
    image: '/patientvitals.png',
    link: '',
    featured: false

  },
  {
    id:'adulttews',
    title: 'Adult Tews',
    category: '.NET Core',
    image: '/adulttews.png',
    link: '',
    featured: false

  },
   {
    id:'submit',
    title: 'Submit',
    category: '.NET Core',
    image: '/submit.png',
    link: '',
    featured: false

  },
     {
    id: 'google-mini-app',
    title: 'Google Mini App',
    category: 'HTML',
    image: '/gminiapp.png',
    link: '',
    featured: false
  },





  {
    id: 'productfilter',
    title: 'Product Filter',
    category: 'React',
    image: '/productfilter.png',
    link: 'https://reactprojects-ebon.vercel.app/',
    featured: false
  },
  
    {
    id: 'javascriptcss',
    title: 'Funzone',
    category: 'JavaScript',
    image: '/javascriptcss.png',
 
    link: '',
    featured: false
  },

  {
    id: 'cardgrid',
    title: 'Card Grid',
    category: 'HTML, Flexbox',
    image: '/cardgrid.png',
 
    link: '',
    featured: false
  },
  {
    id: 'code-generator',
    title: 'Code Generator',
    category: 'HTML',
    image: '/codegenerator.png',
 
    link: '',
    featured: false
  },
];

// ==========================================
// PROJECT CARD COMPONENT
// ==========================================

const ProjectCard = ({ project }) => {
  return (
    <article
      className={`project-card ${
        project.featured ? 'featured-project' : ''
      }`}
    >
      {/* Project Screenshot */}
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
        />

       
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
         <span className="project-category">
          {project.category}
        </span>

        {project.type && (
          <span className="project-type">
            {project.type}
          </span>
        )}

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
  );
};

// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================


const Projects = () => {
  const [activeTab, setActiveTab] = useState('apps');
  const [showAll, setShowAll] = useState(false);

  // Select projects according to the active tab
  const currentProjects =
    activeTab === 'apps' ? apps : miniApps;

  // Display first 6 projects or all projects
  const visibleProjects = showAll
    ? currentProjects
    : currentProjects.slice(0, 6);

  // Switch tabs and reset View More
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setShowAll(false);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <div className="projects-heading">
          <h2>Key Projects</h2>
          <div className="heading-line"></div>
          <p>What I have worked on...</p>
        </div>

        {/* Project Category Tabs */}
        <div className="project-tabs">

          <button
            type="button"
            className={`project-tab ${
              activeTab === 'apps' ? 'active' : ''
            }`}
            onClick={() => handleTabChange('apps')}
            aria-pressed={activeTab === 'apps'}
          >
            Apps <span>{apps.length}</span>
          </button>

          <button
            type="button"
            className={`project-tab ${
              activeTab === 'miniapps' ? 'active' : ''
            }`}
            onClick={() => handleTabChange('miniapps')}
            aria-pressed={activeTab === 'miniapps'}
          >
            Mini Apps <span>{miniApps.length}</span>
          </button>

        </div>

        {/* Projects Grid */}
        {currentProjects.length > 0 ? (

          <>
            <div
              className="projects-grid"
              key={activeTab}
            >
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>

            {/* View More / View Less */}
            {currentProjects.length > 6 && (
              <div className="view-more-container">
                <button
                  type="button"
                  className="view-more-btn"
                  onClick={() => setShowAll(!showAll)}
                >
                  {showAll ? 'View Less' : 'View More'}

                  <span className={showAll ? 'arrow-up' : 'arrow-down'}>
                    {showAll ? '↑' : '↓'}
                  </span>
                </button>
              </div>
            )}

          </>

        ) : (

          <div className="empty-projects">
            <div className="empty-projects-icon">⌘</div>

            <h3>
              {activeTab === 'miniapps'
                ? 'Mini Apps Coming Soon'
                : 'No Apps Available'}
            </h3>

            <p>
              {activeTab === 'miniapps'
                ? 'Smaller applications and experiments will be showcased here. Check back soon for updates.'
                : 'Your applications will appear here.'}
            </p>
          </div>

        )}

      </div>
    </section>
  );
};

export default Projects;
