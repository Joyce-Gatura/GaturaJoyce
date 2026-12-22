
import Home from './About'
import Navbar from '../Reusables/Navbar'
import Skills from './Skills'
import Experience from './Experience'
import Education from './Education'
import Certificates from './Certificates'
import Contact from './Contact' 
import Projects from './Projects'

const MainPage = () => {
  return (
    <div>
        <Navbar />

        <Home />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
        
    </div>
  )
}

export default MainPage
