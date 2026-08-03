import "../css/certificates.css";

function Certificates() {

  const certificates = [
    {
      title: "Java Programming",
      issuer: "Certificate Available Soon",
      link: "#",
    },
    {
      title: "Web Development",
      issuer: "Certificate Available Soon",
      link: "#",
    },
    {
      title: "SQL & Database",
      issuer: "Certificate Available Soon",
      link: "#",
    },
    {
      title: "React.js",
      issuer: "Certificate Available Soon",
      link: "#",
    },
    {
      title: "Spring Boot",
      issuer: "Certificate Available Soon",
      link: "#",
    },
    {
      title: "Git & GitHub",
      issuer: "Certificate Available Soon",
      link: "#",
    },
  ];

  return (
    <section id="certificates" className="certificates">
      <div className="certificates-container">

        <h2>Certificates</h2>

        <p>
          Certifications and learning achievements that strengthen my
          technical skills and professional development.
        </p>

        <div className="certificate-grid">

          {certificates.map((certificate, index) => (
            <div className="certificate-card" key={index}>

              <div className="certificate-icon">
                📜
              </div>

              <h3>{certificate.title}</h3>

              <p>{certificate.issuer}</p>

              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;