import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
       
        {<span className="brand-name">JIT HYDERABAD
          </span>}
        
      </div>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
        <a href="#signin">Sign in</a>
          <a href="#signin">Register</a>
      </nav>
    </header>
  )
}
