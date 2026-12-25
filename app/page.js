"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Responsive Design",
  "Git & GitHub",
  "Node.js",
];

const projects = [
  {
    number: "01",
    visual: "visual-one",
    type: "WEB DESIGN",
    name: "Business Website",
    description: "A clean and responsive website for a modern business.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    number: "02",
    visual: "visual-two",
    type: "APPLICATION",
    name: "Task Manager",
    description: "A simple productivity application to manage daily tasks.",
    tags: ["JavaScript", "CSS"],
  },
  {
    number: "03",
    visual: "visual-three",
    type: "E-COMMERCE",
    name: "Online Store",
    description: "A modern storefront with a responsive product layout.",
    tags: ["HTML", "CSS", "JS"],
  },
];

export default function Home() {
  const [isLight, setIsLight] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsLight(window.localStorage.getItem("portfolio-theme") === "light");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light", isLight);
    window.localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  }, [isLight]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <header className="header">
        <nav className="navbar container" aria-label="Main navigation">
          <a href="#home" className="logo" onClick={closeMenu}>
            Afnan<span>.</span>
          </a>

          <button
            className="menu-btn"
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="navLinks"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? "×" : "☰"}
          </button>

          <ul
            className={`nav-links${isMenuOpen ? " active" : ""}`}
            id="navLinks"
          >
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="theme-btn"
            aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
            onClick={() => setIsLight((light) => !light)}
          >
            {isLight ? "🌙" : "☀️"}
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-content">
            <p className="eyebrow">FULL STACK DEVELOPER</p>
            <h1>
              Muhammad Mustufa <span>Afnan</span>
            </h1>
            <p className="hero-description">
              I create modern, responsive and user-friendly websites that turn
              ideas into meaningful digital experiences.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                Explore My Work ↗
              </a>
              <a href="#contact" className="btn secondary">
                Contact Me
              </a>
            </div>
            <div className="social-links">
              <a
                href="https://github.com/MuhammadMustufaAfnan01"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/mustafa-afnan-421885428/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="portrait-frame">
              <Image
                src="/afnan-portrait.jpeg"
                alt="Portrait of Muhammad Mustufa Afnan"
                fill
                priority
                sizes="(max-width: 800px) 80vw, 320px"
              />
            </div>
            <p>Turning concepts into code.</p>
            <div className="availability">
              <span />
              Available for opportunities
            </div>
          </div>
        </section>

        <section id="about" className="section container">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <p className="section-description">
            I&apos;m a passionate web developer who enjoys building clean,
            functional and beautiful websites. I love learning new technologies
            and solving real-world problems through code.
          </p>

          <div className="stats">
            <div>
              <h3>01</h3>
              <p>Years Learning</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <p className="eyebrow">MY RECENT WORK</p>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.visual}`}>
                  {project.number}
                </div>
                <div className="project-info">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contact" className="project-link">
                    View Project ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section container">
          <p className="eyebrow">LET&apos;S CONNECT</p>
          <h2 className="section-title">
            Let&apos;s Work <span>Together</span>
          </h2>
          <p className="section-description">
            Have a project in mind? I&apos;d love to hear from you.
          </p>
          <a
            className="btn primary"
            href="mailto:mustufaafnan0011@gmail.com?subject=Portfolio%20Inquiry"
          >
            Send Me an Email ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Muhammad Mustufa Afnan. All rights
          reserved.
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
