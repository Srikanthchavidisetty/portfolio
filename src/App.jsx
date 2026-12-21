import { useEffect, useState } from "react";
import profilePortrait from "./assets/srikanth-portrait.jpg";

const navItems = [
  ["about", "About"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

const roles = [
  "Full Stack Developer",
  "AI Engineer",
  "Python Developer",
];
const skillGroups = [
  { title: "Frontend & APIs", skills: ["React", "JavaScript", "HTML & CSS", "REST API"] },
  { title: "Backend", skills: ["Python", "Node.js", "Express", "Django", "Flask"] },
  { title: "Data & AI", skills: ["Machine Learning", "PostgreSQL", "MongoDB", "MySQL"] },
  { title: "Tools", skills: ["n8n", "Git & GitHub"] },
];

const projects = [
  {
    number: "01",
    category: "MERN · WEB APPLICATION",
    title: "Employee Management System",
    description: "A full-stack employee management application with registration, login, authentication and MongoDB Atlas integration.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    accent: "blue",
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE · GEMINI",
    title: "INFO-AI",
    description: "An AI-powered assistant that helps students ask questions, receive intelligent answers, and upload files and images for AI-powered assistance.",
    tech: ["React", "Vite", "FastAPI", "Python", "Google Gemini"],
    accent: "mint",
  },
  {
    number: "03",
    category: "FULL STACK · WEB DEVELOPMENT",
    title: "TaxPro",
    description: "A full-stack tax management application designed to simplify tax-related calculations, records and user management through an easy-to-use web interface.",
    tech: ["React", "JavaScript", "Python", "FastAPI", "PostgreSQL"],
    accent: "violet",
  },
];

const experience = [
  {
    number: "01",
    title: "Full Stack Development",
    description: "Building responsive frontend applications with React and backend services using Node.js and Express.",
    tags: ["React", "Node.js", "Express"],
  },
  {
    number: "02",
    title: "Machine Learning",
    description: "Developing machine-learning models using Python, Pandas, Scikit-learn and data-processing techniques.",
    tags: ["Python", "Scikit-learn"],
  },
  {
    number: "03",
    title: "Problem Solving",
    description: "Applying programming, DSA and software engineering concepts to solve practical problems.",
    tags: ["Programming", "DSA"],
  },
];

function useTypewriter(words) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRoleIndex(0);
      setVisibleText(words[0]);
      setIsDeleting(false);
      return;
    }

    const activeRole = words[roleIndex];
    let timeout;

    if (!isDeleting && visibleText === activeRole) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1450);
    } else if (isDeleting && visibleText.length === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % words.length);
      }, 190);
    } else {
      timeout = window.setTimeout(() => {
        setVisibleText(
          isDeleting ? visibleText.slice(0, -1) : activeRole.slice(0, visibleText.length + 1)
        );
      }, isDeleting ? 36 : 68);
    }

    return () => window.clearTimeout(timeout);
  }, [isDeleting, prefersReducedMotion, roleIndex, visibleText, words]);

  return visibleText;
}
function useScrollReveal() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) return;

    const elements = [...document.querySelectorAll("[data-reveal]")];
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-revealed", entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add("has-scroll-reveal");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);
}
function SectionHeading({ id, label, title, description, className = "" }) {
  return (
    <div className={"section-heading " + className} data-reveal>
      <p className="eyebrow">{label}</p>
      <h2 className="section-title" id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const animatedRole = useTypewriter(roles);
  useScrollReveal();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <nav className="site-nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Srikanth, home">
            <span className="brand-mark" aria-hidden="true">CS</span>
            <span>Srikanth<span className="brand-dot">.</span></span>
          </a>

          <button
            className={"menu-toggle" + (menuOpen ? " is-open" : "")}
            type="button"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span /><span /><span />
          </button>

          <div className={"site-menu" + (menuOpen ? " is-open" : "")} id="site-menu">
            <ul className="nav-list">
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a className="nav-link" href={"#" + id} onClick={closeMenu}>{label}</a>
                </li>
              ))}
            </ul>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                COMPUTER ENGINEERING · AI
              </p>
              <h1 id="hero-title">
                <span className="hero-greeting">Hi, I&apos;m</span>
                <span className="hero-name">Chavidisetty</span>
                <span className="hero-name hero-name-accent">Srikanth.</span>
              </h1>
              <p className="hero-role">
                <span className="sr-only">Full Stack Developer, AI Engineer, and Python Developer</span>
                <span aria-hidden="true">{animatedRole}<span className="typewriter-cursor" /></span>
              </p>
              <p className="hero-description">
                I build responsive web applications and intelligent solutions using modern web
                technologies, Python and Machine Learning. I enjoy turning ideas into practical,
                user-friendly applications.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View my work <span aria-hidden="true">↗</span></a>
                <a className="button button-secondary" href="#contact">Get in touch</a>
              </div>
              <div className="hero-meta" aria-label="Portfolio highlights">
                <span><strong>15</strong> technologies</span>
                <span className="meta-divider" aria-hidden="true" />
                <span><strong>03</strong> selected projects</span>
              </div>
            </div>

            <aside className="hero-visual" aria-label="Developer profile snapshot" data-reveal style={{ "--reveal-delay": "110ms" }}>
              <div className="visual-orbit orbit-one" aria-hidden="true" />
              <div className="visual-orbit orbit-two" aria-hidden="true" />
              <div className="profile-card">
                <div className="profile-card-top">
                  <span className="profile-label">DEVELOPER PROFILE</span>
                  <span className="profile-index">01 / 04</span>
                </div>
                <div className="profile-portrait-frame"><img className="profile-portrait" src={profilePortrait} alt="Portrait of Srikanth" /></div>
                <p className="profile-name">Srikanth</p>
                <p className="profile-specialty">Full stack · Machine learning · AI</p>
                <div className="profile-divider" />
                <p className="profile-focus-label">CURRENTLY BUILDING WITH</p>
                <div className="focus-tags" aria-label="React, Python, and machine learning">
                  <span>React</span><span>Python</span><span>ML</span>
                </div>
                <div className="profile-card-bottom">
                  <span className="profile-signal" aria-hidden="true" />
                  <span>Learning by building</span>
                  <span className="profile-arrow" aria-hidden="true">↗</span>
                </div>
              </div>
              <span className="visual-caption" aria-hidden="true">DESIGN · CODE · ITERATE</span>
            </aside>
          </div>
          <a className="scroll-cue" href="#about" data-reveal><span aria-hidden="true">↓</span> Explore portfolio</a>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="container">
            <div className="about-layout">
              <SectionHeading
                id="about-title" label="A LITTLE ABOUT ME"
                title="Curious by nature. Builder by choice."
                description="I am a Computer Engineering (AI) student with an interest in Full Stack Development, Machine Learning and Artificial Intelligence. I enjoy building real-world projects and continuously improving my programming and software development skills."
                className="about-heading"
              />
              <div className="about-cards">
                <article className="info-card education-card" id="education" data-reveal style={{ "--reveal-delay": "70ms" }}>
                  <div className="card-topline">
                    <span className="card-kicker">EDUCATION</span>
                    <span className="card-year">2022 — 2026</span>
                  </div>
                  <h3>B.Tech in Computer Engineering (AI)</h3>
                  <p className="card-lead">Ganpat University</p>
                  <p>Computer Engineering with Artificial Intelligence specialization, focused on programming, data structures, databases, AI and machine learning.</p>
                  <div className="card-footer-note">Programming <span>·</span> Web development <span>·</span> Machine learning</div>
                </article>
                <article className="info-card goal-card" data-reveal style={{ "--reveal-delay": "140ms" }}>
                  <div className="card-topline">
                    <span className="card-kicker">CAREER GOAL</span>
                    <span className="goal-symbol" aria-hidden="true">↗</span>
                  </div>
                  <h3>Full Stack &amp; ML Developer</h3>
                  <p className="card-lead">Software Development</p>
                  <p>Interested in developing scalable web applications and intelligent machine-learning solutions.</p>
                  <div className="goal-underline" aria-hidden="true" />
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                id="skills-title" label="TOOLKIT"
                title="Tools I work with"
                description="Technologies and tools I use to build applications and machine-learning projects."
              />
              <span className="section-counter" aria-label="15 skills">15 <span>skills</span></span>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title} data-reveal style={{ "--reveal-delay": `${index * 65}ms` }}>
                  <div className="skill-group-head">
                    <span className="skill-index">0{index + 1}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="skill-list">
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                id="projects-title" label="SELECTED WORK"
                title="Projects with purpose"
                description="A few projects built while developing my software engineering and machine-learning skills."
              />
              <span className="section-counter" aria-label="3 projects">03 <span>projects</span></span>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className={"project-card accent-" + project.accent} key={project.title} data-reveal style={{ "--reveal-delay": `${index * 70}ms` }}>
                  <div className="project-topline">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <ul className="project-tech" aria-label={project.title + " technologies"}>
                    {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <span className="project-corner" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                id="experience-title" label="EXPERIENCE & APPROACH"
                title="What I bring to a build"
                description="I am focused on practical software projects and strengthening my skills across full-stack development and machine learning."
              />
            </div>
            <div className="experience-grid">
              {experience.map((item, index) => (
                <article className="experience-card" key={item.number} data-reveal style={{ "--reveal-delay": `${index * 70}ms` }}>
                  <span className="experience-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="experience-tags">
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-panel" data-reveal>
              <div className="contact-copy">
                <p className="eyebrow">GET IN TOUCH</p>
                <h2 id="contact-title">Have a good idea?<br /><span>Let&apos;s make it real.</span></h2>
                <p>I&apos;m open to software development opportunities, projects and conversations about technology, full-stack development and AI.</p>
              </div>
              <div className="contact-actions">
                <a className="button button-primary" href="mailto:srikanthchavidisetty@gmail.com">Email me <span aria-hidden="true">↗</span></a>
                <a className="contact-link" href="https://github.com/Srikanthchavidisetty" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a className="contact-link" href="https://www.linkedin.com/in/chavidisetty-srikanth-411b082b3" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner" data-reveal>
          <a className="footer-brand" href="#home">CS<span>.</span></a>
          <p>© 2026 Chavidisetty Srikanth. Built with React.</p>
          <a className="back-to-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
