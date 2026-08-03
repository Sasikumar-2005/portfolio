import "../css/about.css";
import profile from "../assets/images/profile.jpg";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-container">

        <h2>About Me</h2>

        <div className="about-content">

          <div className="about-image">
            <img src={profile} alt="Sasi Kumar" />
          </div>

          <div className="about-text">

            <p>
              Hello! I'm <strong>Sasi Kumar</strong>, an
              <strong> Electronics and Communication Engineering (ECE)</strong>
              student at
              <strong> Madanapalle Institute of Technology & Science (MITS)</strong>.
            </p>

            <p>
              I am passionate about Java Full Stack Development and enjoy
              building modern, responsive, and user-friendly web applications
              using Java, Spring Boot, React.js, MySQL, HTML, CSS, and
              JavaScript.
            </p>

            <p>
              I have developed a <strong>Delivery Management System</strong>,
              where I worked on both frontend and backend development using
              React.js, Spring Boot, and MySQL.
            </p>

            <p>
              My goal is to become a skilled Java Full Stack Developer and
              contribute to developing high-quality software while continuously
              learning new technologies.
            </p>

            <div className="about-info">

              <div className="info-box">
                <h3>🎓 Education</h3>
                <p>B.Tech - ECE</p>
              </div>

              <div className="info-box">
                <h3>🏫 College</h3>
                <p>MITS, Madanapalle</p>
              </div>

              <div className="info-box">
                <h3>💻 Specialization</h3>
                <p>Java Full Stack Development</p>
              </div>

              <div className="info-box">
                <h3>📍 Location</h3>
                <p>Andhra Pradesh, India</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;