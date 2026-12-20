// import "../styles/skills.css";

// const skillCategories = [
//   {
//     title: "Programming Languages",
//     skills: [
//       { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
//       { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
//       { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
//       { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
//     ],
//   },
//   {
//     title: "Frameworks & Libraries",
//     skills: [
//       { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
//       { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
//       { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
//     ],
//   },
//   {
//     title: "Authentication & Security",
//     skills: [
//       { name: "JWT", logo: "https://cdn.simpleicons.org/jsonwebtokens" },
//       { name: "OAuth 2.0", logo: "https://cdn.simpleicons.org/oauth" },
//       { name: "Password Hashing", logo: "https://cdn.simpleicons.org/letsencrypt" },
//       { name: "Authentication", logo: "https://cdn.simpleicons.org/auth0" },
//       { name: "Authorization", logo: "https://cdn.simpleicons.org/okta" },
//     ],
//   },
//   {
//     title: "State Management",
//     skills: [
//       { name: "Redux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
//       { name: "Redux Toolkit", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
//       { name: "React Context API", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
//     ],
//   },
//   {
//     title: "Databases & ORM",
//     skills: [
//       { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
//       { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
//       { name: "Prisma ORM", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" },
//     ],
//   },
//   {
//     title: "APIs & Integration",
//     skills: [
//       { name: "RESTful APIs", logo: "https://cdn.simpleicons.org/fastapi" },
//       { name: "Daraja API (M-Pesa)", logo: "https://cdn.simpleicons.org/safaricom" },
//       { name: "Weather API", logo: "https://cdn.simpleicons.org/openweathermap" },
//     ],
//   },
//   {
//     title: "Version Control & Collaboration",
//     skills: [
//       { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
//       { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
//     ],
//   },
//   {
//     title: "Testing & Development Tools",
//     skills: [
//       { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
//       { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
//       { name: "npm", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
//       { name: "pnpm", logo: "https://cdn.simpleicons.org/pnpm" },
//     ],
//   },
//   {
//     title: "Content Management & Web Design",
//     skills: [
//       { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg" },
//       { name: "Elementor", logo: "https://cdn.simpleicons.org/elementor" },
//     ],
//   },
//   {
//     title: "AI Tools",
//     skills: [
//       { name: "Claude", logo: "https://cdn.simpleicons.org/claude" },
//       { name: "ChatGPT", logo: "https://cdn.simpleicons.org/openai" },
//       { name: "DeepSeek", logo: "https://cdn.simpleicons.org/deepseek" },
//       { name: "Nano Banana", logo: null },
//     ],
//   },
//   {
//     title: "Design",
//     skills: [
//       { name: "Canva", logo: "https://cdn.simpleicons.org/canva" },
//       { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
//     ],
//   },
// ];

// const Skills = () => {
//   return (
//     <section className="skills-section" id="skills">
//       <div className="skills-container">
//         <h2 className="skills-title">Technical Skills</h2>
//         <div className="heading-line"></div>


//         <p className="skills-subtitle">
//           Technologies, frameworks and tools I use to develop applications,
//           integrate systems and solve real-world problems.
//         </p>

//         <div className="skills-grid">
//           {skillCategories.map((category) => (
//             <div className="skills-category" key={category.title}>
//               <h3>{category.title}</h3>

//               <div className="skills-images">
//                 {category.skills.map((skill) => (
//                   <div className="skill-item" key={skill.name}>
//                     {skill.logo ? (
//                       <img
//                         src={skill.logo}
//                         alt={`${skill.name} logo`}
//                         loading="lazy"
//                         onError={(e) => {
//                           e.currentTarget.style.display = "none";
//                         }}
//                       />
//                     ) : (
//                       <div className="skill-logo-placeholder">
//                         NB
//                       </div>
//                     )}

//                     <span>{skill.name}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;




import { useState } from "react";
import "../styles/skills.css";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
  },
  {
    title: "Authentication & Security",
    skills: [
      { name: "JWT", logo: "https://cdn.simpleicons.org/jsonwebtokens" },
      { name: "OAuth 2.0", logo: "https://cdn.simpleicons.org/oauth" },
      { name: "Password Hashing", logo: "https://cdn.simpleicons.org/letsencrypt" },
      { name: "Authentication", logo: "https://cdn.simpleicons.org/auth0" },
      { name: "Authorization", logo: "https://cdn.simpleicons.org/okta" },
    ],
  },
  {
    title: "State Management",
    skills: [
      { name: "Redux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
      { name: "Redux Toolkit", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
      { name: "React Context API", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
  },
  {
    title: "Databases & ORM",
    skills: [
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Prisma ORM", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" },
    ],
  },
  {
    title: "APIs & Integration",
    skills: [
      { name: "RESTful APIs", logo: "https://cdn.simpleicons.org/fastapi" },
      { name: "Daraja API (M-Pesa)", logo: "https://cdn.simpleicons.org/safaricom" },
      { name: "Weather API", logo: "https://cdn.simpleicons.org/openweathermap" },
    ],
  },
  {
    title: "Version Control & Collaboration",
    skills: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    ],
  },
  {
    title: "Testing & Development Tools",
    skills: [
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
      { name: "npm", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
      { name: "pnpm", logo: "https://cdn.simpleicons.org/pnpm" },
    ],
  },
  {
    title: "Content Management & Web Design",
    skills: [
      { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg" },
      { name: "Elementor", logo: "https://cdn.simpleicons.org/elementor" },
    ],
  },
  {
    title: "AI Tools",
    skills: [
      { name: "Claude", logo: "https://cdn.simpleicons.org/claude" },
      { name: "ChatGPT", logo: "https://cdn.simpleicons.org/openai" },
      { name: "DeepSeek", logo: "https://cdn.simpleicons.org/deepseek" },
      { name: "Nano Banana", logo: null },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Canva", logo: "https://cdn.simpleicons.org/canva" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    ],
  },
];

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedCategories = showAll
    ? skillCategories
    : skillCategories.slice(0, 8);

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="skills-title">Technical Skills</h2>
        <div className="heading-line"></div>

        <p className="skills-subtitle">
          Technologies, frameworks and tools I use to develop applications,
          integrate systems and solve real-world problems.
        </p>

        <div className="skills-grid">
          {displayedCategories.map((category) => (
            <div className="skills-category" key={category.title}>
              <h3>{category.title}</h3>

              <div className="skills-images">
                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    {skill.logo ? (
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="skill-logo-placeholder">
                        NB
                      </div>
                    )}

                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {skillCategories.length > 4 && (
          <div className="skills-view-more">
            <button
              type="button"
              className="view-more-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "View Less ↑" : "View More ↓"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
