import "../css/projects.css";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">

        <h2>Featured Projects</h2>

        <p>
          Here are some of the projects I have developed using modern web
          technologies.
        </p>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">

            <div className="project-image">
              <h3>Project Screenshot</h3>
              <p>Coming Soon</p>
            </div>

            <div className="project-content">

              <h3>Delivery Management System</h3>

              <p>
                A Full Stack web application developed using React.js,
                Spring Boot, Java, and MySQL. The system helps manage
                deliveries, customers, orders, and delivery tracking
                efficiently.
              </p>

              <h4>Tech Stack</h4>

              <div className="tech-stack">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>React.js</span>
                <span>MySQL</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>

              <div className="project-buttons">
                <a
                  href="https://github.com/yourusername/DeliveryManagement"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>

            </div>

          </div>

          {/* Project 2 */}

          <div className="project-card">

            <div className="project-image">
              <h3>Project Screenshot</h3>
              <p>Coming Soon</p>
            </div>

            <div className="project-content">

              <h3>Gaming Hub</h3>

              <p>
                A responsive gaming website developed using HTML, CSS,
                and JavaScript featuring a clean user interface and
                interactive pages.
              </p>

              <h4>Tech Stack</h4>

              <div className="tech-stack">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;