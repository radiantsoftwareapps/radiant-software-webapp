export default function Contact() {
  return (
    <>
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you</p>
      </section>

      <section className="contact-section">
        {/* Left Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>Email: info@radiantsoft.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

        {/* Right Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button className="btn">Send Message</button>
        </form>
      </section>
    </>
  );
}
