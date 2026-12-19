
// import '../styles/home.css';

// const Home = () => {
//   return (
//     <section className="home">
//       <div className="hero-content">

//         {/* Left section: Introduction */}
//         <div className="hero-text">

//           <p className="intro-text">
//             Hi there! My name is
//           </p>

//           <h1>
//             Joyce <span>Gatura</span>
//           </h1>

//           <p className="hero-role">
//             Software Developer | ICT Support | Nyeri, Kenya
//           </p>

//           <p className="hero-description">
//             Impossible is nothing.Lets work together.
//           </p>

//           <div className="home-buttons">
//             <button className="primary-btn">
//               View my projects
//             </button>

//             <a
//               href="/Joyce-Gatura-CV.pdf"
//               download
//               className="secondary-btn"
//             >
//               Download CV
//             </a>
//           </div>

//           <ul className="hero-stats">
//             <li>
//               <strong>3+</strong>
//               <span>Full-Stack Projects</span>
//             </li>

//             <li>
//               <strong>6+</strong>
//               <span>Mini Applications</span>
//             </li>

//             <li>
//               <strong>2+</strong>
//               <span>Collaborative Projects</span>
//             </li>
//           </ul>

//         </div>

//         {/* Right section: Profile image */}
//         <div className="hero-image">
//           <img
//             src="/joyce.jpeg"
//             alt="Joyce Gatura"
//           />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Home;



import '../styles/home.css';

const Home = () => {
  return (
    <section className="home">
      <div className="hero-content">

        {/* Top section: Introduction and profile image */}
        <div className="hero-top">

          <div className="hero-text">
            <p className="intro-text">
              Hi there! My name is
            </p>

            <h1>
              Joyce <span>Gatura</span>
            </h1>

            <p className="hero-role">
              Software Developer | ICT Support | Nyeri, Kenya
            </p>

            <p className="hero-description">
              Impossible is nothing. Let's work together.
            </p>

            <div className="home-buttons">
              <a href="#projects" className="primary-btn">
                View my projects
              </a>

              <a
                href="/Joyce-Gatura-CV.pdf"
                download
                className="secondary-btn"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Profile image */}
          <div className="hero-image">
            <img
              src="/joyce.jpeg"
              alt="Joyce Gatura"
            />
          </div>

        </div>

        {/* Profile summary below the image and introduction */}
        <div className="hero-profile">
          <p>
            A result-driven <strong>Software Developer</strong> with
            hands-on experience across full-stack web development,
            computer networks fundamentals and ICT system support.
            A proactive, adaptable team player committed to innovation,
            continuous learning and delivering user-focused technology
            solutions that drive organizational success.
          </p>
        </div>

        {/* Project statistics */}
        <ul className="hero-stats">
          <li>
            <strong>3+</strong>
            <span>Full-Stack Projects</span>
          </li>

          <li>
            <strong>6+</strong>
            <span>Mini Applications</span>
          </li>

          <li>
            <strong>2+</strong>
            <span>Collaborative Projects</span>
          </li>
        </ul>

      </div>
    </section>
  );
};

export default Home;

