import "../css/contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <h2>Contact Me</h2>

        <p>
          I'm always open to internship opportunities, full-time roles,
          collaborations, and exciting projects. Feel free to reach out!
        </p>

        <div className="contact-content">

          {/* Left Side */}

          <div className="contact-info">

            <h3>Get In Touch</h3>

            <div className="info-item">
              <h4>👤 Name</h4>
              <p>Sasi Kumar</p>
            </div>

            <div className="info-item">
              <h4>📧 Email</h4>
              <p>sasikumarsandrapalli963@gmail.com</p>
            </div>

            <div className="info-item">
              <h4>📞 Phone</h4>
              <p>+91 9010370439</p>
            </div>

            <div className="info-item">
              <h4>📍 Location</h4>
              <p>Andhra Pradesh, India</p>
            </div>

            <div className="info-item">
              <h4>💻 GitHub</h4>

              <a
                href="https://github.com/your-github-username"
                target="_blank"
                rel="noreferrer"
              >
                github.com/your-github-username
              </a>
            </div>

            <div className="info-item">
              <h4>💼 LinkedIn</h4>

              <a
                href="https://linkedin.com/in/your-linkedin"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/your-linkedin
              </a>
            </div>

          </div>

          {/* Right Side */}

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              required
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;