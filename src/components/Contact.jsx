import './Contact.css'

export default function Contact() {
  return (
    <section className="page-section contact-section" id="contact">
      <div className="section-header">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch with the AITOOLS team.</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Email</h3>
          <p>hello@aitools.example</p>
        </div>
        <div className="contact-card">
          <h3>Office</h3>
          <p>Online — available worldwide</p>
        </div>
      </div>
    </section>
  )
}
