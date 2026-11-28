import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import TechStack from './components/TechStack.jsx'
import Certifications from './components/Certifications.jsx'
import FeaturedProject from './components/FeaturedProject.jsx'
import OtherProjects from './components/OtherProjects.jsx'
import Resume from './components/Resume.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// App is the root component: it just arranges the sections in order.
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <FeaturedProject />
        <OtherProjects />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
