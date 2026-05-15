import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-brand">
        <p className="eyebrow">20 AI TOOLS</p>
        <p>AI courses, tools, and training for innovators and teams.</p>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
        <a href="#signin">Sign in</a>
      </nav>
      <div className="footer-copy">
        <p>© 2026 20 AI TOOLS. Designed for modern AI learning experiences.</p>
      </div>
    </footer>
  )
}
