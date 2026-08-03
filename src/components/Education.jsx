import "../css/education.css";

function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">

        <h2>Education</h2>

        <p>
          My academic journey and educational background.
        </p>

        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div className="education-content">

            <h3>Bachelor of Technology (B.Tech)</h3>

            <h4>Electronics and Communication Engineering (ECE)</h4>

            <p>
              <strong>College:</strong> Madanapalle Institute of Technology &
              Science (MITS)
            </p>

            <p>
              <strong>Duration:</strong> 2023 - 2027
            </p>

            <p>
              <strong>CGPA:</strong> 8.19 / 10
            </p>

            <p>
              Throughout my academic journey, I have developed strong
              programming and problem-solving skills while focusing on Java
              Full Stack Development.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;