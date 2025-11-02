"use client";
import { useEffect } from "react";
import { FaBuilding, FaTools, FaPaintRoller, FaBolt, FaUserTie } from "react-icons/fa";

export default function HomePage() {
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Header */}
      <header className="main-header">
        <h1 className="logo">Contractor<span>Pro</span></h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="hero fade-up">
        <div className="hero-text">
          <h2>
            Building <span className="highlight">Dreams</span> with Precision
          </h2>
          <p>
            ContractorPro delivers professional construction, renovation, and maintenance
            services — where craftsmanship meets technology.
          </p>
          <div className="btn-group">
            <button className="primary">Get a Quote</button>
            <button className="outline">Explore More</button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="fade-up">
        <h2>About Us</h2>
        <p>
          We are a team of skilled professionals transforming ideas into iconic spaces.
          From modern architecture to rural infrastructure, we combine innovation,
          trust, and engineering excellence.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="fade-up">
        <h2>Our Services</h2>
        <div className="cards">
          {[
            { icon: <FaBuilding />, title: "Construction" },
            { icon: <FaTools />, title: "Maintenance" },
            { icon: <FaPaintRoller />, title: "Interior Design" },
            { icon: <FaBolt />, title: "Electrical Works" },
          ].map((s, i) => (
            <div className="card" key={i} style={{ animationDelay: `${i * 0.2}s` }}>
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="fade-up">
        <h2>Highlighted Projects</h2>
        <div className="cards">
          {["Urban Heights", "Elite Residences", "City Plaza", "GreenTown Complex"].map((p, i) => (
            <div className="card project" key={i}>
              <h3>{p}</h3>
              <p>Showcasing excellence, precision, and sustainable engineering.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="fade-up">
        <h2>Our Team</h2>
        <div className="cards">
          {["Nitish", "Abhiraj", "Vishal", "Barath"].map((n, i) => (
            <div className="card" key={i}>
              <div className="icon"><FaUserTie /></div>
              <h3>{n}</h3>
              <p>Project Specialist & Innovator</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="fade-up">
        <h2>Contact Us</h2>
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea rows={4} placeholder="Your Message"></textarea>
          <button className="primary">Send Message</button>
        </div>
      </section>

      <footer>© 2025 ContractorPro — Designed by Nitish & Team</footer>
    </>
  );
}
