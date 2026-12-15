
import { useState } from 'react'
import './App.css'


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        NAJIB<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <a href="#contact" className="nav-button">Let's Talk</a>
    </nav>
  )
}


function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="intro">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Hi, I'm <span>Najib.</span>
          <br />
          A Computer Science
          <br />
          Student.
        </h1>

        <p className="hero-description">
          I'm a CSE undergraduate passionate about
          technology, programming and building
          creative digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work →
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <div className="profile-card">
          <div className="profile-circle">N</div>
          <h3>Najib</h3>
          <p>Computer Science Student</p>
          <div className="profile-line"></div>
          <p className="profile-location">📍 Bangladesh</p>
          <span className="profile-tag">Always Learning</span>
        </div>
        <div className="glow-circle"></div>
      </div>
    </section>
  )
}


function About() {
  return (
    <section className="about section" id="about">

      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p>A little introduction about who I am.</p>
      </div>

      <div className="about-content">

        <div className="about-text">
          <h3>I'm Najib, a CSE undergraduate.</h3>

          <p>
            I'm passionate about technology, programming
            and exploring the world of software development.
            I enjoy learning new technologies and improving
            my problem-solving skills.
          </p>

          <p>
            My goal is to become a skilled software developer
            and build useful digital solutions that make a
            difference.
          </p>

          <a href="#contact" className="primary-button">
            Let's Connect →
          </a>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span>01</span>
            <h3>Education</h3>
            <p>BSc in Computer Science & Engineering</p>
          </div>

          <div className="detail-card">
            <span>02</span>
            <h3>Interests</h3>
            <p>Programming, Web Development & Technology</p>
          </div>

          <div className="detail-card">
            <span>03</span>
            <h3>Mindset</h3>
            <p>Continuous Learning & Problem Solving</p>
          </div>
        </div>

      </div>
    </section>
  )
}


function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      description: "Building my programming foundation",
      skills: ["C", "C++"],
    },
    {
      title: "Frontend Development",
      description: "Learning to build modern websites",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Development Tools",
      description: "Tools I use for development",
      skills: ["VS Code", "Git", "GitHub"],
    },
  ]

  return (
    <section className="section skills" id="skills">

      <div className="section-heading">
        <p className="section-label">MY EXPERTISE</p>
        <h2>My <span>Skills</span></h2>
        <p>Technologies and tools I'm learning and exploring.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={group.title}>

            <span className="skill-number">
              0{index + 1}
            </span>

            <h3>{group.title}</h3>
            <p className="skill-description">
              {group.description}
            </p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}


function Projects() {
  const projects = [
    {
      number: "01",
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website built to showcase my profile, technical skills and development journey.",
      technologies: ["React", "JavaScript", "CSS"],
      category: "Frontend Development",
      github: "https://github.com/yourusername/your-portfolio",
    },
    {
      number: "02",
      title: "C++ Problem Solving",
      description:
        "A collection of programming exercises focused on algorithms, data structures and improving problem-solving skills.",
      technologies: ["C++", "Algorithms", "DSA"],
      category: "Programming",
      github: "https://github.com/yourusername/cpp-practice",
    },
    {
      number: "03",
      title: "University Coursework",
      description:
        "Programming exercises and academic projects developed while studying Computer Science and Engineering.",
      technologies: ["C", "C++", "Programming"],
      category: "Academic",
      github: "https://github.com/yourusername/coursework",
    },
  ]

  return (
    <section className="section projects" id="projects">

      <div className="section-heading">
        <p className="section-label">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects from my learning and development journey.</p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.number}>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-icon">
              {"</>"}
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub ↗
            </a>

          </div>
        ))}

      </div>
    </section>
  )
}



function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-heading">
        <p className="section-label">GET IN TOUCH</p>
        <h2>Let's Work Together</h2>
        <p>
          Have a project or opportunity in mind?
          Feel free to contact me.
        </p>
      </div>

      <div className="contact-info">

        
<div className="contact-card">
  <h3>📧 Email</h3>
  <a href="mailto:najibahmed617@gmail.com">
    Send Me an Email
  </a>
  <p>najibahmed617@gmail.com</p>
</div>

<div className="contact-card">
  <h3>📞 Phone</h3>
  <a href="tel:+8801775059101">
    Call Me
  </a>
  <p>+8801775059101</p>
</div>


        <div className="contact-card">
          <h3>Location</h3>
          <p>Sylhet, Bangladesh</p>
        </div>

        <div className="contact-card">
          <h3>GitHub</h3>
          <a
            href="https://github.com/najib-ahm-ed"
            target="_blank"
            rel="noreferrer"
          >
            Visit my GitHub →
          </a>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/najibahmed617/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BbBBuhdaRS9i041Xfmb40IQ%3D%3D"
            target="_blank"
            rel="noreferrer"
          >
            Visit my LinkedIn →
          </a>
        </div>

      </div>
    </section>
  )
}




function Footer() {
  return (
    <footer className="footer">

      <a href="#home" className="logo">
        NAJIB<span>.</span>
      </a>

      <p>
        Designed & Built by Najib
      </p>

      <p className="copyright">
        © {new Date().getFullYear()} Najib.
        All rights reserved.
      </p>

    </footer>
  )
}



function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App
