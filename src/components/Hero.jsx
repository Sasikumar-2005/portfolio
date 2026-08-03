import "../css/hero.css";
import profile from "../assets/images/profile.jpg";
import resume from "../assets/resume/ResumeSasiCognizant.pdf";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        <div className="hero-content">

          <h3>Hello, I'm</h3>

          <h1>Sasi Kumar</h1>

          <h2>Java Full Stack Developer</h2>

          <p>
            Electronics and Communication Engineering (ECE) student at
            Madanapalle Institute of Technology & Science (MITS),
            passionate about building responsive and scalable web
            applications using Java, Spring Boot, React, and MySQL.
          </p>

          <div className="hero-buttons">
            <a
              href={resume}
              download
              className="btn-primary"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="btn-secondary"
            >
              Contact Me
            </a>
          </div>

        </div>

        <div className="hero-image">
          <img src={profile} alt="Sasi Kumar" />
        </div>

      </div>
    </section>
  );
}

export default Hero;