import "../css/footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        <h2>Sasi Kumar</h2>

        <p className="footer-description">
          Java Full Stack Developer | Electronics and Communication Engineering
          (ECE) Student at Madanapalle Institute of Technology & Science (MITS),
          passionate about building modern, responsive, and scalable web
          applications.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="social-links">

          <a
            href="https://github.com/your-github-username"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/your-linkedin-profile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>

          <a
            href="mailto:sasikumarsandrapalli963@gmail.com"
            aria-label="Email"
          >
            Email
          </a>

        </div>

        <hr />

        <p className="copyright">
          © {year} Sasi Kumar. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;