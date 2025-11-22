import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

function App() {
  // -------------------------
  // ⭐ Typing Effect Logic
  // -------------------------
  const words = useMemo(
    () => ["FULL STACK DEVELOPER", "SOFTWARE DEVELOPER", "WEB DEVELOPMENT"],
    []
  );

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const current = words[index];
    const speed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, words]);

  // ===============================
  //       MAIN RETURN
  // ===============================
  return (
    <div className="portfolio">
      <header className="header" role="banner">
        <div className="brand">
          <a href="#hero" className="brand-link">
            AADHITHYAN A
          </a>
        </div>

        <button
          className="hamburger"
          onClick={() => setNavOpen(!navOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`nav-container ${navOpen ? "open" : ""}`}>
          <nav className="nav" role="navigation">
            <a href="#hero" onClick={() => setNavOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setNavOpen(false)}>
              About
            </a>
            <a href="#skills" onClick={() => setNavOpen(false)}>
              Skills
            </a>
            <a href="#projects" onClick={() => setNavOpen(false)}>
              Projects
            </a>
            <a href="#resume" onClick={() => setNavOpen(false)}>
              Resume
            </a>
            <a href="#education" onClick={() => setNavOpen(false)}>
              Education
            </a>
            <a href="#contact" onClick={() => setNavOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="hero" className="hero section hero-large">
          <div className="hero-card">
            <div className="hero-content">
              <h1 className="hero-title">AADHITHYAN A</h1>

              {/* ⭐ TYPING EFFECT */}
              <p className="hero-subtitle typing-container">
                <span className="typing-text">{text}</span>
                <span className="cursor"></span>
              </p>

              <p className="hero-intro">
                I build scalable, thoughtful web applications and delightful
                user experiences. I love React, Python, and deploying things
                that actually help people.
              </p>

              <div className="hero-ctas">
                <a className="btn primary" href="#projects">
                  View Work
                </a>
                <a className="btn ghost" href="#contact">
                  Get In Touch
                </a>
                <a
                  className="btn link"
                  href="/Aadhithyan A.pdf"
                  download="Aadhithyan A.pdf"
                  aria-label="Download resume"
                >
                  Download Resume
                </a>
              </div>
            </div>

            <div className="hero-image">
              <img
                className="profile-img"
                src="/profile.jpg.jpeg"
                alt="My profile"
                width="160"
                height="160"
              />
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <h2>About</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a Master's student in Computer Science with a focus on web
                development and software engineering. I build modern web apps,
                APIs, and ML integration to solve real problems.
              </p>
              <p>
                I enjoy clean code, system design, and shipping products. When
                not coding I read, sketch UI, or play with small ML prototypes.
              </p>
            </div>
          </div>
          <aside className="about-stats" aria-hidden="true">
            <div className="stat">
              <div className="stat-num">+</div>
              <div className="stat-label">Fresher</div>
            </div>
            <div className="stat">
              <div className="stat-num">8+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat">
              <div className="stat-num">5+</div>
              <div className="stat-label">Tech Stacks</div>
            </div>
          </aside>
        </section>
        {/* SKILLS */}
        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills-grid">
            {[
              { t: "React", e: "⚛️", l: "Expert", p: 80 },
              { t: "JavaScript/TypeScript", e: "🟨", l: "Intermediate", p: 75 },
              { t: "Python", e: "🐍", l: "Expert", p: 80 },
              { t: "Django / DRF", e: "🌐", l: "Intermediate", p: 75 },
              { t: "Postgressql / Sqlite", e: "🟩", l: "Expert", p: 85 },
              { t: "HTML/ CSS", e: "🟨", l: "Expert", p: 90 },
            ].map((s) => (
              <div key={s.t} className="skill-card" tabIndex={0}>
                <div className="skill-emoji" aria-hidden="true">
                  {s.e}
                </div>
                <div className="skill-text">{s.t}</div>
                <span className="level-badge">{s.l}</span>
                <div
                  className="skill-ring"
                  style={{ "--progress": `${s.p}%` }}
                  data-progress={`${s.p}`}
                >
                  <div className={`skill-ring-fill ${s.l.toLowerCase()}`} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section fade-in">
          <h2>Projects</h2>
          <div className="projects-grid">
            <article className="project-card">
              <img
                src="https://i.ibb.co/hGp7s8y/Screenshot-2025-11-22-103322.png"
                alt="Transport app"
              />
              <div className="project-body">
                <h3>Transport Management System</h3>
                <p>
                  The Transport Management System (TMS) is a web-based
                  application designed to streamline the management of vehicles,
                  routes, schedules, drivers, passengers, and bookings for
                  transport services. It provides a user-friendly interface for
                  administrators to add, view, modify, and delete essential
                  transport-related information efficiently.
                </p>
                <div className="tech-stack">
                  <span className="tech-badge">React.js</span>
                  <span className="tech-badge">Django</span>
                  <span className="tech-badge">PostgreSQL</span>
                  <span className="tech-badge">Python</span>
                </div>
                <div className="project-actions">
                  <a
                    href="https://github.com/Aadhi486"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">
              <img
                src="https://www.sourcecodester.com/sites/default/files/images/kevind/borrowed_items.png"
                alt="ICT"
              />
              <div className="project-body">
                <h3>Computer ICT Laboratory Management System</h3>
                <p>
                  The Computer/ICT Laboratory Management System is a web-based
                  application developed using PHP and MySQL to efficiently
                  manage the operations of a computer laboratory in schools,
                  colleges, or universities. The system is designed to automate
                  the management of lab resources, monitor computer usage,
                  schedule lab sessions, track students, and manage staff.
                </p>
                <div className="tech-stack">
                  <span className="tech-badge">Html</span>
                  <span className="tech-badge">Css</span>
                  <span className="tech-badge">JavaScript</span>
                  <span className="tech-badge">PHP</span>
                  <span className="tech-badge">MySql</span>
                  <span className="tech-badge">Bootstrap</span>
                </div>
                <div className="project-actions">
                  <a
                    href="https://github.com/Aadhi486"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">
              <img src="/image.jpg.png" alt="Web app" />
              <div className="project-body">
                <h3>Portfolio Website</h3>
                <p>
                  A modern, responsive, and interactive portfolio built using
                  React.js to showcase skills, projects, achievements, and
                  background.
                </p>
                <div className="tech-stack">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">Django</span>
                  <span className="tech-badge">Stripe</span>
                  <span className="tech-badge">GitHub Actions</span>
                </div>
                <div className="project-actions">
                  <a
                    href="https://github.com/Aadhi486"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* RESUME */}
        <section id="resume" className="section resume">
          <h2>Resume</h2>
          <p>Download my resume to view experience, education and projects.</p>
          <a
            className="btn primary"
            href="/Aadhithyan A.pdf"
            download="Aadhithyan A.pdf"
          >
            Download Resume
          </a>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="section education"
          aria-labelledby="education-heading"
        >
          <h2 id="education-heading">Education & Certificate Course</h2>
          <div className="education-grid">
            <article className="edu-card">
              <h3>Master of Computer Science (MSC)</h3>
              <p className="edu-meta">
                <strong> Tiruvalluar University</strong> — 2022–2024
              </p>
            </article>

            <article className="edu-card">
              <h3>Bachelor of Computer Science (B.Sc)</h3>
              <p className="edu-meta">
                <strong>Tiruvalluar University</strong> — 2019–2022
              </p>
            </article>

            <article className="edu-card">
              <h3>Python Full Stack Development</h3>
              <p className="edu-meta">
                <strong>Bosco Soft Technologies Pvt.Ltd</strong> — OCT-2025
              </p>
              <p>
                Completed a comprehensive Python Full Stack Development course.
              </p>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <h2>Contact</h2>
          <div className="contact-grid">
            <form className="contact-form">
              <label>
                <span className="label-text">Name</span>
                <input name="name" type="text" required />
              </label>
              <label>
                <span className="label-text">Email</span>
                <input name="email" type="email" required />
              </label>
              <label>
                <span className="label-text">Message</span>
                <textarea name="message" rows="6" required />
              </label>
              <button type="submit" className="btn primary">
                Send Message
              </button>
            </form>

            <aside className="contact-info">
              <div className="contact-item">
                <strong>Email</strong>
                <a href="mailto:aadhithyan486@gmail.com">
                  : aadhithyan486@gmail.com
                </a>
              </div>
              <div className="contact-item">
                <strong>LinkedIn </strong>
                <a
                  href="www.linkedin.com/in/aadhithyan-a-"
                  target="_blank"
                  rel="noreferrer"
                >
                  : linkedin.com/in/aadhithyan-a-
                </a>
              </div>
              <div className="contact-item">
                <strong>GitHub </strong>
                <a href="https://github.com/Aadhi486" target="_blank">
                  : github.com/Aadhi486
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div>
          <small>
            © {new Date().getFullYear()} AADHITHYAN A — All Rights Reserved.
          </small>
        </div>
      </footer>
    </div>
  );
}

export default App;
