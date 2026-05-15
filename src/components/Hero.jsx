export default function Hero() {
  return (
    <section className="hero-panel" id="home">
      <div className="hero-copy">
        <p className="eyebrow">AI toolkit for modern teams</p>
        <h1>Launch smarter products with AITOOLS.</h1>
        <p className="hero-text">
          Discover 20 intelligent tools in a single workspace. Design, automate,
          analyze, and scale faster with AI-powered workflows built for every
          stage of the product lifecycle.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#tools">
            Explore tools
          </a>
          <a className="button secondary" href="#features">
            View features
          </a>
        </div>
      </div>
      {<div className="hero-visual" aria-hidden="true">
        <div className="hero-card hero-card-large">AI</div>
        <div className="hero-card hero-card-small">TOOLS</div>
        <div className="hero-dot hero-dot-1" />
        <div className="hero-dot hero-dot-2" />
        <div className="hero-dot hero-dot-3" />
      </div>}
    </section>
  )
}
