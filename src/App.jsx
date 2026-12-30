import './App.css'

const focusAreas = [
  {
    number: '01',
    title: 'Web development',
    description:
      'Building for the web and learning how to turn ideas into clear, useful experiences.',
    tag: 'WEB',
  },
  {
    number: '02',
    title: 'App development',
    description:
      'Exploring app development and creating thoughtful experiences for everyday use.',
    tag: 'APP',
  },
]

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Harish Kumar, home">
          HK<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#focus">What I do</a>
          <a href="#projects">Projects</a>
        </nav>
        <a className="header-link" href="#contact">
          Let&apos;s connect <ArrowIcon />
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> STUDENT · DEVELOPER</p>
          <h1>
            Hello, I&apos;m
            <br />
            <span>Harish Kumar.</span>
          </h1>
          <p className="hero-description">
            A third-year B.E. Computer Science and Engineering student,
            interested in building for the web and creating apps.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowIcon />
            </a>
            <a className="text-link" href="#about">A little about me <span>↓</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="HK monogram illustration" role="img">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-card">
            <span className="card-kicker">CURIOUS BY NATURE</span>
            <span className="monogram">H<span>K</span></span>
            <span className="card-caption">Learning. Building. Growing.</span>
          </div>
          <span className="spark spark-one">✳</span>
          <span className="spark spark-two">✳</span>
          <span className="art-note">BASED IN INDIA <span>↗</span></span>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-label"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="about-content">
          <h2>Student today.<br /><span>Builder for tomorrow.</span></h2>
          <div className="about-copy">
            <p>
              I&apos;m Harish, a third-year Computer Science and Engineering
              student with a growing interest in web and app development.
            </p>
            <p>
              I enjoy learning by making things, exploring new ideas, and
              steadily growing my skills as a developer.
            </p>
            <a className="inline-link" href="#focus">What I&apos;m exploring <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="focus section-shell" id="focus">
        <div className="section-heading">
          <div className="section-label"><span>02</span> WHAT I DO</div>
          <p>Two areas I&apos;m excited to keep exploring.</p>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.number}>
              <div className="focus-card-top">
                <span className="focus-number">{area.number}</span>
                <span className="focus-tag">{area.tag}</span>
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span className="card-arrow" aria-hidden="true"><ArrowIcon /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section-shell" id="projects">
        <div className="section-label"><span>03</span> SELECTED WORK</div>
        <div className="projects-content">
          <div>
            <h2>Every project<br /><span>starts somewhere.</span></h2>
            <p>
              I&apos;m building my project portfolio as I learn. Check back soon
              to see what I create.
            </p>
          </div>
          <div className="project-placeholder">
            <span className="project-symbol">✳</span>
            <span className="project-status"><span className="status-dot" /> WORK IN PROGRESS</span>
            <span className="project-caption">My next idea could go here.</span>
          </div>
        </div>
      </section>

      <footer className="contact section-shell" id="contact">
        <div className="section-label"><span>04</span> GET IN TOUCH</div>
        <div className="contact-content">
          <h2>Have an idea?<br /><span>Let&apos;s make it real.</span></h2>
          <p>
            I&apos;m always glad to connect with fellow learners, developers,
            and people building interesting things.
          </p>
          <p className="contact-note">Add your email or profile links here to make it easy to reach you.</p>
        </div>
        <div className="footer-bottom">
          <a className="wordmark" href="#home" aria-label="Back to top">HK<span>.</span></a>
          <span>MADE WITH CURIOSITY BY HARISH KUMAR</span>
          <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App
