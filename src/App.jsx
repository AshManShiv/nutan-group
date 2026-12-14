import { useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()

const projectCards = [
  {
    title: 'Modern residences',
    label: 'Residential',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Elevated living',
    label: 'Premium homes',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Thoughtful spaces',
    label: 'Designed for life',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  },
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Nutan Enterprizes home">
      <img
        className="brand-logo"
        src={`${import.meta.env.BASE_URL}nutan-enterprizes-logo.jpeg`}
        alt="Nutan Enterprizes — redefining spaces"
      />
    </a>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="header-call" href="tel:+917066115115">
            <PhoneIcon />
            <span>+91 7066 115 115</span>
          </a>
        </div>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-glow" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Real estate development</p>
            <h1>Spaces shaped for <em>better living.</em></h1>
            <p className="hero-description">
              Nutan Enterprizes creates thoughtful, enduring spaces that bring
              modern design and everyday comfort together.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects <ArrowIcon />
              </a>
              <a className="text-link" href="#contact">Talk to us <span>↗</span></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image" role="img" aria-label="Contemporary residential architecture" />
            <div className="hero-tag">
              <span>01</span>
              <p>Thoughtful design.<br />Enduring quality.</p>
            </div>
          </div>
        </div>
        <div className="scroll-note">Scroll to discover <span>↓</span></div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-label">About Nutan</div>
        <div className="intro-content">
          <p className="intro-kicker">We believe every space should feel intentional.</p>
          <h2>Building with purpose,<br /><em>from the ground up.</em></h2>
          <div className="intro-detail">
            <p>
              At Nutan Enterprizes, every project begins with a simple question:
              how can a space improve the way people live?
            </p>
            <p>
              Our approach combines clear planning, considered architecture and
              dependable execution to create places made for real life.
            </p>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow light"><span /> Selected work</p>
            <h2>Designed around<br /><em>the way you live.</em></h2>
          </div>
          <p>
            A perspective on modern spaces — practical, balanced and built to
            remain relevant for years.
          </p>
        </div>
        <div className="project-grid">
          {projectCards.map((project, index) => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt="" />
              <div className="project-overlay">
                <span>0{index + 1}</span>
                <div>
                  <p>{project.label}</p>
                  <h3>{project.title}</h3>
                </div>
                <button type="button" aria-label={`View ${project.title}`}>
                  <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="services-title">
          <p className="section-label">What we do</p>
          <h2>One vision.<br /><em>Every detail.</em></h2>
        </div>
        <div className="service-list">
          <article>
            <span>01</span>
            <div>
              <h3>Property development</h3>
              <p>Thoughtfully planned residential and commercial developments.</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Project planning</h3>
              <p>Clear, practical planning that keeps each project focused.</p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Personal guidance</h3>
              <p>Direct support and transparent communication at every step.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow light"><span /> Start a conversation</p>
          <h2>Let’s shape your<br /><em>next space.</em></h2>
          <p>
            Looking for a new home or a property opportunity? Speak directly
            with Manojkumar More.
          </p>
          <a className="contact-phone" href="tel:+917066115115">
            <PhoneIcon />
            <span>
              <small>Call Manojkumar More</small>
              +91 7066 115 115
            </span>
          </a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your name
              <input name="name" type="text" placeholder="Full name" required />
            </label>
            <label>
              Phone number
              <input name="phone" type="tel" placeholder="+91" required />
            </label>
          </div>
          <label>
            I’m interested in
            <select name="interest" defaultValue="">
              <option value="" disabled>Select an option</option>
              <option>Residential property</option>
              <option>Commercial property</option>
              <option>General enquiry</option>
            </select>
          </label>
          <label>
            Tell us more
            <textarea name="message" placeholder="Your requirements..." rows="3" />
          </label>
          <button className="button button-primary" type="submit">
            Send enquiry <ArrowIcon />
          </button>
          {submitted && (
            <p className="form-success" role="status">
              Thank you. Your enquiry has been recorded.
            </p>
          )}
        </form>
      </section>

      <footer>
        <Brand />
        <p>Redefining spaces through thoughtful real estate.</p>
        <a href="tel:+917066115115">+91 7066 115 115</a>
        <span>© {currentYear} Nutan Enterprizes</span>
      </footer>
    </main>
  )
}

export default App
